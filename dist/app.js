'use strict';

const main = document.querySelector('#main');
const archivePeriod = '2026-09-to-12';
const archiveLabel = '9–12 月换题季';
const recordedDates = question => [question.date, ...(question.otherDates || [])].filter(Boolean);
const latestDate = question => recordedDates(question).reduce((latest, date) => date > latest ? date : latest, '');
const matchesMonth = (question, month) => recordedDates(question).some(date => date.slice(5, 7) === month);
const questions = [...window.Speaking, ...window.Writing, ...window.SeasonSpeaking, ...window.SupplementalRecalls]
  .sort((a, b) => latestDate(b).localeCompare(latestDate(a)));
const questionById = new Map(questions.map(question => [question.id, question]));
const cognitionById = new Map(Object.entries(window.Cognition || {}));
const expressions = window.ExpressionJudgments;
const expressionById = new Map(expressions.map(lesson => [lesson.id, lesson]));
const expressionByQuestion = new Map(expressions.map(lesson => [lesson.question, lesson]));
const months = [7, 8, 9, 10, 11, 12];
const hasNotes = window.IELTSEdition.privateNotes;
const settings = Object.fromEntries(['speaking', 'writing', 'notes'].map(page => [
  page, {query: '', part: '', month: '', topic: '', page: 1}
]));
const labels = {speaking: '口语', writing: '写作', notes: '学习笔记'};
const categoryOrder = ['个人素材', '口语', '写作', '词汇与表达', '英语语法', '听力', '阅读', '练习与复盘', '方法与计划'];
const storageKey = 'ielts-source-practice-v1';
let state = {saved: [], done: [], drafts: {}, reasoning: {}};
let storageWorks = true;
try {
  const previous = JSON.parse(localStorage.getItem(storageKey) || '{}');
  state = {
    saved: Array.isArray(previous.saved) ? previous.saved : [],
    done: Array.isArray(previous.done) ? previous.done : [],
    drafts: previous.drafts && typeof previous.drafts === 'object' ? previous.drafts : {},
    reasoning: previous.reasoning && typeof previous.reasoning === 'object' && !Array.isArray(previous.reasoning)
      ? previous.reasoning : {}
  };
} catch {
  storageWorks = false;
}

let library;
let noteRequest;
let noteError = false;
let disposePage = () => {};
let activePath = 'home';

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => (
  {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]
));
const normalize = value => String(value).normalize('NFC').toLocaleLowerCase();
const countWords = value => (String(value).match(/[A-Za-z0-9]+(?:['’.-][A-Za-z0-9]+)*/g) || []).length;
const option = (value, label) => '<option value="' + escapeHtml(value) + '">' + escapeHtml(label) + '</option>';
const go = path => { location.hash = path; };
const chip = (value, text) => '<button class="chip" type="button" data-part="' + escapeHtml(value) + '" aria-pressed="false">' + escapeHtml(text) + '</button>';
const paragraphs = value => value.split(/\n\s*\n/).map(line => '<p>' + escapeHtml(line).replace(/\n/g, '<br>') + '</p>').join('');
const list = (values, className) => values?.length ? '<ul class="' + className + '">' + values.map(value => '<li>' + escapeHtml(value) + '</li>').join('') + '</ul>' : '';
const sourceLink = source => '<a target="_blank" rel="noopener noreferrer" href="' + escapeHtml(source[1]) + '">' + escapeHtml(source[0]) + '</a>';
function dateText(date) {
  const [, month, day] = date.split('-');
  return '2026 年 ' + Number(month) + ' 月' + (day ? ' ' + Number(day) + ' 日' : '');
}
function recallTime(question) {
  return question.date ? dateText(question.date) : archiveLabel;
}
function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    storageWorks = true;
  } catch {
    storageWorks = false;
  }
}
function toggleState(key, id) {
  state[key] = state[key].includes(id) ? state[key].filter(value => value !== id) : [...state[key], id];
  persist();
}
function loadNotes() {
  if (!hasNotes || noteRequest) return;
  noteError = false;
  noteRequest = fetch('./notes.json', {cache: 'no-store'})
    .then(response => {
      if (!response.ok) throw new Error('Notes could not be loaded');
      return response.json();
    })
    .then(data => {
      if (!Array.isArray(data.notes) || !data.counts) throw new Error('Notes format is invalid');
      library = data;
      library.byId = new Map(data.notes.map(note => [note.id, note]));
      library.byName = new Map();
      const addName = (name, note) => {
        const key = normalize(name);
        const matches = library.byName.get(key) || [];
        if (!matches.includes(note)) library.byName.set(key, [...matches, note]);
      };
      for (const note of data.notes) {
        addName(note.name, note);
        addName(note.title, note);
        addName(note.path.replace(/\.md$/, ''), note);
      }
    })
    .catch(() => { noteError = true; })
    .finally(() => {
      noteRequest = null;
      if (activePath.startsWith('note/') || (activePath === 'notes' && noteParams().get('view') === 'archive')) render(false);
    });
}
function questionCard(q) {
  const done = state.done.includes(q.id) ? '<span>已完成</span>' : '';
  return `<a class="q-card" href="#practice/${q.id}">
    <div class="meta"><span class="badge">${q.part}</span><span>${q.module || q.topic}</span><span>${recallTime(q)}</span>${done}</div>
    <h3>${q.title}</h3><p lang="en">${escapeHtml(q.prompt)}</p>
  </a>`;
}
function showHome() {
  const module = (href, label, title, detail, count, cls = '') => `<a class="module" href="#${href}">
    <span class="badge ${cls}">${label}</span><h2>${title}</h2><p>${detail}</p>${count ? '<strong>' + count + '</strong>' : ''}
  </a>`;
  main.innerHTML = `<section class="hero">
    <div><span class="eyebrow">2026 年 7 月 1 日至 12 月 3 日</span><h1>雅思练习室</h1>
    <p>从你知道的事实和经历出发，判断该说什么，自己组织答案。换个情境，再试一次。</p>
    <div class="actions"><a class="btn primary" href="#thinking">开始认知练习</a><a class="btn secondary" href="#speaking">练口语</a><a class="btn secondary" href="#writing">练写作</a></div></div>
    <div class="hero-graphic" aria-hidden="true"><span>Aa</span><i></i></div>
  </section>
  <section class="section" aria-labelledby="modules"><div class="section-title"><h2 id="modules">学习入口</h2></div><div class="module-grid">
    ${module('speaking','SPEAKING','口语题库','Part 1 简答 · Part 2 话题卡 · Part 3 讨论',questions.filter(q => q.kind === 'speaking').length)}
    ${module('writing','WRITING','写作题库','A 类图表 · G 类书信 · Task 2 议论文',questions.filter(q => q.kind === 'writing').length,'warm')}
    ${hasNotes ? module('notes','NOTEBOOK','英语学习笔记','按遇到的卡点找练法，调用你的经历和论证素材。') : ''}
  </div></section>
  <section class="section" aria-labelledby="latest"><div class="section-title"><h2 id="latest">近期练习题</h2><a class="small" href="#sources">题源与日期说明</a></div>
    <div class="cards">${questions.slice(0, 6).map(questionCard).join('')}</div>
  </section>`;
}
function showThinking() {
  const paths = [
    ['口语 Part 1', '用一个细节把短答说清', '先弄清问题问的是个人偏好、频率还是过去经历，再选能解释回答的一个细节。', 'paper-reading', 'garden'],
    ['口语 Part 2', '找一段能让人听懂的经历', '判断题目要听众理解哪件事，再决定哪些人物、动作和变化值得用进故事。', 'teamwork', 'shelter-signs'],
    ['口语 Part 3', '找出观点成立的条件', '从两个具体情况出发，解释结果为何会不同，再说自己的判断。', 'ecotourism', 'season-films-other-cultures'],
    ['写作 Task 1 · A 类', '用比较写出概述', '先对齐指标和比较范围，再判断哪个差异能代表整张图。', 'retail-table', 'silk-workers'],
    ['写作 Task 1 · G 类', '给收信人可以采取的下一步', '区分对方需要核实的事实、你能提供的证据，以及你希望对方做的事。', 'delayed-train', 'gt-newspaper-article-correction'],
    ['写作 Task 2', '让理由能够支撑结论', '把命题范围和因果关系讲清，再检验你的例子是否真的支持立场。', 'language-class-size', 'public-health-responsibility']
  ];
  main.innerHTML = `<header class="page-head"><span class="eyebrow">REASONING PRACTICE</span><h1>认知练习</h1>
    <p>认知大于表征。每题先做判断、自己作答，再换个情境检验你能否独立生成答案。</p></header>
    <div class="module-grid thinking-paths">${paths.map(([label, title, detail, first, next]) => `<section class="surface stack path-card">
      <span class="badge">${label}</span><h2>${title}</h2><p class="muted">${detail}</p>
      <div class="actions">
        <a class="btn primary" href="#practice/${first}" aria-label="开始练习 ${title}">开始练习</a>
        <a class="btn" href="#practice/${next}" aria-label="换题练 ${questionById.get(next).title}">换题练</a>
      </div>
    </section>`).join('')}</div>
    <section class="section" aria-labelledby="expressions"><div class="section-title"><h2 id="expressions">把判断写成英语</h2></div>
      <div class="cards">${expressions.map(expressionCard).join('')}</div></section>`;
}
function expressionCard(lesson) {
  return `<a class="q-card" href="#expression/${lesson.id}"><h3>${escapeHtml(lesson.title)}</h3><p>${escapeHtml(lesson.scene)}</p></a>`;
}
function showBank(page) {
  const filters = settings[page];
  const speaking = page === 'speaking';
  const bank = questions.filter(q => q.kind === page);
  const types = speaking ? ['Part 1','Part 2','Part 3'] : ['Task 1','Task 2','A 类图表','G 类书信'];
  const topics = [...new Set(bank.map(q => q.topic))].sort((a, b) => a.localeCompare(b, 'zh'));
  main.innerHTML = `<header class="page-head"><span class="eyebrow">${speaking ? 'SPEAKING' : 'WRITING'}</span><h1>${labels[page]}题库</h1>
    <p>${speaking ? '先用自己的经历回答，再打开示范对照。' : '在限时草稿里完成作答，再与范文和提纲对照。'}</p></header>
  <div class="toolbar">
    <input type="search" id="query" placeholder="搜索中英文题目" aria-label="搜索中英文题目">
    <select id="month" aria-label="月份或换题季">${option('', '全部时间')}${months.map(month => option(String(month).padStart(2, '0'), month + ' 月')).join('')}${speaking ? option(archivePeriod, archiveLabel + ' · 月份未核实') : ''}</select>
    <select id="topic" aria-label="主题">${option('', '全部主题')}${topics.map(topic => option(topic, topic)).join('')}</select>
    <button class="btn primary" id="random" type="button">随机抽题</button>
  </div><div class="filters" aria-label="题型">${chip('', '全部题型')}${types.map(type => chip(type, type)).join('')}</div>
  <div class="result-line"><span id="count" role="status"></span><a href="#sources">查看收录范围</a></div><div id="results"></div>`;
  const results = main.querySelector('#results');
  const random = main.querySelector('#random');
  const query = main.querySelector('#query');
  const month = main.querySelector('#month');
  const topic = main.querySelector('#topic');
  const pageSize = 24;
  let matching = [];
  function update() {
    const needle = normalize(filters.query.trim());
    matching = bank.filter(q => {
      const type = q.module || (q.part === 'Task 1' ? 'A 类图表' : '');
      return (!filters.part || q.part === filters.part || type === filters.part)
        && (!filters.month || (filters.month === archivePeriod ? q.period === archivePeriod && !q.date : matchesMonth(q, filters.month)))
        && (!filters.topic || q.topic === filters.topic)
        && (!needle || normalize([q.title, q.topic, q.prompt, ...(q.cues || [])].join(' ')).includes(needle));
    });
    main.querySelector('#count').textContent = matching.length + ' 道题';
    main.querySelectorAll('[data-part]').forEach(button => button.setAttribute('aria-pressed', button.dataset.part === filters.part));
    random.disabled = matching.length === 0;
    const pages = Math.max(1, Math.ceil(matching.length / pageSize));
    filters.page = Math.max(1, Math.min(filters.page, pages));
    const start = (filters.page - 1) * pageSize;
    results.innerHTML = matching.length
      ? '<div class="cards">' + matching.slice(start, start + pageSize).map(questionCard).join('') + '</div>'
      : '<p class="empty">没有符合条件的题目。可以清空关键词或调整筛选。</p>';
    if (pages > 1) {
      results.insertAdjacentHTML('beforeend', `<div class="pagination" aria-label="题库分页">
        <button class="btn" type="button" id="previous-page" ${filters.page === 1 ? 'disabled' : ''}>上一页</button>
        <span>第 ${filters.page} / ${pages} 页</span>
        <button class="btn" type="button" id="next-page" ${filters.page === pages ? 'disabled' : ''}>下一页</button></div>`);
      const turnPage = offset => {
        filters.page += offset;
        update();
        const first = results.querySelector('.q-card');
        first.focus({preventScroll: true});
        first.scrollIntoView({block: 'start'});
      };
      results.querySelector('#previous-page').addEventListener('click', () => turnPage(-1));
      results.querySelector('#next-page').addEventListener('click', () => turnPage(1));
    }
  }
  query.value = filters.query;
  month.value = filters.month;
  topic.value = filters.topic;
  query.addEventListener('input', () => { filters.query = query.value; filters.page = 1; update(); });
  month.addEventListener('change', () => { filters.month = month.value; filters.page = 1; update(); });
  topic.addEventListener('change', () => { filters.topic = topic.value; filters.page = 1; update(); });
  main.querySelectorAll('[data-part]').forEach(button => button.addEventListener('click', () => {
    filters.part = button.dataset.part;
    filters.page = 1;
    update();
  }));
  random.addEventListener('click', () => go('practice/' + matching[Math.floor(Math.random() * matching.length)].id));
  update();
}
function tableMarkup(headers, rows, caption) {
  return `<div class="chart"><table>${caption ? '<caption>' + escapeHtml(caption) + '</caption>' : ''}
  <thead><tr>${headers.map(cell => '<th scope="col">' + cell + '</th>').join('')}</tr></thead>
  <tbody>${rows.map(row => '<tr>' + row.map(cell => '<td>' + cell + '</td>').join('') + '</tr>').join('')}</tbody></table></div>`;
}
function judgmentMarkup(lesson, choiceLanguage = '') {
  return `<section class="surface thinking-block" id="judgment" aria-labelledby="judgment-heading">
    ${choiceLanguage ? '' : '<span class="eyebrow">先做判断</span>'}
    <h2 id="judgment-heading" tabindex="-1">${choiceLanguage ? '先做判断' : escapeHtml(lesson.title)}</h2>
    <p class="thinking-scene">${escapeHtml(lesson.scene)}</p>
    <form id="judge-form" class="thinking-form">
      <fieldset><legend>${escapeHtml(lesson.ask)}</legend>
        <div class="thinking-choices">${lesson.options.map(([choice], index) => `<label class="thinking-choice">
          <input type="radio" name="judgment" value="${index}"><span${choiceLanguage ? ' lang="en"' : ''}>${escapeHtml(choice)}</span>
        </label>`).join('')}</div>
      </fieldset>
      <button class="btn primary" id="judge-check" type="submit" disabled>检验判断</button>
      <div id="judge-feedback" class="thinking-feedback" role="status" hidden>
        <strong id="judge-result"></strong><p id="judge-detail"></p>
      </div>
    </form>
    <details class="thinking-basis"><summary>看判断依据</summary><p>${escapeHtml(lesson.model)}</p></details>
  </section>`;
}
function transferMarkup(lesson) {
  return `<section class="surface thinking-block" id="transfer" aria-labelledby="transfer-heading">
    <span class="eyebrow">迁移检验</span><h2 id="transfer-heading" tabindex="-1">换个情境再判断</h2>
    <p class="thinking-scene" id="transfer-prompt">${escapeHtml(lesson.transfer.prompt)}</p>
    <label for="transfer-draft" class="label">我的判断和理由</label>
    <textarea id="transfer-draft" aria-describedby="transfer-prompt" placeholder="写下选什么、为什么，或哪个条件改变了结论。"></textarea>
    <p class="small muted" id="transfer-status"></p>
    <details class="thinking-basis"><summary>对照自查要点</summary><p>${escapeHtml(lesson.transfer.check)}</p></details>
  </section>`;
}
function setupCognition(key, lesson) {
  const previous = state.reasoning[key] || {};
  const choice = Number.isInteger(previous.choice) && previous.choice >= 0 && previous.choice < lesson.options.length
    ? previous.choice : null;
  const entry = {
    choice,
    checked: previous.checked === true && choice !== null,
    transfer: typeof previous.transfer === 'string' ? previous.transfer : ''
  };
  const form = main.querySelector('#judge-form');
  const check = main.querySelector('#judge-check');
  const feedback = main.querySelector('#judge-feedback');
  const transfer = main.querySelector('#transfer-draft');
  const transferStatus = main.querySelector('#transfer-status');
  function saveEntry() {
    state.reasoning[key] = entry;
    persist();
  }
  function showFeedback() {
    feedback.hidden = !entry.checked;
    check.disabled = entry.choice === null;
    if (!entry.checked) return;
    const matched = entry.choice === lesson.correct;
    feedback.dataset.result = matched ? 'matched' : 'review';
    main.querySelector('#judge-result').textContent = matched ? '这个判断有依据' : '再核对一个条件';
    main.querySelector('#judge-detail').textContent = lesson.options[entry.choice][1];
  }
  if (entry.choice !== null) form.elements.judgment.value = String(entry.choice);
  showFeedback();
  form.addEventListener('change', () => {
    entry.choice = Number(form.elements.judgment.value);
    entry.checked = false;
    saveEntry();
    showFeedback();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (entry.choice === null) return;
    entry.checked = true;
    saveEntry();
    showFeedback();
  });
  function updateTransferStatus() {
    transferStatus.textContent = storageWorks ? '判断与变式草稿保存在当前浏览器' : '当前浏览器无法保存草稿';
  }
  transfer.value = entry.transfer;
  updateTransferStatus();
  transfer.addEventListener('input', () => {
    entry.transfer = transfer.value;
    saveEntry();
    updateTransferStatus();
  });
  main.querySelectorAll('[data-jump]').forEach(button => button.addEventListener('click', () => {
    const target = document.getElementById(button.dataset.jump);
    const heading = target.querySelector('h2, textarea');
    heading.focus({preventScroll: true});
    target.scrollIntoView({block: 'start'});
  }));
}
function showExpression(lesson) {
  const linked = questionById.get(lesson.question);
  main.innerHTML = `<a class="back" href="#thinking">返回认知练习</a>
    <header class="page-head"><span class="eyebrow">表达判断</span><h1>${escapeHtml(lesson.title)}</h1></header>
    <div class="expression-page stack">
      ${judgmentMarkup(lesson, 'en')}
      ${transferMarkup(lesson)}
      <details class="surface"><summary>对照英文表达</summary><p>${escapeHtml(lesson.bridge)}</p></details>
      <p><a class="btn" href="#practice/${linked.id}">应用到${escapeHtml(linked.title)}</a></p>
    </div>`;
  setupCognition('expression:' + lesson.id, lesson);
}
function showQuestion(q) {
  const lesson = cognitionById.get(q.id);
  const expression = expressionByQuestion.get(q.id);
  const speaking = q.kind === 'speaking';
  const part2 = q.part === 'Part 2';
  const timerModes = speaking
    ? (part2 ? [['准备', 60], ['作答', 120]] : [['单题练习', q.part === 'Part 1' ? 35 : 60]])
    : [['写作', q.part === 'Task 1' ? 1200 : 2400]];
  const chart = q.chart ? tableMarkup(q.chart.headers.map(escapeHtml), q.chart.rows.map(row => row.map(escapeHtml)), '根据回忆主题重编的练习材料') : '';
  const related = questions.filter(other => other.id !== q.id && other.kind === q.kind && other.topic === q.topic).slice(0, 3);
  main.innerHTML = `<a class="back" href="#${q.kind}">返回${labels[q.kind]}题库</a><div class="sheet-shell">
    <div class="stack">
    ${lesson ? `<nav class="thinking-jumps" aria-label="本题练习">
      <button type="button" class="btn" data-jump="judgment">做判断</button>
      <button type="button" class="btn" data-jump="own-answer">自己作答</button>
      <button type="button" class="btn" data-jump="transfer">试变式</button>
      <button type="button" class="btn" data-jump="compare-answer">对照范例</button>
    </nav>` : ''}
    <article class="surface question">
      <div class="meta"><span class="badge">${q.part}</span><span>${q.module || q.topic}</span><span>${recallTime(q)}</span><span>${q.evidence}</span></div>
      <h1>${q.title}</h1><p class="prompt" lang="en">${escapeHtml(q.prompt)}</p><div lang="en">${list(q.cues, 'cues')}${chart}</div>
      <div class="source">出处 · ${[q.source, ...(q.extraSources || [])].map(sourceLink).join(' · ')}
        ${q.otherDates?.length ? '<br>其他公开记录 · ' + q.otherDates.map(dateText).join('、') : ''}</div>
    </article>
    ${lesson ? judgmentMarkup(lesson) : ''}
    <section class="surface" id="own-answer"><label for="draft" class="label">${speaking ? '我的口语提纲' : '我的写作草稿'}</label>
      <textarea id="draft" lang="en" placeholder="${speaking ? '记关键词、故事细节或复盘笔记…' : '在这里写英文答案…'}"></textarea>
      <p class="small muted" id="draftStatus" aria-live="polite"></p>
    </section>
    ${lesson ? transferMarkup(lesson) : ''}
    <section class="sample-section" id="compare-answer">
    ${lesson ? '<h2 tabindex="-1">对照作答</h2>' : ''}
    <details class="surface"><summary>对照作答提纲</summary>${list(q.plan, 'plan')}</details>
    <details class="surface" id="sample"><summary>看原创英文范例${q.minimum ? ' · ' + countWords(q.answer) + ' 词' : ''}</summary>
      ${lesson?.bridge ? '<p class="thinking-bridge">' + escapeHtml(lesson.bridge) + '</p>' : ''}
      <div class="answer" lang="en">${paragraphs(q.answer)}</div>
      ${speaking && 'speechSynthesis' in window ? '<div class="actions space"><button class="btn" id="read" type="button">朗读范例</button><button class="btn" id="silence" type="button">停止朗读</button></div>' : ''}
    </details>
    ${expression ? '<a class="btn expression-link" href="#expression/' + expression.id + '">练习表达 · ' + escapeHtml(expression.title) + '</a>' : ''}
    </section></div>
    <aside class="stack"><section class="surface" aria-label="训练计时">
      <h2>练习计时</h2><p class="small muted space" id="timerLabel"></p><output id="clock" class="timer" aria-live="off"></output>
      <div class="actions"><button class="btn primary" id="start" type="button">开始</button><button class="btn" id="reset" type="button">重置</button></div>
      ${part2 ? '<button class="btn space" id="skipPrep" type="button">直接开始作答</button>' : ''}
      <p class="small muted space" id="timerMessage" role="status"></p></section>
    <section class="surface"><h2>练习记录</h2><div class="actions space">
      <button class="btn" id="save" type="button"></button><button class="btn primary" id="done" type="button"></button>
    </div><p class="small muted space" id="recordStatus" role="status"></p></section>${hasNotes ? '<section id="study-links" class="surface"></section>' : ''}
    ${related.length ? '<section class="surface"><h2>同主题题目</h2><ul class="plan">' + related.map(other =>
      '<li><a href="#practice/' + other.id + '">' + other.title + '</a></li>').join('') + '</ul></section>' : ''}
    </aside></div>`;
  if (hasNotes) fillStudyLinks(main.querySelector('#study-links'), q);
  if (lesson) setupCognition(q.id, lesson);
  const draft = main.querySelector('#draft');
  draft.value = typeof state.drafts[q.id] === 'string' ? state.drafts[q.id] : '';
  function updateDraftStatus() {
    const limit = q.minimum ? ' / 至少 ' + q.minimum + ' 词' : '';
    main.querySelector('#draftStatus').textContent = countWords(draft.value) + ' 词' + limit + (storageWorks ? ' · 保存在当前浏览器' : ' · 浏览器存储不可用');
  }
  draft.addEventListener('input', () => {
    if (draft.value) state.drafts[q.id] = draft.value;
    else delete state.drafts[q.id];
    persist();
    updateDraftStatus();
  });
  updateDraftStatus();
  const save = main.querySelector('#save');
  const done = main.querySelector('#done');
  function updateButtons() {
    const saved = state.saved.includes(q.id);
    const completed = state.done.includes(q.id);
    save.textContent = saved ? '取消收藏' : '收藏';
    done.textContent = completed ? '撤销完成' : '标为完成';
    save.setAttribute('aria-pressed', saved);
    done.setAttribute('aria-pressed', completed);
    document.querySelector('#recordStatus').textContent = storageWorks ? '' : '浏览器存储不可用。';
  }
  save.addEventListener('click', () => { toggleState('saved', q.id); updateButtons(); });
  done.addEventListener('click', () => { toggleState('done', q.id); updateButtons(); });
  updateButtons();
  const endTimer = setupTimer(timerModes);
  const read = main.querySelector('#read');
  if (read) {
    read.addEventListener('click', () => {
      window.speechSynthesis.cancel();
      const message = new SpeechSynthesisUtterance(q.answer);
      message.lang = 'en-GB';
      message.rate = .93;
      window.speechSynthesis.speak(message);
    });
    main.querySelector('#silence').addEventListener('click', () => window.speechSynthesis.cancel());
  }
  disposePage = () => {
    endTimer();
    if (read) window.speechSynthesis.cancel();
  };
}
function setupTimer(modes) {
  const clock = main.querySelector('#clock');
  const label = main.querySelector('#timerLabel');
  const message = main.querySelector('#timerMessage');
  const start = main.querySelector('#start');
  const skip = main.querySelector('#skipPrep');
  let stage = 0, remaining = modes[0][1] * 1000, deadline = 0, interval = null;
  function draw() {
    const total = Math.ceil(Math.max(0, remaining) / 1000);
    clock.textContent = Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0');
    label.textContent = modes[stage][0];
    start.textContent = interval ? '暂停' : remaining === 0 ? '重新开始' : remaining === modes[stage][1] * 1000 ? '开始' : '继续';
    if (skip) skip.hidden = stage !== 0;
  }
  function stop() {
    clearInterval(interval);
    interval = null;
  }
  function tick() {
    remaining = Math.max(0, deadline - Date.now());
    if (!remaining && stage < modes.length - 1) {
      stage += 1;
      deadline += modes[stage][1] * 1000;
      remaining = Math.max(0, deadline - Date.now());
      message.textContent = '准备结束，开始作答。';
    }
    if (!remaining) {
      stop();
      message.textContent = '时间到。';
    }
    draw();
  }
  function begin() {
    if (!remaining) {
      stage = 0;
      remaining = modes[0][1] * 1000;
    }
    deadline = Date.now() + remaining;
    message.textContent = '';
    interval = setInterval(tick, 160);
    draw();
  }
  start.addEventListener('click', () => {
    if (interval) {
      tick();
      stop();
      draw();
    } else begin();
  });
  main.querySelector('#reset').addEventListener('click', () => {
    stop();
    stage = 0;
    remaining = modes[0][1] * 1000;
    message.textContent = '';
    draw();
  });
  skip?.addEventListener('click', () => {
    stop();
    stage = 1;
    remaining = modes[stage][1] * 1000;
    begin();
  });
  draw();
  return stop;
}
function noteCard(note) {
  return `<a class="q-card" href="#note/${note.id}"><h3>${escapeHtml(note.title)}</h3>
    <div class="meta"><span class="badge">${escapeHtml(note.category)}</span><span>${escapeHtml(note.group)}</span></div></a>`;
}
function showArchive(category, loadingNote = false) {
  const filters = settings.notes;
  if (category !== null && (category === '' || categoryOrder.includes(category)) && filters.part !== category) {
    filters.part = category;
    filters.query = '';
    filters.page = 1;
  }
  const heading = loadingNote ? '原始笔记' : '原始笔记档案';
  const header = `<a class="back" href="#notes">返回学习笔记</a><header class="page-head"><h1>${heading}</h1>
    ${!loadingNote && library ? '<p>共 ' + library.notes.length + ' 篇。可搜标题、目录与正文。</p>' : ''}</header>`;
  if (!library) {
    main.innerHTML = header + (noteError
      ? '<div class="empty">笔记加载失败。 <button class="btn" id="retry">重试</button></div>'
      : '<p class="empty" role="status">正在加载笔记…</p>');
    main.querySelector('#retry')?.addEventListener('click', () => { loadNotes(); render(false); });
    if (!noteError) loadNotes();
    return;
  }
  main.innerHTML = header + `<div class="toolbar"><input type="search" id="query" placeholder="搜索笔记标题、目录或正文" aria-label="搜索笔记全文"></div>
  <div class="filters" aria-label="笔记分类">${chip('', '全部')}${categoryOrder.filter(c => library.counts[c]).map(c => chip(c, c + ' · ' + library.counts[c])).join('')}</div>
  <div class="result-line"><span id="count" role="status"></span></div><div id="results"></div>`;
  const results = main.querySelector('#results');
  const query = main.querySelector('#query');
  const pageSize = 24;
  const sorted = [...library.notes].sort((a, b) => a.title.localeCompare(b.title, 'zh'));
  const searchIndex = new Map();
  function update() {
    const terms = normalize(filters.query.trim()).split(/\s+/).filter(Boolean);
    const matching = sorted.filter(note => {
      if (filters.part && note.category !== filters.part) return false;
      if (!terms.length) return true;
      if (!searchIndex.has(note.id)) searchIndex.set(note.id, normalize([note.title, note.path, note.body].join(' ')));
      return terms.every(term => searchIndex.get(note.id).includes(term));
    });
    const pages = Math.max(1, Math.ceil(matching.length / pageSize));
    filters.page = Math.min(filters.page, pages);
    const offset = (filters.page - 1) * pageSize;
    main.querySelector('#count').textContent = matching.length + ' 篇笔记';
    main.querySelectorAll('[data-part]').forEach(button => button.setAttribute('aria-pressed', button.dataset.part === filters.part));
    results.innerHTML = matching.length
      ? '<div class="cards">' + matching.slice(offset, offset + pageSize).map(noteCard).join('') + '</div>'
      : '<p class="empty">没有符合条件的笔记。</p>';
    if (pages > 1) {
      results.insertAdjacentHTML('beforeend', `<div class="pagination"><button class="btn" id="prev" ${filters.page === 1 ? 'disabled' : ''}>上一页</button>
      <span>第 ${filters.page} / ${pages} 页</span><button class="btn" id="next" ${filters.page === pages ? 'disabled' : ''}>下一页</button></div>`);
      results.querySelector('#prev').addEventListener('click', () => { filters.page -= 1; update(); results.scrollIntoView(); });
      results.querySelector('#next').addEventListener('click', () => { filters.page += 1; update(); results.scrollIntoView(); });
    }
  }
  query.value = filters.query;
  query.addEventListener('input', () => { filters.query = query.value; filters.page = 1; update(); });
  main.querySelectorAll('[data-part]').forEach(button => button.addEventListener('click', () => {
    filters.part = button.dataset.part;
    filters.page = 1;
    history.replaceState(null, '', '#notes?view=archive' + (filters.part ? '&category=' + encodeURIComponent(filters.part) : ''));
    update();
  }));
  update();
}
function assetMarkup(asset, label, embed) {
  const url = './note-assets/' + encodeURIComponent(asset);
  const name = escapeHtml(label);
  if (embed && /\.(png|jpe?g|webp|gif)$/i.test(asset)) {
    return '<img class="note-image" loading="lazy" src="' + url + '" alt="' + name + '">';
  }
  if (embed && /\.(mp3|wav|m4a)$/i.test(asset)) {
    return '<audio controls preload="none" src="' + url + '" aria-label="' + name + '"></audio>';
  }
  return '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + name + '</a>';
}
function inlineMarkdown(line, assets) {
  const syntax = /(!?\[\[([^\]]+)\]\]|!?\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*)/g;
  let cursor = 0;
  let html = '';
  for (const match of line.matchAll(syntax)) {
    html += escapeHtml(line.slice(cursor, match.index));
    const [token, , wiki, label, url, code, strong, emphasis] = match;
    if (wiki) {
      const [target, name] = wiki.split('|', 2);
      const file = target.split('#')[0].trim();
      const attachment = assets?.[file.normalize('NFC')];
      const plain = file.replace(/\.md$/, '');
      const notes = library.byName.get(normalize(plain));
      const result = notes?.length === 1 && notes[0];
      if (attachment) html += assetMarkup(attachment, target, token.startsWith('!'));
      else if (result) html += '<a href="#note/' + result.id + '">' + escapeHtml(name || target) + '</a>';
      else html += '<span>' + escapeHtml(name || target) + '</span>';
    } else if (url) {
      const attachment = assets?.[url.trim().normalize('NFC')];
      html += attachment ? assetMarkup(attachment, label, token.startsWith('!'))
        : !token.startsWith('!') && /^https?:\/\//i.test(url)
        ? '<a target="_blank" rel="noopener noreferrer" href="' + escapeHtml(url) + '">' + escapeHtml(label) + '</a>'
        : escapeHtml(label);
    } else if (code) html += '<code>' + escapeHtml(code) + '</code>';
    else if (strong) html += '<strong>' + escapeHtml(strong) + '</strong>';
    else html += '<em>' + escapeHtml(emphasis) + '</em>';
    cursor = match.index + token.length;
  }
  return html + escapeHtml(line.slice(cursor));
}
function markdown(note) {
  const lines = note.body.split(/\r?\n/);
  const inline = text => inlineMarkdown(text, note.assets);
  const content = [];
  for (let index = 0; index < lines.length;) {
    const line = lines[index];
    const heading = line.match(/^(#{1,6})\s+(.+)/);
    const bullet = line.match(/^\s*(?:[-*+] |\d+\. )(.+)/);
    if (!line.trim()) { index += 1; continue; }
    if (/^\s*```/.test(line)) {
      const block = [];
      while (++index < lines.length && !/^\s*```/.test(lines[index])) block.push(lines[index]);
      content.push('<pre><code>' + escapeHtml(block.join('\n')) + '</code></pre>');
      index += 1;
    } else if (heading) {
      const level = Math.min(4, heading[1].length + 1);
      content.push('<h' + level + '>' + inline(heading[2]) + '</h' + level + '>');
      index += 1;
    } else if (line.includes('|') && /^\s*\|?\s*:?-{2,}/.test(lines[index + 1] || '')) {
      const splitRow = row => row.trim().replace(/^\||\|$/g, '').split('|').map(cell => inline(cell.trim()));
      const headers = splitRow(line);
      const rows = [];
      index += 2;
      while (index < lines.length && lines[index].includes('|')) rows.push(splitRow(lines[index++]));
      content.push(tableMarkup(headers, rows));
    } else if (bullet) {
      const tag = /^\s*\d+\./.test(line) ? 'ol' : 'ul';
      const rows = [];
      const pattern = tag === 'ol' ? /^\s*\d+\.\s+(.+)/ : /^\s*[-*+]\s+(.+)/;
      while (index < lines.length) {
        const next = lines[index].match(pattern);
        if (!next) break;
        rows.push('<li>' + inline(next[1]) + '</li>');
        index += 1;
      }
      content.push('<' + tag + '>' + rows.join('') + '</' + tag + '>');
    } else if (/^>/.test(line)) {
      const quotes = [];
      while (index < lines.length && /^>/.test(lines[index])) quotes.push(inline(lines[index++].replace(/^>\s?/, '')));
      content.push('<blockquote>' + quotes.join('<br>') + '</blockquote>');
    } else if (/^\s*---+\s*$/.test(line)) {
      content.push('<hr>');
      index += 1;
    } else {
      content.push('<p>' + inline(line) + '</p>');
      index += 1;
    }
  }
  return content.join('');
}
function noteSection(body, heading) {
  const lines = body.split(/\r?\n/);
  const start = lines.findIndex(line => /^#{1,6}\s/.test(line) && line.trim() === heading);
  if (start < 0) return null;
  const level = heading.match(/^#+/)[0].length;
  const sibling = new RegExp('^#{1,' + level + '}\\s');
  const stop = lines.findIndex((line, index) => index > start && sibling.test(line));
  return lines.slice(start, stop < 0 ? lines.length : stop).join('\n');
}
function showNote(id, params) {
  if (!hasNotes) { showNotebook(params); return; }
  if (!library) { showArchive(null, true); return; }
  const note = library.byId.get(id);
  if (!note) { showMissing(); return; }
  const heading = params.get('section');
  const excerpt = heading ? noteSection(note.body, heading) : null;
  const from = params.get('from');
  const back = /^(guide|material)\/[a-z0-9-]+$/.test(from || '') ? '#' + from : '#notes?view=archive';
  main.innerHTML = `<a class="back" href="${back}">${from && back !== '#notes?view=archive' ? '返回摘编' : '返回笔记档案'}</a><header class="page-head"><span class="eyebrow">${escapeHtml(note.category)}</span>
  <h1>${escapeHtml(note.title)}</h1><p class="note-path">${escapeHtml(note.path)}${note.excerpt ? ' · 英语学习相关章节' : ''}</p></header>
  ${excerpt ? '<a class="btn note-full-link" href="#note/' + note.id + (from ? '?from=' + encodeURIComponent(from) : '') + '">看整篇原文</a>' : ''}
  <article class="surface note-body">${markdown(excerpt ? {...note, body: excerpt} : note)}</article>`;
}
function showProgress() {
  const hasTransfer = key => {
    const value = state.reasoning[key]?.transfer;
    return typeof value === 'string' && value.trim().length > 0;
  };
  const groups = [
    ['已完成', state.done.filter(id => questionById.has(id))],
    ['有变式作答', Object.keys(state.reasoning).filter(id => questionById.has(id) && hasTransfer(id))],
    ['收藏题目', state.saved.filter(id => questionById.has(id))],
    ['有草稿的题目', Object.keys(state.drafts).filter(id => questionById.has(id))]
  ];
  main.innerHTML = `<header class="page-head"><span class="eyebrow">MY PRACTICE</span><h1>我的练习</h1><p>草稿、变式作答、收藏和完成记录保存在当前浏览器。</p></header>` + groups.map(([name, ids]) =>
    `<section class="section"><div class="section-title"><h2>${name}</h2><span class="muted">${ids.length} 道</span></div>
    ${ids.length ? '<div class="cards">' + [...ids].reverse().map(id => questionCard(questionById.get(id))).join('') + '</div>'
      : '<p class="empty">暂无记录。</p>'}</section>`).join('');
  const draftedExpressions = expressions.filter(lesson => hasTransfer('expression:' + lesson.id));
  if (draftedExpressions.length) {
    main.insertAdjacentHTML('beforeend', `<section class="section"><div class="section-title"><h2>有作答的表达变式</h2></div>
      <div class="cards">${draftedExpressions.map(expressionCard).join('')}</div></section>`);
  }
}
function showSources() {
  const official = ['IELTS 官方考试形式', 'https://www.ielts.org/take-a-test/test-types/ielts-academic-test'];
  const gt = ['IELTS G 类写作要求', 'https://ielts.org/take-a-test/test-types/ielts-general-training-test/ielts-general-training-format-writing'];
  const countRow = (label, relevant) => [
    label, ...['Part 1', 'Part 2', 'Part 3', 'Task 1', 'Task 2'].map(part => relevant.filter(q => q.part === part).length)
  ];
  const counts = months.map(month => countRow(month + ' 月', questions.filter(q => matchesMonth(q, String(month).padStart(2, '0')))));
  counts.push(countRow('9–12 月季题 · 月份未核实', questions.filter(q => q.period === archivePeriod && !q.date)));
  counts.push(countRow('去重后全站', questions));
  const sources = Array.from(new Map(questions.flatMap(q => [q.source, ...(q.extraSources || [])]).map(source => [source[1], source])).values());
  const archives = [
    ['Langujet · 7–9 月口语和写作回忆', 'https://langujet.com/ielts-recent-questions/'],
    ['Ashore · 9–12 月口语季题', 'https://tryashore.com/ielts/speaking/questions/2026-september-december'],
    ['Ieltsa · 口语 Part 3 题目与相关话题卡', 'https://ieltsactualtests.com/speaking/part-3'],
    ['IELTS Writing Practice · 写作月度档案', 'https://ieltswritingpractice.app/recent-ielts-writing-questions/'],
    ['Oxford English Global · 11 月写作 Task 2 回忆', 'https://www.oxfordenglishglobal.com/blog/ielts-writing-task-2-questions-november-2026/']
  ];
  main.innerHTML = `<header class="page-head"><h1>题源与收录说明</h1><p>2026 年 7 月 1 日至 12 月 3 日 · 公开考生回忆与题源汇编</p></header>
  <div class="stack">
  <section class="surface"><h2>按月收录</h2>
  ${tableMarkup(['时间','口语 Part 1','口语 Part 2','口语 Part 3','写作 Task 1','写作 Task 2'], counts)}
  <ul class="plan">
    <li>收录公开考生回忆、带日期的题库记录，以及换题季专题汇编。题干以英文重新表述，题卡和追问的补写会标明依据。</li>
    <li>日期根据题源标为考试日期、公开报告日、记录日或月份。相同题目只保留一个条目。多个可核对的月份会分别计入月度表，去重后全站数量见末行。</li>
    <li>换题季题单按 9–12 月当前可查的汇编标注。具体月份无法核实时，归入换题季一栏。</li>
    <li>标记为图表或布局改编的条目使用独立设计的练习数据，范文按站内图表作答。</li>
    <li>认知练习里的情境和变式为本网站设计，英文范例为原创示范。写作训练按 Task 1 约 20 分钟、至少 150 词，Task 2 约 40 分钟、至少 250 词设置。 ${sourceLink(official)} · ${sourceLink(gt)}</li>
  </ul></section>
  <section class="surface"><h2>查阅更大的题源档案</h2><ul class="source-list">${archives.map(source => '<li>' + sourceLink(source) + '</li>').join('')}</ul></section>
  <section class="surface"><h2>站内题目的公开出处</h2><ul class="source-list">${sources.map(source => '<li>' + sourceLink(source) + '</li>').join('')}</ul></section></div>`;
}
function showMissing() {
  main.innerHTML = '<p class="empty">找不到这条内容。<a class="btn" href="#home">返回总览</a></p>';
}
function render(moveFocus = true) {
  const [path, query] = (location.hash.slice(1) || 'home').split('?');
  const [page, id] = path.split('/');
  if (path === 'main') return;
  disposePage();
  disposePage = () => {};
  activePath = path;
  let section = page;
  if (page === 'home') showHome();
  else if (page === 'thinking') showThinking();
  else if (page === 'expression' && expressionById.has(id)) {
    section = 'thinking';
    showExpression(expressionById.get(id));
  }
  else if (page === 'speaking' || page === 'writing') showBank(page);
  else if (page === 'notes') showNotebook(new URLSearchParams(query));
  else if (page === 'progress') showProgress();
  else if (page === 'sources') showSources();
  else if (page === 'note') { section = 'notes'; showNote(id, new URLSearchParams(query)); }
  else if (page === 'guide' || page === 'material') { section = 'notes'; showNotebookEntry(page, id); }
  else if (page === 'practice' && questionById.has(id)) {
    const q = questionById.get(id);
    section = q.kind;
    showQuestion(q);
  } else showMissing();
  document.querySelectorAll('#nav [data-page]').forEach(link => {
    if (link.dataset.page === section) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = (main.querySelector('h1')?.textContent || '雅思练习室') + ' · IELTS Source';
  if (moveFocus) { main.focus({preventScroll: true}); window.scrollTo(0, 0); }
}
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
window.addEventListener('hashchange', () => render());
render(false);
