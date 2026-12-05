'use strict';

const excelPractice = (() => {
  const headings = ['order_id','region','product','units','unit_price','order_date','revenue'];
  const seed = [[101,'East','Tea',2,5,'2025-01-01'],[102,'West','Coffee',1,8,'2025-01-02'],
    [103,'East','Coffee',3,8,'2025-01-03'],[104,'West','Tea',4,5,'2025-01-04']];
  const letters = 'ABCDEFG';
  const fresh = () => seed.map(row => row.slice());
  let rows = fresh();
  const drafts = new Map();
  const fail = message => { throw new Error(message); };
  const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const scalar = v => Array.isArray(v) ? v[0][0] : v;
  const grid = v => Array.isArray(v) ? v : [[v]];
  const cells = v => Array.isArray(v) ? v.flat() : [v];
  const show = v => typeof v === 'number' ? String(Number(v.toPrecision(12))) :
    typeof v === 'boolean' ? (v ? 'TRUE' : 'FALSE') : String(v ?? '');
  const numeric = v => {
    const n = Number(scalar(v));
    return Number.isFinite(n) ? n : fail('#VALUE! A number is required.');
  };
  const lower = v => typeof v === 'string' ? v.toLowerCase() : v;
  const dayMs = 86400000, epoch = Date.UTC(1899,11,31);
  const serial = timestamp => (timestamp - epoch) / dayMs + (timestamp >= Date.UTC(1900,2,1) ? 1 : 0);
  function compare(a,b) {
    if (a === null) a = typeof b === 'string' ? '' : 0;
    if (b === null) b = typeof a === 'string' ? '' : 0;
    a = lower(a); b = lower(b);
    if (a === b) return 0;
    if (typeof a !== typeof b) {
      const order = {number:0,string:1,boolean:2};
      return order[typeof a] - order[typeof b];
    }
    return a < b ? -1 : 1;
  }
  function satisfies(a,op,b) {
    const d = compare(a,b);
    return {'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[op];
  }
  function matches(v, criterion) {
    if (typeof criterion !== 'string') return compare(v,criterion)===0;
    const [,op='=',text] = /^(<=|>=|<>|<|>|=)?([\s\S]*)$/.exec(criterion);
    const expected = text.trim() && Number.isFinite(Number(text)) ? Number(text) : text;
    return satisfies(v,op,expected);
  }
  function readCell(r,c) {
    if (!r) return headings[c];
    const row = rows[r-1];
    if (c===6) return numeric(row[3])*numeric(row[4]);
    if (row[c]==='' || row[c]===null) return null;
    return c===5 ? serial(Date.parse(row[c]+'T00:00:00Z')) : row[c];
  }
  function address(ref) {
    const m = /^(?:Sales!)?\$?([A-G])\$?([1-5])$/i.exec(ref);
    if (!m) fail('#REF! Use cells within Sales!A1:G5.');
    return [Number(m[2])-1,letters.indexOf(m[1].toUpperCase())];
  }
  function range(from,to) {
    const [r1,c1]=address(from), [r2,c2]=address(to);
    return Array.from({length:Math.abs(r1-r2)+1},(_,r)=>
      Array.from({length:Math.abs(c1-c2)+1},(_,c)=>readCell(Math.min(r1,r2)+r,Math.min(c1,c2)+c)));
  }

  // Parse bounded expressions into nodes. Worksheet input is always data.
  function parse(input) {
    if (input.length>1000) fail('Use 1,000 characters or fewer.');
    input=input.trim();
    if (!input.startsWith('=')) fail('Start the formula with =.');
    const tokens=[];
    const scan=/\s+|"(?:[^"]|"")*"|(?:[a-z_][\w.]*!)?\$?[a-z_][\w.$]*|(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|<>|<=|>=|[(),:+*/^&%=<>-]/giy;
    let pos=1;
    while (pos<input.length) {
      scan.lastIndex=pos;
      const m=scan.exec(input);
      if (!m) fail('Check the formula near "'+input.slice(pos,pos+16)+'".');
      if (m[0].trim()) tokens.push(m[0]);
      pos=scan.lastIndex;
    }
    if (tokens.length>300) fail('This practice expression is too long.');
    let i=0;
    const expect=s=>{if(tokens[i++]!==s) fail('Expected '+s+'. Check the commas and parentheses.');};
    const priority={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
    function expr(level=1) {
      const t=tokens[i++];
      if (!t) fail('Complete the formula to see a result.');
      let node;
      if (t==='+' || t==='-') node={type:'unary',op:t,child:expr(6)};
      else if (t==='(') {node=expr(); expect(')');}
      else if (t.startsWith('"')) node={type:'value',value:t.slice(1,-1).replace(/""/g,'"')};
      else if (/^[\d.]/.test(t)) node={type:'value',value:Number(t)};
      else if (tokens[i]==='(' && /^[a-z_]/i.test(t)) {
        i++;
        const args=[];
        if (tokens[i]!==')') {
          args.push(expr());
          while(tokens[i]===',') {i++; args.push(expr());}
        }
        expect(')'); node={type:'call',name:t.toUpperCase(),args};
      } else if (/^(TRUE|FALSE)$/i.test(t)) node={type:'value',value:t.toUpperCase()==='TRUE'};
      else if (/^(?:\w+!)?\$?[a-z]+\$?\d+$/i.test(t)) {
        address(t);
        if (tokens[i]===':') {i++; const end=tokens[i++]; address(end); node={type:'range',from:t,to:end};}
        else node={type:'cell',ref:t};
      } else fail('#NAME? Check the function name, cell or text quotes.');
      while(tokens[i]==='%') {i++; node={type:'unary',op:'%',child:node};}
      while(Object.hasOwn(priority,tokens[i]) && priority[tokens[i]]>=level) {
        const op=tokens[i++]; node={type:'binary',op,left:node,right:expr(priority[op]+1)};
      }
      return node;
    }
    const root=expr();
    if(i!==tokens.length) fail('Check the operator near "'+tokens[i]+'".');
    return root;
  }

  function operate(a,op,b) {
    if (Array.isArray(a)||Array.isArray(b)) {
      const data=Array.isArray(a)?a:b;
      if (Array.isArray(a)&&Array.isArray(b)&&(a.length!==b.length||a[0].length!==b[0].length)) fail('#VALUE! Match the range sizes.');
      return data.map((row,r)=>row.map((_,c)=>operate(Array.isArray(a)?a[r][c]:a,op,Array.isArray(b)?b[r][c]:b)));
    }
    if (['=','<>','<','>','<=','>='].includes(op)) return satisfies(a,op,b);
    if(op==='&') return show(a)+show(b);
    const x=numeric(a), y=numeric(b);
    if(op==='/' && y===0) fail('#DIV/0! The divisor is zero.');
    const n={'+':()=>x+y,'-':()=>x-y,'*':()=>x*y,'/':()=>x/y,'^':()=>x**y}[op]();
    return Number.isFinite(n)?n:fail('#NUM! Result is outside the numeric range.');
  }
  function aggregate(name,values) {
    const nums=values.filter(v=>typeof v==='number');
    if(name==='COUNT') return nums.length;
    if(name==='COUNTA') return values.filter(v=>v!==null).length;
    if(name==='COUNTBLANK') return values.filter(v=>v===null||v==='').length;
    if(name==='MIN') return nums.length?Math.min(...nums):0;
    if(name==='MAX') return nums.length?Math.max(...nums):0;
    const sum=nums.reduce((a,b)=>a+b,0);
    if(name==='SUM') return sum;
    if(!nums.length) fail('#DIV/0! No numeric values to average.');
    if(name==='AVERAGE') return sum/nums.length;
    nums.sort((a,b)=>a-b);
    return (nums[Math.floor((nums.length-1)/2)]+nums[Math.floor(nums.length/2)])/2;
  }
  function conditional(name,args) {
    const count=name.startsWith('COUNT'), multi=name.endsWith('IFS');
    const source=grid(multi ? args[0] : args[2]??args[0]);
    const pairs=multi ? (count?args:args.slice(1)) : args.slice(0,2);
    if(pairs.length%2) fail('#VALUE! Supply a range and condition for each test.');
    const tests=[];
    for(let i=0;i<pairs.length;i+=2) {
      const data=grid(pairs[i]);
      if(data.length!==source.length||data[0].length!==source[0].length) fail('#VALUE! Match the range sizes.');
      tests.push({data,criterion:scalar(pairs[i+1])});
    }
    const selected=[];
    source.forEach((row,r)=>row.forEach((v,c)=>{
      if(tests.every(t=>matches(t.data[r][c],t.criterion))) selected.push(v);
    }));
    return count ? selected.length : aggregate(name.startsWith('AVERAGE')?'AVERAGE':'SUM',selected);
  }
  const arity={
    SUM:[1,255],COUNT:[1,255],COUNTA:[1,255],COUNTBLANK:[1,1],AVERAGE:[1,255],MEDIAN:[1,255],MIN:[1,255],MAX:[1,255],
    IF:[2,3],IFERROR:[2,2],IFNA:[2,2],AND:[1,255],OR:[1,255],ISNUMBER:[1,1],
    SUMIFS:[3,255],SUMIF:[2,3],COUNTIFS:[2,255],COUNTIF:[2,2],AVERAGEIF:[2,3],AVERAGEIFS:[3,255],
    TRIM:[1,1],UPPER:[1,1],LOWER:[1,1],LEN:[1,1],LEFT:[1,2],RIGHT:[1,2],VALUE:[1,1],SUBSTITUTE:[3,4],
    YEAR:[1,1],MONTH:[1,1],DAY:[1,1],DATE:[3,3],ROUND:[2,2],XLOOKUP:[3,4],VLOOKUP:[4,4],INDEX:[2,3],
    MATCH:[3,3],UNIQUE:[1,1],FILTER:[2,3],SORT:[1,3]
  };
  function evaluateNode(node) {
    if(node.type==='value') return node.value;
    if(node.type==='cell') return readCell(...address(node.ref));
    if(node.type==='range') return range(node.from,node.to);
    if(node.type==='unary') return operate(evaluateNode(node.child),'*',node.op==='-'?-1:node.op==='%'?.01:1);
    if(node.type==='binary') return operate(evaluateNode(node.left),node.op,evaluateNode(node.right));
    const name=node.name;
    const extra=window.ROADMAP_EXTRA_EXCEL || {};
    if (!Object.hasOwn(arity,name)) {
      if(!Object.hasOwn(extra,name) || typeof extra[name]!=='function') fail('#NAME? This function is outside the live practice set.');
      const value=extra[name](...node.args.map(evaluateNode));
      const normalize=v=>{
        if(v instanceof Error) fail(v.message || '#VALUE!');
        if(v instanceof Date) return serial(v.getTime());
        if(typeof v==='boolean'||typeof v==='string'||(typeof v==='number'&&Number.isFinite(v))) return v;
        fail('#VALUE! Check the arguments for '+name+'.');
      };
      if(!Array.isArray(value)) return normalize(value);
      if(!value.length||value.length>100) fail('The returned array is too large or empty.');
      const data=value.map(row=>Array.isArray(row)?row:[row]);
      if(data.some(row=>!row.length||row.length>100||row.length!==data[0].length)) fail('Use a smaller rectangular result.');
      return data.map(row=>row.map(normalize));
    }
    const [min,max]=arity[name];
    if(node.args.length<min||node.args.length>max) fail('#VALUE! Check the number of inputs for '+name+'.');
    if(name==='IF') return scalar(evaluateNode(node.args[0])) ? evaluateNode(node.args[1]) :
      (node.args[2] ? evaluateNode(node.args[2]) : false);
    if(name==='IFERROR'||name==='IFNA') {
      try {return evaluateNode(node.args[0]);}
      catch(error) {
        if(name==='IFNA'&&!error.message.startsWith('#N/A')) throw error;
        return evaluateNode(node.args[1]);
      }
    }
    const args=node.args.map(evaluateNode), [a,b,c,d]=args;
    const values=args.flatMap(cells);
    if(['SUM','COUNT','COUNTA','COUNTBLANK','AVERAGE','MEDIAN','MIN','MAX'].includes(name)) return aggregate(name,values);
    if(['SUMIFS','SUMIF','COUNTIFS','COUNTIF','AVERAGEIF','AVERAGEIFS'].includes(name)) return conditional(name,args);
    const text=show(scalar(a));
    switch(name) {
      case 'AND': return values.every(Boolean);
      case 'OR': return values.some(Boolean);
      case 'ISNUMBER': return typeof scalar(a)==='number';
      case 'UPPER': return text.toUpperCase();
      case 'LOWER': return text.toLowerCase();
      case 'TRIM': return text.replace(/^ +| +$/g,'').replace(/ +/g,' ');
      case 'LEN': return Array.from(text).length;
      case 'LEFT':
      case 'RIGHT': {
        const length=b===undefined?1:Math.trunc(numeric(b)), chars=Array.from(text);
        if(length<0) fail('#VALUE! Character count must be zero or positive.');
        return (name==='LEFT'?chars.slice(0,length):chars.slice(Math.max(0,chars.length-length))).join('');
      }
      case 'VALUE': return numeric(text.trim()||'invalid');
      case 'SUBSTITUTE': {
        const find=show(scalar(b)), replacement=show(scalar(c));
        if(!find) return text;
        const parts=text.split(find);
        if(d===undefined) return parts.join(replacement);
        const which=Math.trunc(numeric(d));
        if(which<1) fail('#VALUE! Use a positive occurrence number.');
        return parts.reduce((str,part,i)=>str+(i===which?replacement:i?find:'')+part,'');
      }
      case 'YEAR':
      case 'MONTH':
      case 'DAY': {
        const n=Math.floor(numeric(a));
        if(n<0||n>2958465) fail('#NUM! Check the date.');
        const dt=new Date(epoch+(n-(n>60?1:0))*dayMs);
        const parts=n===60?[1900,2,29]:[dt.getUTCFullYear(),dt.getUTCMonth()+1,dt.getUTCDate()];
        return parts[{YEAR:0,MONTH:1,DAY:2}[name]];
      }
      case 'DATE': {
        let year=Math.trunc(numeric(a));
        if(year<0||year>9999) fail('#NUM! Check the year.');
        if(year<1900) year+=1900;
        const month=Math.trunc(numeric(b)),day=Math.trunc(numeric(c));
        return year===1900&&month===2&&day===29?60:serial(Date.UTC(year,month-1,day));
      }
      case 'ROUND': {
        const n=numeric(a),digits=Math.trunc(numeric(b));
        if(digits>15) return n;
        if(digits< -308) return 0;
        const scale=10**digits, v=Math.abs(n)*scale;
        return Math.sign(n)*Math.round(v+Number.EPSILON*v)/scale;
      }
      case 'MATCH':
      case 'VLOOKUP':
      case 'XLOOKUP': {
        if(name==='MATCH'&&numeric(c)!==0) fail('Use 0 for an exact MATCH in the practice sheet.');
        if(name==='VLOOKUP'&&numeric(d)!==0) fail('Use FALSE for an exact VLOOKUP in the practice sheet.');
        const table=grid(b), keys=name==='VLOOKUP'?table.map(row=>row[0]):cells(b);
        const index=keys.findIndex(key=>compare(key,scalar(a))===0);
        if(index<0) {
          if(name==='XLOOKUP'&&d!==undefined) return d;
          fail('#N/A A matching value was not found.');
        }
        if(name==='MATCH') return index+1;
        if(name==='XLOOKUP') {
          const vals=cells(c);
          if(vals.length!==keys.length) fail('#VALUE! Match the lookup and return ranges.');
          return vals[index];
        }
        const col=Math.trunc(numeric(c))-1;
        if(col<0||col>=table[0].length) fail('#REF! Choose a column in the lookup table.');
        return table[index][col];
      }
      case 'INDEX': {
        const data=grid(a), r=Math.trunc(numeric(b))-1, col=c===undefined?0:Math.trunc(numeric(c))-1;
        if(r<0||r>=data.length||col<0||col>=data[0].length) fail('#REF! Choose a position within the range.');
        return data[r][col];
      }
      case 'UNIQUE': {
        const seen=new Set();
        return grid(a).filter(row=>{
          const key=JSON.stringify(row.map(lower));
          if(seen.has(key)) return false;
          seen.add(key); return true;
        });
      }
      case 'FILTER': {
        const data=grid(a), mask=grid(b);
        if(data.length!==mask.length||mask[0].length!==1) fail('#VALUE! Use one test per row.');
        const found=data.filter((_,i)=>Boolean(mask[i][0]));
        return found.length?found:c!==undefined?c:fail('#CALC! No rows match.');
      }
      case 'SORT': {
        const data=grid(a).slice(), col=(b===undefined?1:numeric(b))-1, order=c===undefined?1:numeric(c);
        if(!Number.isInteger(col)||col<0||col>=data[0].length||![1,-1].includes(order)) fail('#VALUE! Check the sort column and direction.');
        return data.sort((x,y)=>compare(x[col],y[col])*order);
      }
    }
  }

  const practiceExamples = {
    1: [['Count populated product cells','=COUNTA(C2:C5)'],['Order 101 share of revenue','=G2/SUM($G$2:$G$5)']],
    2: [['Check the review rule','=IF(AND(B2="West",G2>=20),"Review","OK")']],
    3: [['Tea revenue','=SUMIF(C2:C5,"Tea",G2:G5)']],
    4: [['Count cleaned characters','=LEN(TRIM("  coffee  "))'],['Read a code suffix','=RIGHT("ORD-101",3)'],['Use lowercase','=LOWER(C2)']],
    5: [['Check a date','=ISNUMBER(F2)'],['Day of month','=DAY(F2)']],
    6: [['Return a message for a missing order','=IFNA(VLOOKUP(999,A2:G5,7,FALSE),"Order missing")']]
  };
  function examples(index) {
    const lesson=window.ROADMAP_EXCEL.lessons[index];
    const worked=lesson.examples.flatMap(example=>example.code.split('\n').map(code=>[example.label,code]));
    return worked.concat(practiceExamples[index]||[]);
  }
  function resultMarkup(formula) {
    try {
      const data=grid(evaluateNode(parse(formula)));
      return '<div class="xl-result-values">'+data.map(row=>'<div>'+row.map(v=>'<span>'+escape(show(v??0))+'</span>').join('')+'</div>').join('')+'</div>';
    } catch(error) {
      return '<span class="xl-error">'+escape(error.message)+'</span>';
    }
  }
  function tableRows() {
    return rows.map((row,r)=>'<tr><th scope="row">'+(r+2)+'</th>'+row.map((v,c)=>{
      const type=c===5?'date':[0,3,4].includes(c)?'number':'text';
      const ref=letters[c]+(r+2);
      return '<td><input aria-label="'+ref+' '+headings[c]+'" data-xl-r="'+r+'" data-xl-c="'+c+'" type="'+type+'" '+(type==='number'?'step="any"':'maxlength="80"')+' value="'+escape(v)+'"></td>';
    }).join('')+'<td data-xl-total="'+r+'">'+escape(show(readCell(r+1,6)))+'</td></tr>').join('');
  }
  function view(index=0,initialFormula) {
    if(!window.ROADMAP_EXCEL.lessons[index]) index=0;
    const opts=examples(index), key=String(index)+'|'+(initialFormula||'');
    const formula=drafts.get(key) ?? initialFormula ?? opts[0][1];
    const matched=opts.findIndex(pair=>pair[1]===formula);
    return '<section class="xl-lab" data-xl-key="'+escape(key)+'" data-xl-index="'+index+'">'+
      '<h3>Excel formula lab</h3><p>Choose an example, then edit its formula or the sales cells. The result updates as you type.</p>'+
      '<details class="xl-sheet"><summary>Edit the Sales worksheet</summary><div class="xl-scroll"><table><caption>Sales · cells A1:G5</caption><thead><tr><th scope="col">Row</th>'+
      headings.map((name,c)=>'<th scope="col"><b>'+letters[c]+'</b> '+name+'</th>').join('')+'</tr></thead><tbody>'+tableRows()+'</tbody></table></div>'+
      '<p>Column G multiplies units by unit price. Dates in column F are stored as Excel date numbers.</p><button class="button" data-xl-reset type="button">Reset example data</button></details>'+
      '<label class="field xl-example">Worked example<select data-xl-select><option value="" '+(matched<0?'selected':'')+'>Custom formula</option>'+
      opts.map(([label,code],i)=>'<option value="'+i+'" '+(matched===i?'selected':'')+'>'+escape(label+' · '+code.split('(')[0].replace(/^=/,''))+'</option>').join('')+
      '</select></label><label class="field">Formula<input class="xl-expression" data-xl-formula type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="1000" value="'+escape(formula)+'"></label>'+
      '<div class="xl-output"><strong>Live result</strong><output aria-live="polite" data-xl-result>'+resultMarkup(formula)+'</output></div></section>';
  }
  function refresh(lab) {
    const formula=lab.querySelector('[data-xl-formula]').value;
    drafts.set(lab.dataset.xlKey,formula);
    lab.querySelector('[data-xl-result]').innerHTML=resultMarkup(formula);
    const options=examples(Number(lab.dataset.xlIndex));
    const selected=options.findIndex(pair=>pair[1]===formula);
    lab.querySelector('[data-xl-select]').value=selected===-1?'':String(selected);
  }
  document.addEventListener('input',e=>{
    const target=e.target,lab=target.closest('.xl-lab');
    if(!lab) return;
    if(target.hasAttribute('data-xl-formula')) {refresh(lab);return;}
    if(!target.hasAttribute('data-xl-r')) return;
    const r=Number(target.dataset.xlR),c=Number(target.dataset.xlC);
    rows[r][c]=target.type==='number'&&target.value!==''?Number(target.value):target.value;
    lab.querySelector('[data-xl-total="'+r+'"]').textContent=show(readCell(r+1,6));
    refresh(lab);
  });
  document.addEventListener('change',e=>{
    if(!e.target.hasAttribute('data-xl-select')) return;
    const lab=e.target.closest('.xl-lab'),box=lab.querySelector('[data-xl-formula]');
    if(e.target.value!=='') box.value=examples(Number(lab.dataset.xlIndex))[Number(e.target.value)][1];
    refresh(lab); box.focus();
  });
  document.addEventListener('click',e=>{
    const button=e.target.closest('[data-xl-reset]');
    if(!button) return;
    const lab=button.closest('.xl-lab');
    rows=fresh();
    lab.querySelector('tbody').innerHTML=tableRows();
    refresh(lab);
  });
  return {view,evaluate:formula=>evaluateNode(parse(formula)),functionNames:Object.keys(arity)};
})();
function liveExcelLab(lessonIndex=0,initialFormula) {
  return excelPractice.view(lessonIndex,initialFormula);
}
