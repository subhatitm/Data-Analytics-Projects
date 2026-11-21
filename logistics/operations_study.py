"""python operations_study.py EXTRACTED_OLIST_DIRECTORY OUTPUT_DIRECTORY
Dependencies: pandas, numpy, matplotlib, scikit-learn. All outputs are aggregates.
"""
import argparse
from pathlib import Path
import json
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from sklearn.linear_model import Ridge
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

def run(src, out):
    out.mkdir(exist_ok=True, parents=True)
    def load(name):
        return pd.read_csv(src / f"olist_{name}_dataset.csv")
    orders, customers, items = (load(k) for k in ("orders", "customers", "order_items"))
    assert orders.order_id.is_unique and customers.customer_id.is_unique
    assert not items.duplicated(["order_id", "order_item_id"]).any()
    freight = items.groupby("order_id").freight_value.sum(min_count=1).rename("charge")
    frame = orders.merge(customers[["customer_id","customer_state"]], on="customer_id", how="left",validate="many_to_one")
    frame = frame.join(freight, on="order_id", validate="one_to_one")
    for col in ["order_purchase_timestamp","order_delivered_carrier_date","order_delivered_customer_date","order_estimated_delivery_date"]:
        frame[col] = pd.to_datetime(frame[col],errors="coerce")
    purchased = frame.order_purchase_timestamp
    cohort = frame.loc[purchased.ge("2017-01-01") & purchased.lt("2018-09-01")].copy()
    delivered = cohort.loc[cohort.order_status.eq("delivered")].copy()
    r, p, e = delivered.order_delivered_customer_date, delivered.order_purchase_timestamp, delivered.order_estimated_delivery_date
    scored = delivered.loc[r.ge(p) & e.dt.normalize().ge(p.dt.normalize()) & delivered.customer_state.notna()].copy()
    s = scored
    s["days"] = (s.order_delivered_customer_date-s.order_purchase_timestamp).dt.total_seconds()/86400
    s["delay"] = (s.order_delivered_customer_date.dt.normalize()-s.order_estimated_delivery_date.dt.normalize()).dt.days
    s["late"] = s.delay.gt(0)
    stage = s.order_delivered_carrier_date.between(s.order_purchase_timestamp,s.order_delivered_customer_date)
    q1,q3 = s.days.quantile([.25,.75]); fence=q3+1.5*(q3-q1)
    summary = dict(source=len(frame),item_rows=len(items),cohort=len(cohort),delivered=len(delivered),scored=len(s),stage=int(stage.sum()),late=int(s.late.sum()),
                   missing_receipt=int(delivered.order_delivered_customer_date.isna().sum()),mean_days=s.days.mean(),median_days=s.days.median(),p90=s.days.quantile(.9),
                   fence=fence,flagged=int(s.days.gt(fence).sum()),freight_n=int(s.charge.notna().sum()),median_freight=s.charge.median(),corr=s[["charge","days"]].corr(method="spearman").iloc[0,1])
    month=s.groupby(s.order_purchase_timestamp.dt.to_period("M")).late.agg(["size","sum","mean"])
    fig, ax=plt.subplots(figsize=(7.6,2.4));ax.plot(np.arange(len(month)),100*month["mean"],"o-",color="#087868",ms=4)
    ax.set_xticks(range(0,len(month),3),[str(d) for d in month.index[::3]]); ax.set_ylabel("Late orders (%)");ax.grid(axis="y",alpha=.25)
    fig.tight_layout();fig.savefig(out/"trend.png",dpi=165);plt.close(fig)
    fig,(a,b)=plt.subplots(1,2,figsize=(7.6,2.7))
    bins=[0,5,10,15,20,30,45,np.inf]; counts=pd.cut(s.days,bins,right=False).value_counts(sort=False)
    a.bar(range(len(counts)),counts/1000,color="#087868");a.set_xticks(range(7),["0–5","5–10","10–15","15–20","20–30","30–45","45+"],rotation=30);a.set_xlabel("Delivery duration (days)");a.set_ylabel("Orders (thousands)")
    tmp=s.dropna(subset=["charge","days"]).copy();tmp["quintile"]=pd.qcut(tmp.charge,5,labels=False,duplicates="drop")
    med=tmp.groupby("quintile").days.median();b.bar(range(len(med)),med,color="#365c84");b.set_xticks(range(len(med)),range(1,len(med)+1));b.set_xlabel("Freight charge quintile (low to high)");b.set_ylabel("Median delivery days")
    fig.tight_layout();fig.savefig(out/"distribution.png",dpi=165);plt.close(fig)
    # Calendar-day intake at end of day t-1. Keep all statuses, including later cancellations.
    daily=cohort.groupby(cohort.order_purchase_timestamp.dt.normalize()).size().reindex(pd.date_range("2017-01-01","2018-07-31"),fill_value=0).rename("orders")
    X=pd.DataFrame({"lag1":daily.shift(1),"lag7":daily.shift(7),"avg7":daily.shift(1).rolling(7).mean(),"avg28":daily.shift(1).rolling(28).mean()},index=daily.index)
    for dow in range(6):
        X[f"dow{dow}"]=(X.index.dayofweek==dow).astype(float)
    valid=X.dropna().index
    train=valid[valid<"2018-06-01"]; val=valid[(valid>="2018-06-01")&(valid<"2018-07-01")]; test=valid[valid>="2018-07-01"]
    errors={}
    def score(y,pred):
        err=np.asarray(y)-np.asarray(pred)
        return {"mae":float(np.abs(err).mean()),"rmse":float(np.sqrt(np.square(err).mean())),"bias_actual_minus_pred":float(err.mean())}
    def fit(idx,alpha):
        return make_pipeline(StandardScaler(),Ridge(alpha=alpha)).fit(X.loc[idx],daily.loc[idx])
    for alpha in [0.1,1,10,100]:
        errors[alpha]=score(daily.loc[val],fit(train,alpha).predict(X.loc[val]))["mae"]
    alpha=min(errors,key=errors.get); refit=fit(train.union(val),alpha)
    pred=np.maximum(0,refit.predict(X.loc[test])); base=X.loc[test,"lag7"]
    summary.update(train=len(train),validation=len(val),test=len(test),alpha=alpha,val_mae=errors[alpha],ridge=score(daily.loc[test],pred),baseline=score(daily.loc[test],base),july_volume=int(daily.loc[test].sum()))
    fig,ax=plt.subplots(figsize=(7.6,2.5));ax.plot(test,daily.loc[test],label="Actual",color="#273949");ax.plot(test,pred,label="Ridge",color="#008678");ax.plot(test,base,label="Seven-day lag",alpha=.55,linestyle="--");ax.legend(ncol=3,frameon=False);ax.set_ylabel("Orders per day");fig.autofmt_xdate();fig.tight_layout();fig.savefig(out/"forecast.png",dpi=165);plt.close(fig)
    pd.DataFrame({"actual":daily.loc[test],"ridge":pred,"seven_day_lag":base}).to_csv(out/"july_forecasts.csv",index_label="date")
    (out/"results.json").write_text(json.dumps(summary,indent=2)+"\n")
if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source",type=Path);parser.add_argument("output",type=Path)
    args=parser.parse_args();run(args.source,args.output)
