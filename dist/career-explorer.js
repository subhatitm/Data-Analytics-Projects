'use strict';

const careerPaths = window.CAREER_PATHS;
const legacyRoles = window.CAREER_DATA.roleTracks;
const roleTracks = [...careerPaths.map(path => ({id: path.id, title: path.role})), ...legacyRoles];
const roleTrackTitles = () => [...new Set([...roleTracks.map(role => role.title), ...state.leads.map(lead => lead.role).filter(Boolean)])];
const findCareerPath = id => careerPaths.find(path => path.id === id);
let viewedCareerPath = '';

function careerPathDetail(path) {
  const current = path.id === state.profile.target;
  return `<article class="card career-detail" aria-labelledby="career-path-name">
    <div class="career-detail-header">
      <div class="skill-icon">${icon('chart')}</div>
      <div><div class="eyebrow">${esc(path.title)}</div><h2 id="career-path-name">${esc(path.role)}</h2><p>${esc(path.summary)}</p></div>
      ${btn(current ? 'Saved focus' : 'Set as my focus', 'target', current ? 'check' : 'target', current ? 'soft' : '', `data-id="${path.id}" ${current ? 'disabled' : ''}`)}
    </div>
    <div class="career-detail-body">
      <div>
        <h3>What you would measure</h3>
        <ul class="career-metrics">${path.metrics.map(metric => `<li>${esc(metric)}</li>`).join('')}</ul>
        <h3>What to learn first</h3>
        <ol class="career-steps">${path.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>
      </div>
      <div class="career-project">
        <div class="eyebrow">PORTFOLIO PROJECT</div>
        <h3>${esc(path.project.title)}</h3>
        <p>${esc(path.project.description)}</p>
        <p class="small">${esc(path.project.tools.join(' · '))}</p>
        ${btn('Use this project brief', 'career-project', 'plus', 'primary', `data-id="${path.id}"`)}
        <a class="button ghost" href="#resources" data-credential-topic="${esc(path.topic)}">Explore ${esc(path.topic)} credentials ${icon('arrow')}</a>
      </div>
    </div>
  </article>`;
}

function roles() {
  const current = findCareerPath(viewedCareerPath) || findCareerPath(state.profile.target) || careerPaths[0];
  return heading('Find your analytics path', 'Explore what analysts do across industries, then choose a project you can build.', '', 'CAREER PATHS') +
    `<fieldset class="career-options">
      <legend>Choose an industry</legend>
      <div class="career-option-grid">${careerPaths.map(path => `<button type="button" class="button career-option"
        data-action="career-path" data-id="${path.id}" aria-pressed="${path.id === current.id}" aria-controls="career-path-details">${esc(path.title)}</button>`).join('')}</div>
    </fieldset>
    <div id="career-path-details" aria-live="polite">${careerPathDetail(current)}</div>
    <details class="card panel career-public-roles" id="career-public-roles" ${legacyRoles.some(role => role.id === state.profile.target) ? 'open' : ''}>
      <summary>Compare additional government and public-sector roles</summary>
      <div class="role-grid">${legacyRoles.map(role => `<article class="card role-card">
        <h3>${esc(role.title)}</h3>
        <h4>Relevant experience</h4><p>${esc(role.strengths)}</p>
        <h4>Skills or evidence to build</h4><p>${esc(role.gaps)}</p>
        <h4>Check before applying</h4><p>${esc(role.checks)}</p>
        <h4>A practical next step</h4><p>${esc(role.next)}</p>
        ${btn(state.profile.target === role.id ? 'Saved focus' : 'Set as my focus', 'target', 'target', '', `data-id="${role.id}" ${state.profile.target === role.id ? 'disabled' : ''}`)}
      </article>`).join('')}</div>
    </details>`;
}

function showCareerPath(id) {
  const path = findCareerPath(id);
  if (!path) return;
  viewedCareerPath = id;
  $('#career-path-details').innerHTML = careerPathDetail(path);
  document.querySelectorAll('[data-action="career-path"]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.id === id));
  });
}

function saveFocusRole(id) {
  if (!roleTracks.some(role => role.id === id)) return;
  state.profile.target = id;
  if (persist()) {
    if (findCareerPath(id)) showCareerPath(id);
    else render();
    toast('Focus role saved');
  }
}

function openCareerProject(id) {
  const path = findCareerPath(id);
  if (path) openProjectBrief(undefined, path.project);
}
