'use strict';

function liveSqlLab(lessonIndex, examples = window.ROADMAP_SQL.lessons[lessonIndex].examples) {
  return `<section class="sql-lab" id="sql-lab" aria-labelledby="sql-lab-title">
    <h3 id="sql-lab-title">Live SQL lab</h3>
    <p>Edit a query to see the result from the four sales orders. Changes run in your browser as you type.</p>
    <div class="sql-lab-tools"><label class="field">Worked query
      <select data-sql-examples>${examples.map(example => `<option value="${esc(example.code)}">${esc(example.label)}</option>`).join('')}</select>
    </label><button class="button" type="button" data-sql-reset>Reset query</button></div>
    <label class="field sql-lab-editor">SQL query
      <textarea data-sql-editor rows="6" maxlength="12000" spellcheck="false" autocapitalize="off" autocomplete="off">${esc(examples[0].code)}</textarea>
    </label>
    <details class="sql-lab-schema"><summary>Available tables and columns</summary>
      <p><code>sales</code> · order_id, region, product, units, unit_price, order_date</p>
      <p><code>products</code> · product, supplier</p>
    </details>
    <p class="sql-lab-status" role="status" data-sql-status>Preparing SQLite…</p>
    <div class="sql-lab-output" data-sql-output></div>
  </section>`;
}

function displaySqlTable(output, result) {
  const table = document.createElement('table');
  table.setAttribute('aria-label', 'Live SQL query results');
  const header = table.createTHead().insertRow();
  for (const name of result.columns) {
    const column = document.createElement('th');
    column.scope = 'col';
    column.textContent = name;
    header.append(column);
  }
  const body = table.createTBody();
  for (const values of result.rows) {
    const row = body.insertRow();
    for (const value of values) {
      const cell = row.insertCell();
      cell.textContent = value === null ? 'NULL' : String(value);
      if (value === null) cell.className = 'sql-lab-null';
    }
  }
  output.replaceChildren(table);
}

let currentSqlPanel;
let releaseSqlLab;

function mountLiveSqlLab() {
  const panel = document.querySelector('#sql-lab');
  if (panel === currentSqlPanel) return;
  if (releaseSqlLab) releaseSqlLab();
  currentSqlPanel = panel;
  releaseSqlLab = null;
  if (!panel?.querySelector) return;

  const editor = panel.querySelector('[data-sql-editor]');
  const examples = panel.querySelector('[data-sql-examples]');
  const status = panel.querySelector('[data-sql-status]');
  const output = panel.querySelector('[data-sql-output]');
  let worker;
  let ready = false;
  let running = false;
  let debounce;
  let watchdog;

  function stop() {
    clearTimeout(watchdog);
    if (worker) worker.terminate();
    worker = null;
    ready = running = false;
  }

  function unavailable() {
    stop();
    status.textContent = 'SQLite could not load. Check your connection and reset the query to retry.';
  }

  function sendQuery() {
    running = true;
    status.textContent = 'Running query…';
    watchdog = setTimeout(() => {
      stop();
      status.textContent = 'This query took too long. Try a narrower filter or a smaller join.';
    }, 2500);
    worker.postMessage({query: editor.value});
  }

  function run() {
    output.replaceChildren();
    if (!editor.value.trim()) {
      status.textContent = 'Enter a SELECT query or choose a worked example.';
      return;
    }
    if (ready) { sendQuery(); return; }
    if (worker) return;
    status.textContent = 'Loading the SQLite engine and sample orders…';
    try {
      worker = new Worker(new URL('vendor/sqlite/worker.js', document.baseURI));
    } catch {
      unavailable();
      return;
    }
    const activeWorker = worker;
    watchdog = setTimeout(unavailable, 20000);
    worker.onerror = () => { if (worker === activeWorker) unavailable(); };
    worker.onmessage = event => {
      if (worker !== activeWorker) return;
      const result = event.data;
      clearTimeout(watchdog);
      if (result.type === 'ready') {
        ready = true;
        clearTimeout(debounce);
        run();
      } else if (result.type === 'results') {
        running = false;
        displaySqlTable(output, result);
        const count = result.rows.length;
        status.textContent = result.truncated ? 'Showing the first 100 rows.' :
          count === 0 ? '0 rows. No orders matched this query.' : count + (count === 1 ? ' result row.' : ' result rows.');
      } else if (result.type === 'query-error') {
        running = false;
        status.textContent = 'Check your SQL: ' + result.message;
      } else {
        unavailable();
      }
    };
  }

  function schedule() {
    clearTimeout(debounce);
    if (running) stop();
    output.replaceChildren();
    status.textContent = 'Updating query…';
    debounce = setTimeout(run, 250);
  }

  function reset() {
    clearTimeout(debounce);
    if (running) stop();
    editor.value = examples.value;
    run();
  }

  examples.addEventListener('change', reset);
  panel.querySelector('[data-sql-reset]').addEventListener('click', reset);
  editor.addEventListener('input', schedule);
  releaseSqlLab = () => { clearTimeout(debounce); stop(); };
  run();
}
