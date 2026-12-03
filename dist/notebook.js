'use strict';

const notebookTracks = {
  speaking: {title: '口语答题', problem: '我知道一些细节，怎样选出能回答题目的那一个？'},
  writing: {title: '写作判断', problem: '这组数据或事实，能支持哪种结论？'},
  language: {title: '把意思说成英文', problem: '同一场景可以怎么说？换一个词或结构，意思会怎样变？'},
  input: {title: '听力与阅读', problem: '词都看见了，怎样判断选项和原文表达的是不是同一个意思？'}
};
const notebookBanks = {
  experience: {title: '个人经历', problem: '找一段发生过的事，判断哪些细节能支撑这道题。'},
  mechanism: {title: '论证素材', problem: '从一个可解释的因果关系出发，检查前提和例外。'}
};
const archiveHref = '#notes?view=archive';
const trackHref = track => '#notes?track=' + track;
const bankHref = kind => '#notes?view=materials&kind=' + kind;
const entryHref = (type, id) => '#' + type + '/' + encodeURIComponent(id);
const noteParams = () => new URLSearchParams(location.hash.split('?')[1]);
let notebook;
let notebookRequest;
let notebookError = false;

function loadNotebook() {
  if (notebook) return Promise.resolve(notebook);
  if (!notebookRequest) {
    notebookError = false;
    notebookRequest = fetch('./notebook.json')
      .then(response => {
        if (!response.ok) throw new Error('Notebook could not be loaded');
        return response.json();
      })
      .then(data => {
        if (!Array.isArray(data.guides) || !Array.isArray(data.materials) || !data.sources) {
          throw new Error('Notebook format is invalid');
        }
        notebook = data;
        return notebook;
      })
      .catch(() => { notebookError = true; return null; })
      .finally(() => { notebookRequest = null; });
  }
  return notebookRequest;
}

function notebookUnavailable() {
  main.innerHTML = `<header class="page-head"><h1>学习笔记</h1></header>
    <p class="empty">个人学习笔记可在所有者私密版打开。<a class="btn" href="#thinking">开始认知练习</a></p>`;
}

function waitForNotebook() {
  main.innerHTML = `<header class="page-head"><h1>学习笔记</h1></header>${notebookError
    ? '<div class="empty"><p>学习笔记暂时无法加载。</p><div class="actions space"><button class="btn" id="retry-notebook">重试</button><a class="btn" href="' + archiveHref + '">查原始笔记</a></div></div>'
    : '<p class="empty" role="status">正在加载学习笔记…</p>'}`;
  const hash = location.hash;
  function fetchAndRender() {
    loadNotebook().then(() => { if (location.hash === hash) render(false); });
  }
  if (notebookError) main.querySelector('#retry-notebook').addEventListener('click', fetchAndRender);
  else fetchAndRender();
}

function showNotebook(params) {
  if (!hasNotes) { notebookUnavailable(); return; }
  const view = params.get('view');
  const category = params.get('category');
  if (view === 'archive') { showArchive(category || ''); return; }
  const legacyTrack = {'口语': 'speaking', '写作': 'writing', '词汇与表达': 'language', '英语语法': 'language', '听力': 'input', '阅读': 'input'};
  const track = params.get('track') || legacyTrack[category];
  if (categoryOrder.includes(category) && !track && category !== '个人素材') {
    history.replaceState(null, '', archiveHref + '&category=' + encodeURIComponent(category));
    showArchive(category);
    return;
  }
  if (!notebook) { waitForNotebook(); return; }
  if (view === 'materials' || category === '个人素材') {
    showMaterialBank(params.get('kind') === 'mechanism' ? 'mechanism' : 'experience');
  } else if (Object.hasOwn(notebookTracks, track)) showGuideTrack(track);
  else showNotebookHome();
}

function notebookCard(href, item, titleTag = 'h3') {
  return `<a class="notebook-card q-card" href="${href}"><${titleTag}>${escapeHtml(item.title)}</${titleTag}>
    <p>${escapeHtml(item.problem || item.cue)}</p></a>`;
}

function showNotebookHome() {
  main.innerHTML = `<header class="notebook-head page-head"><div><h1>学习笔记</h1>
    <p>按当前的卡点找练法，用另一道题检验自己能不能独立做出判断。</p></div>
    <a class="btn" href="${archiveHref}">查原始笔记</a></header>
    <section aria-labelledby="notebook-methods"><div class="section-title"><h2 id="notebook-methods">遇到什么卡点？</h2></div>
    <div class="cards notebook-tracks">${Object.entries(notebookTracks).map(([key, item]) => notebookCard(trackHref(key), item)).join('')}</div></section>
    <section class="section" aria-labelledby="notebook-materials"><div class="section-title"><h2 id="notebook-materials">找可以用的素材</h2></div>
    <div class="cards notebook-banks">${Object.entries(notebookBanks).map(([key, item]) => notebookCard(bankHref(key), item)).join('')}</div></section>`;
}

function showGuideTrack(track) {
  const item = notebookTracks[track];
  const guides = notebook.guides.filter(guide => guide.track === track);
  main.innerHTML = `<a class="back" href="#notes">返回学习笔记</a><header class="page-head"><h1>${item.title}</h1><p>${item.problem}</p></header>
    <div class="cards">${guides.map(guide => notebookCard(entryHref('guide', guide.id), guide, 'h2')).join('')}</div>`;
}

function showMaterialBank(kind) {
  const item = notebookBanks[kind];
  const materials = notebook.materials.filter(material => material.kind === kind);
  const searchable = materials.map(material => ({material, words: normalize([material.title, material.cue, ...material.facts, material.use].join(' '))}));
  main.innerHTML = `<a class="back" href="#notes">返回学习笔记</a><header class="page-head"><h1>${item.title}</h1><p>${item.problem}</p></header>
    <nav class="notebook-tabs" aria-label="素材库">${Object.entries(notebookBanks).map(([key, bank]) =>
      '<a href="' + bankHref(key) + '"' + (key === kind ? ' aria-current="page"' : '') + '>' + bank.title + '</a>').join('')}</nav>
    <div class="toolbar"><input type="search" id="material-search" placeholder="搜用得上的情境、人物或关键词" aria-label="搜索${item.title}"></div>
    <p class="result-line" id="material-count" role="status"></p><div id="material-results"></div>`;
  const search = main.querySelector('#material-search');
  const count = main.querySelector('#material-count');
  const results = main.querySelector('#material-results');
  function display() {
    const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    const matches = searchable.filter(({words}) => terms.every(term => words.includes(term)));
    count.textContent = matches.length + ' 张素材卡';
    results.innerHTML = matches.length ? '<div class="cards">' + matches.map(({material}) => notebookCard(entryHref('material', material.id), material, 'h2')).join('') + '</div>'
      : '<p class="empty">没有找到符合的素材。</p>';
  }
  search.addEventListener('input', display);
  display();
}

function notebookReferences(type, entry) {
  const practice = (entry.practice || []).map(id => questionById.get(id)).filter(Boolean).map(q =>
    `<li><a href="#practice/${q.id}"><span class="badge">${escapeHtml(q.part)}</span> ${escapeHtml(q.title)}</a></li>`);
  const expressionLinks = (entry.expression || []).map(id => expressionById.get(id)).filter(Boolean).map(lesson =>
    `<li><a href="#expression/${lesson.id}"><span class="badge">表达判断</span> ${escapeHtml(lesson.title)}</a></li>`);
  const sources = entry.sources.filter(id => Object.hasOwn(notebook.sources, id)).map(id => {
    const heading = entry.sections?.[id];
    const params = new URLSearchParams({from: type + '/' + entry.id});
    if (heading) params.set('section', heading);
    return `<li><a href="#note/${encodeURIComponent(id)}?${escapeHtml(params.toString())}">${escapeHtml(notebook.sources[id])}${heading ? ' · 对应小节' : ''}</a></li>`;
  });
  return `<aside class="stack notebook-side">${practice.length || expressionLinks.length
    ? '<section class="surface"><h2>找一道题试用</h2><ul class="notebook-links">' + practice.concat(expressionLinks).join('') + '</ul></section>' : ''}
    ${sources.length ? '<details class="surface"><summary>查看原始笔记</summary><ul class="notebook-links">' + sources.join('') + '</ul></details>' : ''}</aside>`;
}

function showNotebookEntry(type, id) {
  if (!hasNotes) { notebookUnavailable(); return; }
  if (!notebook) { waitForNotebook(); return; }
  const isGuide = type === 'guide';
  const entry = (isGuide ? notebook.guides : notebook.materials).find(item => item.id === id);
  if (!entry) { showMissing(); return; }
  const parent = isGuide ? notebookTracks[entry.track] : notebookBanks[entry.kind];
  const parentHref = isGuide ? trackHref(entry.track) : bankHref(entry.kind);
  const block = (heading, content) => `<section class="surface notebook-block"><h2>${heading}</h2>${content}</section>`;
  const feedback = entry.feedback ? `<details class="notebook-feedback"><summary>对照判断依据</summary>${paragraphs(entry.feedback)}</details>` : '';
  const canListen = entry.audioText && 'speechSynthesis' in window;
  const example = canListen
    ? '<div class="actions space"><button class="btn" type="button" id="listen-example">听一遍</button><button class="btn" type="button" id="stop-example">停止</button></div><details class="notebook-feedback"><summary>看原文与判断依据</summary>' + paragraphs(entry.example) + '</details>'
    : isGuide ? paragraphs(entry.example) : '';
  const isExperience = entry.kind === 'experience';
  const body = isGuide ? [
    block('先看什么', paragraphs(entry.principle)),
    block('带着一个例子走一遍', example),
    block('自己做一遍', '<ol>' + entry.steps.map(step => '<li>' + escapeHtml(step) + '</li>').join('') + '</ol>'),
    block('换个情境再判断', paragraphs(entry.check) + feedback)
  ] : [
    block(isExperience ? '原笔记里可用的细节' : '关系怎样成立', list(entry.facts, 'notebook-facts')),
    block(isExperience ? '什么题适合这段经历' : '哪些条件会改变结论', paragraphs(entry.use)),
    block('试一次迁移', paragraphs(entry.test) + feedback)
  ];
  main.innerHTML = `<a class="back" href="${parentHref}">返回${parent.title}</a>
    <header class="page-head notebook-entry-head"><h1>${escapeHtml(entry.title)}</h1><p>${escapeHtml(entry.cue)}</p></header>
    <div class="sheet-shell"><div class="stack">${body.join('')}</div>${notebookReferences(type, entry)}</div>`;
  if (canListen) {
    const stop = () => window.speechSynthesis.cancel();
    main.querySelector('#listen-example').addEventListener('click', () => {
      stop();
      const utterance = new SpeechSynthesisUtterance(entry.audioText);
      utterance.lang = 'en-GB';
      window.speechSynthesis.speak(utterance);
    });
    main.querySelector('#stop-example').addEventListener('click', stop);
    disposePage = stop;
  }
}

function fillStudyLinks(holder, question) {
  const track = question.kind;
  const isStory = track === 'speaking' && question.part === 'Part 2';
  const bank = isStory ? 'experience' : 'mechanism';
  const showBank = isStory || question.part === 'Part 3' || question.part === 'Task 2';
  function display(data) {
    if (!holder.isConnected) return;
    const links = [];
    if (data) {
      for (const [type, entries] of [['guide', data.guides], ['material', data.materials]]) {
        for (const item of entries.filter(entry => entry.practice?.includes(question.id)).slice(0, 2)) {
          links.push(`<li><a href="${entryHref(type, item.id)}">${escapeHtml(item.title)}</a></li>`);
        }
      }
    }
    holder.innerHTML = `<h2>答这题时可以用</h2>${links.length ? '<ul class="notebook-links">' + links.join('') + '</ul>' : ''}
      <div class="actions space"><a class="btn" href="${trackHref(track)}">${notebookTracks[track].title}</a>
      ${showBank ? '<a class="btn" href="' + bankHref(bank) + '">' + notebookBanks[bank].title + '</a>' : ''}</div>`;
  }
  display(notebook);
  if (!notebook && !notebookError) loadNotebook().then(data => { if (data) display(data); });
}
