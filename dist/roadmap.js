'use strict';

const [foundationStage, statisticsStage, reportingStage, portfolioStage] = window.ROADMAP_CORE;
const roadmapStages = [foundationStage, window.ROADMAP_EXCEL, window.ROADMAP_SQL, statisticsStage,
  window.ROADMAP_ADVANCED, reportingStage, portfolioStage];
const roadmapHref = (stage, index = 0) => '#roadmap/' + stage.id + '/' + (index + 1);

function roadmapSelection(hash) {
  const [, stageId, number] = hash.replace(/^#/, '').split('/');
  const stage = roadmapStages.find(item => item.id === stageId) || foundationStage;
  const index = Number(number) - 1;
  return {stage, index: Number.isInteger(index) && stage.lessons[index] ? index : 0};
}

function roadmapSearchItems() {
  return roadmapStages.flatMap(stage => stage.lessons.map((lesson, index) => ({
    title: stage.title + ' · ' + lesson.title,
    desc: lesson.explain,
    keywords: [stage.goal, ...lesson.examples.map(example => example.code + ' ' + example.label)].join(' '),
    route: roadmapHref(stage, index).slice(1),
    type: 'Roadmap lesson'
  }))).concat({title:'Excel formula library', desc:'Search Excel functions and open a practice example.',
    keywords:'spreadsheet functions reference workbook', route:'roadmap/formulas', type:'Formula library'});
}

function roadmapLessonLink(stage, index, prefix) {
  return `<a class="button" href="${roadmapHref(stage, index)}">${prefix} · ${esc(stage.lessons[index].title)}</a>`;
}

function roadmapPracticeFiles() {
  return `<details class="guide-files"><summary>Open the practice data and downloads</summary>
    <p>These four fictional orders are used throughout the guide. Each row is one order. Prices are in US dollars.</p>
    <div class="guide-table-wrap"><table><caption>Sales practice data</caption>
    <thead><tr>${['order_id','region','product','units','unit_price','order_date'].map(name => `<th scope="col">${name}</th>`).join('')}</tr></thead>
    <tbody>${[[101,'East','Tea',2,5,'2025-01-01'],[102,'West','Coffee',1,8,'2025-01-02'],[103,'East','Coffee',3,8,'2025-01-03'],[104,'West','Tea',4,5,'2025-01-04']].map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div><div class="guide-actions">
    <a class="button" href="practice/sales.xlsx" download>Download the Excel practice workbook</a>
    <a class="button" href="practice/sales.csv" download>Download sales.csv</a>
    <a class="button" href="practice/sales.sql" download>Download SQLite setup</a></div></details>`;
}

function roadmap() {
  const [, subject, detail] = location.hash.split('/');
  if (subject === 'formulas') return formulaLibrary(detail);
  if (!roadmapStages.some(item => item.id === subject)) return skillTree();
  const {stage, index} = roadmapSelection(location.hash);
  const stageIndex = roadmapStages.indexOf(stage);
  const lesson = stage.lessons[index];
  const previous = index > 0 ? roadmapLessonLink(stage, index - 1, 'Previous') : '';
  const nextStage = roadmapStages[stageIndex + 1];
  const next = index < stage.lessons.length - 1 ? roadmapLessonLink(stage, index + 1, 'Next lesson')
    : nextStage ? `<a class="button primary" href="${roadmapHref(nextStage)}">Next stage · ${esc(nextStage.title)} ${icon('arrow')}</a>`
    : '<a class="button primary" href="#projects">Open my projects</a>';
  const lab = stage.id === 'excel' ? liveExcelLab(index)
    : stage.id === 'sql' ? liveSqlLab(index) : liveMetricLab(stage.id, index);
  return '<a class="tree-back" href="#roadmap">← Back to the skill tree</a>' +
    heading(esc(stage.title), esc(stage.goal), '<a class="button" href="#roadmap/formulas">Find an Excel formula</a>', 'ANALYTICS SKILL TREE') +
    `<div class="card guide-intro"><p>${esc(stage.intro)}</p>${roadmapPracticeFiles()}</div>
    <div class="guide-layout">
      <nav class="card guide-contents" aria-label="Lessons in ${esc(stage.title)}"><h2>${esc(stage.title)} lessons</h2>
      <label class="field guide-picker">Choose a lesson<select id="guide-lesson-picker">
      ${stage.lessons.map((item, i) => `<option value="${roadmapHref(stage, i)}" ${index === i ? 'selected' : ''}>${i + 1}. ${esc(item.title)}</option>`).join('')}
      </select></label><ol>
      ${stage.lessons.map((item, i) => `<li><a href="${roadmapHref(stage, i)}" ${index === i ? 'aria-current="page"' : ''}>${esc(item.title)}</a></li>`).join('')}
      </ol><details class="guide-links" ${['excel', 'sql'].includes(stage.id) ? 'open' : ''}><summary>${stage.id === 'excel' ? 'Excel function library' : 'Official references'}</summary>${stage.links.map(link => ext(link.url, link.label)).join('')}</details></nav>
      <article class="card guide-lesson" aria-labelledby="guide-lesson-title">
        <span class="eyebrow">Lesson ${index + 1} of ${stage.lessons.length} · ${esc(stage.title)}</span>
        <h2 id="guide-lesson-title" tabindex="-1">${esc(lesson.title)}</h2><p>${esc(lesson.explain)}</p>
        <ol class="guide-steps">${lesson.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>
        ${lab}
        ${lesson.examples.map(example => `<section class="guide-example"><h3>${esc(example.label)}</h3>
          <pre><code>${esc(example.code)}</code></pre><p><strong>Expected result</strong> ${esc(example.result)}</p></section>`).join('')}
        <section class="guide-exercise"><h3>Try it yourself</h3><p>${esc(lesson.practice)}</p>
        <details><summary>Check your answer</summary><p>${esc(lesson.answer)}</p></details></section>
        <div class="guide-actions">${previous}${next}</div>
      </article>
    </div>`;
}
