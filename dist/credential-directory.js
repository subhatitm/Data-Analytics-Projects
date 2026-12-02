'use strict';

const credentials = window.CREDENTIAL_DIRECTORY;
const credentialTypes = {
  Badge: 'Digital badge',
  Certificate: 'Certificate',
  Credential: 'Applied Skills credential'
};
const initialCredentialFilters = () => ({query: '', topic: '', provider: '', type: ''});
let credentialFilters = initialCredentialFilters();

function findCredentials(filters = credentialFilters) {
  const words = filters.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return credentials.entries.filter(entry => {
    const text = [entry.title, entry.provider, entry.topic, entry.description, credentialTypes[entry.type]].join(' ').toLowerCase();
    return words.every(word => text.includes(word)) &&
      (!filters.topic || entry.topic === filters.topic) &&
      (!filters.provider || entry.provider === filters.provider) &&
      (!filters.type || entry.type === filters.type);
  });
}

function credentialSelect(label, key, values) {
  const option = value => `<option value="${esc(value)}" ${credentialFilters[key] === value ? 'selected' : ''}>${esc(key === 'type' ? credentialTypes[value] : value)}</option>`;
  return `<label class="field">${label}<select id="credential-filter-${key}" data-credential-filter="${key}">
    <option value="">All ${label.toLowerCase()}</option>${values.map(option).join('')}
  </select></label>`;
}

function credentialCard(entry) {
  return `<article class="resource-item credential-card">
    <div class="credential-meta"><span>${esc(entry.provider)}</span>${badge(credentialTypes[entry.type], 'green')}</div>
    <h3>${esc(entry.title)}</h3>
    <p>${esc(entry.description)}</p>
    <span class="credential-topic">${esc(entry.topic)}</span>
    <div class="credential-links">
      ${ext(entry.url, 'Open provider page')}
      ${entry.evidenceUrl && entry.evidenceUrl !== entry.url ? ext(entry.evidenceUrl, 'Award details') : ''}
    </div>
  </article>`;
}

function credentialResultCount(entries) {
  return `${entries.length} of ${credentials.entries.length} credentials`;
}

function credentialResults(entries) {
  return entries.length
    ? `<div class="resource-grid">${entries.map(credentialCard).join('')}</div>`
    : empty('No matching credentials', 'Try a broader keyword or clear the filters.', '', '', 'search');
}

function updateCredentialResults() {
  const entries = findCredentials();
  $('#credential-result-count').textContent = credentialResultCount(entries);
  $('#credential-results').innerHTML = credentialResults(entries);
}

function credentialDirectory() {
  const values = key => [...new Set(credentials.entries.map(entry => entry[key]))].sort();
  const entries = findCredentials();
  return `<section aria-labelledby="credential-directory-title">
    <div class="card panel credential-filters">
      <h2 id="credential-directory-title">Credential directory</h2>
      <div class="credential-fields">
        <label class="field credential-query">Search credentials
          <input id="credential-search" type="search" value="${esc(credentialFilters.query)}" placeholder="Try SQL, Excel or a provider">
        </label>
        ${credentialSelect('Topics', 'topic', values('topic'))}
        ${credentialSelect('Providers', 'provider', values('provider'))}
        ${credentialSelect('Types', 'type', values('type'))}
      </div>
      <div class="credential-filter-actions">
        <span id="credential-result-count" role="status">${credentialResultCount(entries)}</span>
        ${btn('Clear filters', 'credential-reset', '', 'ghost')}
      </div>
    </div>
    <div id="credential-results">${credentialResults(entries)}</div>
  </section>`;
}

function setCredentialView(filters = {}) {
  credentialFilters = {...initialCredentialFilters(), ...filters};
}
