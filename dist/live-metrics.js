'use strict';

// Each lab instance reads only the controls inside its own form.
const metricOrders = [
  {id: 101, region: 'East', product: 'Tea', units: 2, price: 5, date: '2025-01-01'},
  {id: 102, region: 'West', product: 'Coffee', units: 1, price: 8, date: '2025-01-02'},
  {id: 103, region: 'East', product: 'Coffee', units: 3, price: 8, date: '2025-01-03'},
  {id: 104, region: 'West', product: 'Tea', units: 4, price: 5, date: '2025-01-04'}
];

const metricMoney = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'});
const metricNumber = new Intl.NumberFormat('en-US', {maximumFractionDigits: 2});
const metricPct = fraction => metricNumber.format(100 * fraction) + '%';
const metricSum = values => values.reduce((total, value) => total + value, 0);
const metricInput = (key, label, value, step = 1) => ({key, label, value, step});
const metricSelect = (key, label, value, options) => ({key, label, value, options});

const metricLabByLesson = {
  foundations: ['receipt', 'duplicates'],
  statistics: ['spread', 'share'],
  powerbi: ['date', 'measure', 'slicer'],
  portfolio: ['finding', 'reconcile', 'python'],
  advanced: ['join', 'cohort', 'experiment', 'forecast']
};

const metricLabs = {
  receipt: {
    title: 'Calculate one receipt',
    fields: [
      metricSelect('order', 'Choose an order', '101', metricOrders.map(row => String(row.id))),
      metricInput('units', 'Units sold', 2), metricInput('price', 'Price per unit ($)', 5, 0.01)
    ],
    calculate(v) {
      return [['Order revenue', `${v.units} × ${metricMoney.format(v.price)} = ${metricMoney.format(v.units * v.price)}`]];
    }
  },
  duplicates: {
    title: 'See what a repeated order does', sales: true,
    fields: [metricSelect('repeat', 'Extra copy of order 103', 'No', ['No', 'Yes'])]
  },
  spread: {
    title: 'Describe a set of orders',
    fields: [{key: 'amounts', label: 'Order values in dollars, separated by commas', value: '10, 8, 24, 20', text: true}],
    calculate(v) {
      const tokens = v.amounts.split(',').map(token => token.trim());
      if (tokens.length > 100 || tokens.some(token => !/^(?:\d+(?:\.\d{1,2})?|\.\d{1,2})$/.test(token) || Number(token) > 1e8)) {
        throw new Error('Enter 1–100 amounts from 0 to 100,000,000 with up to two decimal places. Separate the amounts with commas.');
      }
      const sorted = tokens.map(Number).sort((a, b) => a - b);
      const n = sorted.length;
      const middle = Math.floor(n / 2);
      const median = n % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
      const total = metricSum(sorted);
      return [
        ['Mean', `${metricMoney.format(total)} ÷ ${n} = ${metricMoney.format(total / n)}`],
        ['Median', metricMoney.format(median)],
        ['Range', `${metricMoney.format(sorted[n - 1])} − ${metricMoney.format(sorted[0])} = ${metricMoney.format(sorted[n - 1] - sorted[0])}`]
      ];
    }
  },
  share: {
    title: 'Compare one region with the whole shop', sales: true,
    fields: [metricSelect('region', 'Region to measure', 'East', ['East', 'West'])]
  },
  date: {
    title: 'Inspect the imported order dates',
    fields: [metricSelect('order', 'Choose an order', '104', metricOrders.map(row => String(row.id)))],
    calculate(v) {
      const row = metricOrders.find(item => String(item.id) === v.order);
      return [['Calendar date', row.date], ['Rows imported', '4'], ['Date range', '2025-01-01 through 2025-01-04']];
    }
  },
  measure: {
    title: 'Filter the revenue measure', sales: true,
    fields: [
      metricSelect('region', 'Region slicer', 'All', ['All', 'East', 'West']),
      metricSelect('product', 'Product slicer', 'All', ['All', 'Tea', 'Coffee'])
    ]
  },
  slicer: {
    title: 'Compare the bars after filtering', sales: true,
    fields: [metricSelect('product', 'Product slicer', 'Tea', ['All', 'Tea', 'Coffee'])]
  },
  finding: {title: 'Check the numbers behind the finding', sales: true, fields: []},
  reconcile: {title: 'Reconcile the regional totals', sales: true, fields: []},
  python: {title: 'Check the result of the pandas calculation', sales: true, fields: []},
  join: {
    title: 'Change the number of lookup matches', sales: true,
    fields: [metricSelect('matches', 'Lookup rows per Coffee product key', '2', ['1', '2', '3', '4', '5'])]
  },
  cohort: {
    title: 'Compare customer retention',
    fields: [
      metricInput('jan', 'January starting customers', 40), metricInput('janBack', 'January customers returning in February', 12),
      metricInput('feb', 'February starting customers', 20), metricInput('febBack', 'February customers returning in March', 8)
    ],
    calculate(v) {
      if (v.janBack > v.jan || v.febBack > v.feb) throw new Error('A cohort’s returning count must fit within its starting count.');
      const ratio = (part, whole) => whole ? metricPct(part / whole) : 'Undefined for an empty cohort';
      return [
        ['January retention', `${v.janBack} / ${v.jan} → ${ratio(v.janBack, v.jan)}`],
        ['February retention', `${v.febBack} / ${v.feb} → ${ratio(v.febBack, v.feb)}`],
        ['February minus January', v.jan && v.feb ? `${metricNumber.format(100 * (v.febBack / v.feb - v.janBack / v.jan))} percentage points` : 'Requires customers in both cohorts'],
        ['Pooled retention', `${v.janBack + v.febBack} / ${v.jan + v.feb} → ${ratio(v.janBack + v.febBack, v.jan + v.feb)}`]
      ];
    }
  },
  experiment: {
    title: 'Compare conversion and uncertainty',
    fields: [
      metricInput('a', 'Users assigned to A', 1000), metricInput('buyersA', 'Purchasers in A', 100),
      metricInput('b', 'Users assigned to B', 1000), metricInput('buyersB', 'Purchasers in B', 120)
    ],
    calculate(v) {
      if (!v.a || !v.b) throw new Error('Enter at least one assigned user in each group to compare conversion.');
      if (v.buyersA > v.a || v.buyersB > v.b) throw new Error('Purchasers must fit within their assigned group.');
      const a = v.buyersA / v.a;
      const b = v.buyersB / v.b;
      const delta = b - a;
      const halfWidth = 1.96 * Math.sqrt(a * (1 - a) / v.a + b * (1 - b) / v.b);
      const enough = Math.min(v.buyersA, v.a - v.buyersA, v.buyersB, v.b - v.buyersB) >= 10;
      return [
        ['Conversion rates', `A ${metricPct(a)} · B ${metricPct(b)}`],
        ['B minus A', `${metricNumber.format(delta * 100)} percentage points`],
        ['Relative change', a ? metricPct(delta / a) : 'Undefined because A’s conversion rate is zero'],
        ['Approximate 95% interval for B minus A', enough
          ? `${metricNumber.format((delta - halfWidth) * 100)} to ${metricNumber.format((delta + halfWidth) * 100)} percentage points`
          : 'The normal approximation needs at least 10 purchasers and 10 non-purchasers in each group for this exercise.']
      ];
    }
  },
  forecast: {
    title: 'Backtest two forecasts',
    fields: [
      metricInput('w1', 'Week 1 orders', 18), metricInput('w2', 'Week 2 orders', 24),
      metricInput('w3', 'Week 3 orders', 30), metricInput('w4', 'Held-back week 4 orders', 33)
    ],
    calculate(v) {
      const average = (v.w1 + v.w2 + v.w3) / 3;
      return [
        ['Moving-average forecast', `${metricNumber.format(average)} orders`],
        ['Last-week forecast', `${v.w3} orders`],
        ['Moving-average absolute error', `${metricNumber.format(Math.abs(v.w4 - average))} orders`],
        ['Last-week absolute error', `${Math.abs(v.w4 - v.w3)} orders`]
      ];
    }
  }
};

function metricFields(lab) {
  if (!lab.sales) return lab.fields;
  const salesFields = metricOrders.flatMap(row => [
    metricInput('units' + row.id, 'Units on order ' + row.id, row.units),
    metricInput('price' + row.id, 'Unit price on order ' + row.id, row.price, 0.01)
  ]);
  return [...lab.fields, ...salesFields];
}

function metricValues(lab, raw) {
  const values = {};
  for (const field of metricFields(lab)) {
    const input = String(raw[field.key] ?? '').trim();
    if (field.text) {
      values[field.key] = input;
    } else if (field.options) {
      if (!field.options.includes(input)) throw new Error('Choose one of the listed options.');
      values[field.key] = input;
    } else {
      const n = Number(input);
      const hundredths = n * 100;
      if (!input || !Number.isFinite(n) || n < 0 || n > 1e6 ||
          (field.step === 1 ? !Number.isInteger(n) : Math.abs(hundredths - Math.round(hundredths)) > 1e-6)) {
        throw new Error(`Enter ${field.step === 1 ? 'a whole number' : 'an amount with up to two decimal places'} from 0 to 1,000,000 for ${field.label}.`);
      }
      values[field.key] = n;
    }
  }
  return values;
}

function metricSalesResults(key, v) {
  const rows = metricOrders.map(row => {
    const units = v['units' + row.id];
    return {...row, units, value: units * v['price' + row.id]};
  });
  const sumValue = records => metricSum(records.map(r => r.value));
  const cash = n => metricMoney.format(n);
  const total = sumValue(rows);
  const east = sumValue(rows.filter(r => r.region === 'East'));
  const west = sumValue(rows.filter(r => r.region === 'West'));
  if (key === 'duplicates') {
    const extra = v.repeat === 'Yes' ? rows[2].value : 0;
    return [['Rows', v.repeat === 'Yes' ? '5' : '4'], ['Distinct order IDs', '4'], ['Revenue sum', cash(total + extra)], ['Original revenue', cash(total)]];
  }
  if (key === 'join') {
    const matches = Number(v.matches);
    const coffee = sumValue(rows.filter(r => r.product === 'Coffee'));
    const overcount = (matches - 1) * coffee;
    return [['Joined rows', String(2 + 2 * matches)], ['Distinct order IDs', '4'], ['Original revenue', cash(total)], ['Joined revenue', cash(total + overcount)], ['Overcount', cash(overcount)]];
  }
  if (key === 'share') {
    const regionValue = v.region === 'East' ? east : west;
    return [
      ['Region revenue', cash(regionValue)], ['All revenue', cash(total)],
      ['Region share', total ? metricPct(regionValue / total) : 'Undefined when total revenue is zero'],
      ['Average per regional order', `${cash(regionValue)} ÷ 2 = ${cash(regionValue / 2)}`]
    ];
  }
  if (key === 'measure' || key === 'slicer') {
    const selected = rows.filter(r => (!v.region || v.region === 'All' || r.region === v.region) &&
      (v.product === 'All' || r.product === v.product));
    return [
      ['Revenue card · SUMX', cash(sumValue(selected))],
      ['Total units · SUM', String(metricSum(selected.map(r => r.units)))],
      ...['East', 'West'].filter(region => selected.some(row => row.region === region))
        .map(region => [region + ' revenue', cash(sumValue(selected.filter(r => r.region === region)))])
    ];
  }
  if (key === 'python') return [['revenue.sum()', cash(total)], ['len(sales)', String(rows.length)]];
  return [
    ['East · 2 orders', cash(east)], ['West · 2 orders', cash(west)],
    ...(key === 'finding' ? [['East minus West', cash(east - west)], ['Tea revenue in West', cash(rows[3].value)]] : []),
    ['Total · 4 order IDs', cash(total)]
  ];
}

function metricResultMarkup(key, raw) {
  const lab = metricLabs[key];
  try {
    const values = metricValues(lab, raw);
    const results = lab.sales ? metricSalesResults(key, values) : lab.calculate(values);
    return `<dl>${results.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>`;
  } catch (error) {
    return `<p class="metric-message">${esc(error.message)}</p>`;
  }
}

function metricControl(field) {
  if (field.options) {
    return `<select name="${field.key}">${field.options.map(option =>
      `<option${option === field.value ? ' selected' : ''}>${esc(option)}</option>`).join('')}</select>`;
  }
  const attributes = field.text ? 'type="text" maxlength="1600"' : `type="number" min="0" max="1000000" step="${field.step}"`;
  return `<input name="${field.key}" ${attributes} aria-label="${esc(field.label)}" value="${esc(field.value)}">`;
}

function liveMetricLab(stageId, lessonIndex) {
  const key = metricLabByLesson[stageId]?.[lessonIndex];
  const lab = metricLabs[key];
  if (!lab) return '';
  const initial = Object.fromEntries(metricFields(lab).map(f => [f.key, f.value]));
  const fields = lab.fields.map(f => `<label>${esc(f.label)}${metricControl(f)}</label>`).join('');
  let salesGrid = '';
  if (lab.sales) {
    salesGrid = `<details class="metric-data"${!lab.fields.length ? ' open' : ''}><summary>Edit the four sales orders</summary>
      <div class="metric-sales"><b>Order</b><b>Units</b><b>Price ($)</b>
      ${metricOrders.map(row => `<span>${row.id} · ${row.product}<small>${row.region}</small></span>
        ${metricControl(metricInput('units' + row.id, 'Units on order ' + row.id, row.units))}
        ${metricControl(metricInput('price' + row.id, 'Unit price on order ' + row.id, row.price, 0.01))}`).join('')}</div></details>`;
  }
  return `<form class="metric-lab" data-metric-lab="${key}" aria-label="${esc(lab.title)}">
    <h3>${esc(lab.title)}</h3>
    ${fields ? `<div class="metric-inputs">${fields}</div>` : ''}${salesGrid}
    <div class="metric-results" aria-live="polite" aria-atomic="true">${metricResultMarkup(key, initial)}</div>
    <button class="button" type="reset">Reset example</button></form>`;
}

function refreshMetricLab(form) {
  const raw = Object.fromEntries(new FormData(form));
  form.querySelector('.metric-results').innerHTML = metricResultMarkup(form.dataset.metricLab, raw);
}

document.addEventListener('input', event => {
  const form = event.target.closest?.('form[data-metric-lab]');
  if (!form) return;
  if (form.dataset.metricLab === 'receipt' && event.target.name === 'order') {
    const row = metricOrders.find(item => String(item.id) === event.target.value);
    if (row) {
      form.elements.units.value = row.units;
      form.elements.price.value = row.price;
    }
  }
  refreshMetricLab(form);
});

document.addEventListener('reset', event => {
  // Wait for the browser's default reset to restore the input and select values.
  if (event.target.matches?.('form[data-metric-lab]')) setTimeout(() => refreshMetricLab(event.target), 0);
});

document.addEventListener('submit', event => {
  if (event.target.matches?.('form[data-metric-lab]')) event.preventDefault();
});
