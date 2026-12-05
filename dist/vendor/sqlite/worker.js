'use strict';

// Local browser distribution of sql.js 1.17.0. See LICENSE and AUTHORS.
importScripts('sql-wasm.js');

let engine;
let seed;

async function initialize() {
  const [SQL, response] = await Promise.all([
    initSqlJs({ locateFile: name => new URL(name, self.location.href).href }),
    fetch(new URL('../../practice/sales.sql', self.location.href))
  ]);
  if (!response.ok) throw new Error('Could not load the sample sales database.');
  engine = SQL;
  seed = await response.text();
  self.postMessage({ type: 'ready' });
}

function withoutLeadingComments(text) {
  return text.replace(/^(?:\s+|--[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/)+/, '');
}

function runQuery(query) {
  if (query.length > 12000) throw new Error('Keep your query under 12,000 characters.');
  if (!/^(SELECT|WITH)\b/i.test(withoutLeadingComments(query))) {
    throw new Error('Start with SELECT or WITH to read the sample tables.');
  }
  // Each run starts with the same rows, even after a cancelled query or error.
  const db = new engine.Database();
  let statement;
  try {
    db.run(seed);
    db.run('PRAGMA hard_heap_limit = 16777216; PRAGMA query_only = ON;');
    statement = db.prepare(query);
    const remainder = query.slice(statement.getSQL().length);
    if (withoutLeadingComments(remainder)) throw new Error('Run one query at a time.');
    const columns = statement.getColumnNames();
    if (!columns.length) throw new Error('Select at least one column to display.');
    if (columns.length > 32) throw new Error('Choose up to 32 columns for this preview.');
    const rows = [];
    let truncated = false;
    while (statement.step()) {
      if (rows.length === 100) { truncated = true; break; }
      rows.push(statement.get().map(value => {
        if (value instanceof Uint8Array) return '(' + value.length + ' binary bytes)';
        if (typeof value === 'string' && value.length > 512) return value.slice(0, 512) + '…';
        return value;
      }));
    }
    return {columns: columns.map(name => name.slice(0, 256)), rows, truncated};
  } finally {
    if (statement) statement.free();
    db.close();
  }
}

self.onmessage = event => {
  const {query} = event.data;
  try {
    self.postMessage({type: 'results', ...runQuery(query)});
  } catch (error) {
    self.postMessage({type: 'query-error', message: String(error.message || error).slice(0, 300)});
  }
};

initialize().catch(() => self.postMessage({type: 'load-error'}));
