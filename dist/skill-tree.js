'use strict';

const skillTracks = [
  {title:'Prepare and query', description:'Organise records and retrieve the rows you need.', stages:['excel','sql']},
  {title:'Analyse and test', description:'Measure variation, compare groups and check an explanation.', stages:['statistics','advanced']},
  {title:'Report and share', description:'Build a report and communicate a finding that others can check.', stages:['powerbi','portfolio']}
];

function skillBranch(stage) {
  const leaf = (lesson, index) => `<li><a href="${roadmapHref(stage,index)}">${esc(lesson.title)}</a></li>`;
  const visible = stage.lessons.slice(0,2).map(leaf).join('');
  const extra = stage.lessons.slice(2);
  return `<section class="tree-subject">
    <h3><a href="${roadmapHref(stage)}">${esc(stage.title)} ${icon('arrow')}</a></h3>
    <ul class="tree-leaves">${visible}</ul>
    ${extra.length ? `<details class="tree-extra"><summary>${extra.length} more ${extra.length === 1 ? 'lesson' : 'lessons'}</summary>
    <ul class="tree-leaves">${extra.map((lesson,i) => leaf(lesson,i+2)).join('')}</ul></details>` : ''}
  </section>`;
}

function skillTree() {
  return heading('Data analyst skill tree', 'Start with the foundations. Follow a branch, open a lesson, and change its examples to see how the answer changes.',
    '<a class="button primary" href="#roadmap/formulas">Find an Excel formula</a>', 'LEARNING PATH') +
  `<section class="skill-tree" aria-label="Learning branches">
    <section class="tree-root">
      <div class="eyebrow">START HERE</div>
      <h2>${esc(foundationStage.title)}</h2>
      <p>Read a row, define a measure and ask a question you can answer.</p>
      <div class="tree-root-links">${foundationStage.lessons.map((lesson,i)=>`<a href="${roadmapHref(foundationStage,i)}">${i+1}. ${esc(lesson.title)} ${icon('arrow')}</a>`).join('')}</div>
    </section>
    <div class="tree-forks">${skillTracks.map(track=>`<section class="tree-track">
      <div class="tree-track-head"><h2>${esc(track.title)}</h2><p>${esc(track.description)}</p></div>
      <div class="tree-subjects">${track.stages.map(id=>skillBranch(roadmapStages.find(stage=>stage.id===id))).join('')}</div>
    </section>`).join('')}</div>
  </section><div class="card guide-intro">${roadmapPracticeFiles()}</div>`;
}
