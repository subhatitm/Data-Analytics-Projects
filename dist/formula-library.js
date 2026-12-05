'use strict';

const formulaPresets = new Map();
const formulaExtras = Object.create(null);
const formulaDirectory = {query:'', category:'', live:false, page:0};
const formulaPageSize = 20;

function registerFormula(name, args) {
  const native = excelPractice.functionNames.includes(name);
  const fn = window.formulajs?.[name] ?? name.split('.').reduce((obj,key)=>obj?.[key], window.formulajs);
  if (!native && typeof fn !== 'function') return;
  if (!native) formulaExtras[name] = (...values) => {
    if (values.flat(Infinity).some(value => typeof value === 'number' && Math.abs(value) > 1e7))
      throw new Error('Use smaller numbers for this practice example.');
    return fn(...values);
  };
  formulaPresets.set(name, {index:0, formula:'=' + name + '(' + args + ')'});
}

window.ROADMAP_EXTRA_EXCEL = formulaExtras;
const formulaGroups = [
  ['ABS SIGN INT SQRT LN LOG10 EXP COS SIN TAN ATAN COSH SINH TANH ASINH ACOSH DEGREES RADIANS EVEN ODD ISODD ISEVEN ISNUMBER N', 'D2'],
  ['ACOS ASIN ATANH','0.5'],
  ['PI TRUE FALSE',''],
  ['MIN MAX COUNT COUNTA COUNTBLANK AVERAGE MEDIAN SUM PRODUCT DEVSQ AVEDEV GEOMEAN HARMEAN SUMSQ STDEV.S STDEV.P VAR.S VAR.P SKEW KURT','G2:G5'],
  ['LARGE SMALL','G2:G5,2'],
  ['PERCENTILE.INC PERCENTILE.EXC','G2:G5,0.5'],
  ['QUARTILE.INC QUARTILE.EXC','G2:G5,2'],
  ['RANK.EQ RANK.AVG','G2,G2:G5'],
  ['CORREL PEARSON RSQ COVARIANCE.P COVARIANCE.S SLOPE INTERCEPT SUMPRODUCT SUMX2MY2 SUMX2PY2 SUMXMY2','D2:D5,G2:G5'],
  ['ROUND ROUNDUP ROUNDDOWN TRUNC','G2/3,2'],
  ['CEILING FLOOR MROUND MOD POWER QUOTIENT GCD LCM ATAN2','G2,D2'],
  ['CEILING.MATH FLOOR.MATH CEILING.PRECISE FLOOR.PRECISE','G2/3'],
  ['DELTA GESTEP','D2,2'],
  ['LOWER UPPER PROPER LEN T CLEAN TRIM ISTEXT ISNONTEXT','C2'],
  ['EXACT','C2,C5'], ['LEFT RIGHT','C2,2'], ['MID','C2,2,2'],
  ['FIND SEARCH','"e",C2'], ['CONCATENATE CONCAT','B2," ",C2'],
  ['SUBSTITUTE','C2,"Tea","Black tea"'], ['REPLACE','C2,1,1,"t"'],
  ['CODE UNICODE','C2'], ['CHAR UNICHAR','65'], ['VALUE','"62"'],
  ['DEC2HEX DEC2OCT DEC2BIN ROMAN','G2'], ['HEX2DEC','"1F"'], ['OCT2DEC','"12"'], ['BIN2DEC','"1010"'], ['ARABIC','"XIV"'],
  ['BITAND BITOR BITXOR','D2,D3'], ['NOT','D2>3'], ['AND OR XOR','D2>1,E2>10'],
  ['ISLOGICAL','D2>1'], ['IF','D2>1,"Multiple","Single"'], ['IFNA IFERROR','G2,0'],
  ['CHOOSE','D2,"First","Second"'], ['ISBLANK','C2'], ['LOG','G2,10'],
  ['YEAR MONTH DAY','F2'], ['DATE','2025,1,1'], ['TYPE','G2'],
  ['PMT','0.05/12,12,1000'], ['FV','0.05/12,12,-100'], ['PV','0.05/12,12,-100'],
  ['NPV','0.05,G2:G5'], ['SLN','1000,100,5'], ['SYD','1000,100,5,1'],
  ['NORM.S.DIST','1,TRUE'], ['NORM.S.INV','0.975'], ['STANDARDIZE','G2,15,5']
];
for (const [names,args] of formulaGroups) {
  for (const name of names.split(' ')) registerFormula(name,args);
}
window.ROADMAP_EXCEL.lessons.forEach((lesson,index)=>{
  for (const item of lesson.examples) {
    for (const formula of item.code.split('\n')) {
      const name = /^=([A-Z][A-Z0-9.]*)\(/.exec(formula)?.[1];
      if (name) formulaPresets.set(name,{index,formula});
    }
  }
});

function formulaMatches() {
  const q = formulaDirectory.query.toLowerCase().trim();
  return window.EXCEL_FUNCTION_INDEX.filter(([name,category]) =>
    name.toLowerCase().includes(q) && (!formulaDirectory.category || category === formulaDirectory.category)
    && (!formulaDirectory.live || formulaPresets.has(name)));
}

function formulaResults() {
  const matches = formulaMatches();
  const start = formulaDirectory.page * formulaPageSize;
  const rows = matches.slice(start,start + formulaPageSize).map(([name,category]) =>
    `<li><strong>${esc(name)}</strong><small>${esc(category)}</small><a class="button" href="#roadmap/formulas/${encodeURIComponent(name)}">${formulaPresets.has(name)?'Try live':'Excel reference'}</a></li>`).join('');
  return `<p role="status">${matches.length ? `Showing ${start+1}–${Math.min(start+formulaPageSize,matches.length)} of ${matches.length} functions.` : 'No matching functions. Try a shorter name or choose another category.'}</p>
    <ul class="formula-rows">${rows}</ul><div class="formula-page-controls">
    <button type="button" class="button" data-formula-step="-1" ${start ? '' : 'disabled'}>Previous</button>
    <button type="button" class="button" data-formula-step="1" ${start+formulaPageSize < matches.length ? '' : 'disabled'}>Next</button></div>`;
}

function formulaLibrary(encodedName) {
  let name;
  try { name = decodeURIComponent(encodedName || '').toUpperCase(); } catch { name = ''; }
  const row = window.EXCEL_FUNCTION_INDEX.find(item=>item[0].toUpperCase() === name);
  const back = '<a class="tree-back" href="#roadmap">← Back to the skill tree</a>';
  const workbook = '<a class="button" download href="practice/sales.xlsx">Download Excel workbook</a>';
  if (row) {
    const demo = formulaPresets.get(row[0]);
    const url = new URL(row[2],'https://support.microsoft.com/en-us/excel/').href;
    return '<a class="tree-back" href="#roadmap/formulas">← All Excel functions</a>' +
      heading(esc(row[0]), esc(row[1])+' function',workbook,'EXCEL FORMULA LIBRARY') +
      `<div class="card guide-intro">${demo?'Open Microsoft’s guide for the syntax and arguments.':'Open Microsoft’s guide to see the syntax, arguments and Excel version requirements. Try the function in the downloadable workbook using a compatible version of Excel.'}
      ${ext(url, row[0]+' on Microsoft Support')}</div>` + (demo?liveExcelLab(demo.index,demo.formula):'');
  }
  const categories = [...new Set(window.EXCEL_FUNCTION_INDEX.map(row=>row[1]))].sort();
  const liveCount = window.EXCEL_FUNCTION_INDEX.filter(([name])=>formulaPresets.has(name)).length;
  return back + heading('Excel formula library',`Browse ${window.EXCEL_FUNCTION_INDEX.length} Microsoft reference entries. Choose “Try live” on any of the ${liveCount} worked functions to edit its formula and see the result.`,workbook,'ANALYTICS SKILL TREE') +
    `<div class="card formula-tools"><label class="field">Function name<input type="search" id="formula-query" placeholder="For example, SUMIFS" value="${esc(formulaDirectory.query)}"></label>
    <label class="field">Category<select id="formula-category"><option value="">All categories</option>${categories.map(c=>`<option ${c===formulaDirectory.category?'selected':''}>${esc(c)}</option>`).join('')}</select></label>
    <label class="field">Practice mode<select id="formula-mode"><option value="">All functions</option><option value="live" ${formulaDirectory.live?'selected':''}>Try live</option></select></label></div>
    <section class="card formula-results" id="formula-results">${formulaResults()}</section>`;
}

function refreshFormulaResults() {
  const results = document.getElementById('formula-results');
  if (results) results.innerHTML = formulaResults();
}
document.addEventListener('input',event=>{
  if (event.target.id !== 'formula-query') return;
  formulaDirectory.query=event.target.value; formulaDirectory.page=0; refreshFormulaResults();
});
document.addEventListener('change',event=>{
  if (event.target.id === 'formula-category') formulaDirectory.category=event.target.value;
  else if (event.target.id === 'formula-mode') formulaDirectory.live=event.target.value==='live';
  else return;
  formulaDirectory.page=0; refreshFormulaResults();
});
document.addEventListener('click',event=>{
  const button = event.target.closest('[data-formula-step]');
  if (!button || button.disabled) return;
  formulaDirectory.page+=Number(button.dataset.formulaStep);
  refreshFormulaResults();
  const list = document.getElementById('formula-results');
  list.scrollIntoView({block:'start'});
  list.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
});
