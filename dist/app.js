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
const months = [7, 8, 9, 10, 11, 12];
const hasNotes = window.IELTSEdition.privateNotes;
const settings = Object.fromEntries(['speaking', 'writing', 'notes'].map(page => [
  page, {query: '', part: '', month: '', topic: '', page: 1}
]));
const labels = {speaking: '口语', writing: '写作', notes: '学习笔记'};
const categoryOrder = ['个人素材', '口语', '写作', '词汇与表达', '英语语法', '听力', '阅读', '练习与复盘', '方法与计划'];
const storageKey = 'ielts-source-practice-v1';
let state = {saved: [], done: [], drafts: {}};
let storageWorks = true;
try {
  const previous = JSON.parse(localStorage.getItem(storageKey) || '{}');
  state = {
    saved: Array.isArray(previous.saved) ? previous.saved : [],
    done: Array.isArray(previous.done) ? previous.done : [],
    drafts: previous.drafts && typeof previous.drafts === 'object' ? previous.drafts : {}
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
      if (activePath === 'notes' || activePath.startsWith('note/') || activePath === 'home') render(false);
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
    <span class="badge ${cls}">${label}</span><h2>${title}</h2><p>${detail}</p><strong>${count}</strong>
  </a>`;
  const noteCount = library ? library.notes.length : (hasNotes ? '…' : '—');
  main.innerHTML = `<section class="hero">
    <div><span class="eyebrow">2026 年 7 月 1 日至 12 月 3 日</span><h1>雅思练习室</h1>
    <p>从近期口语和写作回忆题开始。先计时作答，再对照英文范例，把能复用的表达放回自己的练习里。</p>
    <div class="actions"><a class="btn primary" href="#speaking">练口语</a><a class="btn secondary" href="#writing">练写作</a></div></div>
    <div class="hero-graphic" aria-hidden="true"><span>Aa</span><i></i></div>
  </section>
  <section class="section" aria-labelledby="modules"><div class="section-title"><h2 id="modules">学习入口</h2></div><div class="module-grid">
    ${module('speaking','SPEAKING','口语题库','Part 1 简答 · Part 2 话题卡 · Part 3 讨论',questions.filter(q => q.kind === 'speaking').length)}
    ${module('writing','WRITING','写作题库','A 类图表 · G 类书信 · Task 2 议论文',questions.filter(q => q.kind === 'writing').length,'warm')}
    ${module('notes','NOTEBOOK','英语学习笔记','个人素材、表达框架与各科笔记',noteCount)}
  </div></section>
  <section class="section" aria-labelledby="latest"><div class="section-title"><h2 id="latest">近期练习题</h2><a class="small" href="#sources">题源与日期说明</a></div>
    <div class="cards">${questions.slice(0, 6).map(questionCard).join('')}</div>
  </section>`;
  if (hasNotes && !library && !noteError) loadNotes();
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
function studyLinks(speaking) {
  if (!hasNotes) return '';
  const entries = speaking ? [['个人素材','个人故事与表达'],['口语','口语笔记']] : [['个人素材','个人例子'],['写作','写作方法与素材']];
  return `<section class="surface"><h2>翻看自己的素材</h2><ul class="study-links">${entries.map(([category, name]) =>
    '<li><a class="btn" href="#notes?category=' + encodeURIComponent(category) + '">' + name + '</a></li>').join('')}</ul></section>`;
}
function showQuestion(q) {
  const speaking = q.kind === 'speaking';
  const part2 = q.part === 'Part 2';
  const timerModes = speaking
    ? (part2 ? [['准备', 60], ['作答', 120]] : [['单题练习', q.part === 'Part 1' ? 35 : 60]])
    : [['写作', q.part === 'Task 1' ? 1200 : 2400]];
  const chart = q.chart ? tableMarkup(q.chart.headers.map(escapeHtml), q.chart.rows.map(row => row.map(escapeHtml)), '根据回忆主题重编的练习材料') : '';
  const related = questions.filter(other => other.id !== q.id && other.kind === q.kind && other.topic === q.topic).slice(0, 3);
  main.innerHTML = `<a class="back" href="#${q.kind}">返回${labels[q.kind]}题库</a><div class="sheet-shell">
    <div class="stack"><article class="surface question">
      <div class="meta"><span class="badge">${q.part}</span><span>${q.module || q.topic}</span><span>${recallTime(q)}</span><span>${q.evidence}</span></div>
      <h1>${q.title}</h1><p class="prompt" lang="en">${escapeHtml(q.prompt)}</p><div lang="en">${list(q.cues, 'cues')}${chart}</div>
      <div class="source">出处 · ${[q.source, ...(q.extraSources || [])].map(sourceLink).join(' · ')}
        ${q.otherDates?.length ? '<br>其他公开记录 · ' + q.otherDates.map(dateText).join('、') : ''}</div>
    </article>
    <section class="surface"><label for="draft" class="label">${speaking ? '我的口语提纲' : '我的写作草稿'}</label>
      <textarea id="draft" lang="en" placeholder="${speaking ? '记关键词、故事细节或复盘笔记…' : '在这里写英文答案…'}"></textarea>
      <p class="small muted" id="draftStatus" aria-live="polite"></p>
    </section>
    <details class="surface"><summary>看作答思路</summary>${list(q.plan, 'plan')}</details>
    <details class="surface" id="sample"><summary>看原创英文范例${q.minimum ? ' · ' + countWords(q.answer) + ' 词' : ''}</summary>
      <div class="answer" lang="en">${paragraphs(q.answer)}</div>
      ${speaking && 'speechSynthesis' in window ? '<div class="actions space"><button class="btn" id="read" type="button">朗读范例</button><button class="btn" id="silence" type="button">停止朗读</button></div>' : ''}
    </details></div>
    <aside class="stack"><section class="surface" aria-label="训练计时">
      <h2>练习计时</h2><p class="small muted space" id="timerLabel"></p><output id="clock" class="timer" aria-live="off"></output>
      <div class="actions"><button class="btn primary" id="start" type="button">开始</button><button class="btn" id="reset" type="button">重置</button></div>
      ${part2 ? '<button class="btn space" id="skipPrep" type="button">直接开始作答</button>' : ''}
      <p class="small muted space" id="timerMessage" role="status"></p></section>
    <section class="surface"><h2>练习记录</h2><div class="actions space">
      <button class="btn" id="save" type="button"></button><button class="btn primary" id="done" type="button"></button>
    </div><p class="small muted space" id="recordStatus" role="status"></p></section>${studyLinks(speaking)}
    ${related.length ? '<section class="surface"><h2>同主题题目</h2><ul class="plan">' + related.map(other =>
      '<li><a href="#practice/' + other.id + '">' + other.title + '</a></li>').join('') + '</ul></section>' : ''}
    </aside></div>`;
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
  return `<a class="q-card" href="#note/${note.id}"><div class="meta"><span class="badge">${note.category}</span><span>${escapeHtml(note.group)}</span></div>
  <h3>${escapeHtml(note.title)}</h3><p class="note-path small">${escapeHtml(note.path)}</p></a>`;
}
function noteRoutes() {
  const groups = library.routes || [];
  if (!groups.length) return '';
  return '<div class="module-grid note-routes">' + groups.map(([label, detail, titles, category]) => {
    const picks = titles.map(title => library.byName.get(normalize(title))?.find(note => note.name === title)).filter(Boolean);
    const links = picks.map(note => '<li><a href="#note/' + note.id + '">' + escapeHtml(note.name) + '</a></li>');
    links.push('<li><a href="#notes?category=' + encodeURIComponent(category) + '">查看' + escapeHtml(category) + '</a></li>');
    return '<section class="surface"><h2>' + escapeHtml(label) + '</h2><p class="muted small space">' + escapeHtml(detail)
      + '</p><ul class="plan small">' + links.join('') + '</ul></section>';
  }).join('') + '</div>';
}
function showNotes(category) {
  const filters = settings.notes;
  if (category && categoryOrder.includes(category) && filters.part !== category) {
    filters.part = category;
    filters.query = '';
    filters.page = 1;
  }
  const header = `<header class="page-head"><span class="eyebrow">NOTEBOOK</span><h1>英语学习笔记</h1><p>在口语、写作、词汇和自己积累的故事之间查找练习素材。</p></header>`;
  if (!hasNotes) {
    main.innerHTML = header + '<p class="empty">个人笔记收录在所有者私密版。此版本可使用完整的公开回忆题与原创范例。</p>';
    return;
  }
  if (!library) {
    main.innerHTML = header + (noteError
      ? '<div class="empty">笔记加载失败。 <button class="btn" id="retry">重试</button></div>'
      : '<p class="empty" role="status">正在加载笔记…</p>');
    main.querySelector('#retry')?.addEventListener('click', () => { loadNotes(); render(false); });
    if (!noteError) loadNotes();
    return;
  }
  main.innerHTML = header + noteRoutes() + `<div class="toolbar"><input type="search" id="query" placeholder="搜索笔记标题、目录或正文" aria-label="搜索笔记全文"></div>
  <div class="filters" aria-label="笔记分类">${chip('', '全部')}${categoryOrder.filter(c => library.counts[c]).map(c => chip(c, c + ' · ' + library.counts[c])).join('')}</div>
  <div class="result-line"><span id="count" role="status"></span></div><div id="results"></div>`;
  const results = main.querySelector('#results');
  const query = main.querySelector('#query');
  const pageSize = 24;
  const sorted = [...library.notes].sort((a, b) => Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title, 'zh'));
  function update() {
    const terms = normalize(filters.query.trim()).split(/\s+/).filter(Boolean);
    const matching = sorted.filter(note => {
      if (filters.part && note.category !== filters.part) return false;
      if (!terms.length) return true;
      const haystack = normalize([note.title, note.path, note.body].join(' '));
      return terms.every(term => haystack.includes(term));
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
    if (location.hash.includes('?')) history.replaceState(null, '', '#notes');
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
function showNote(id) {
  if (!library) { showNotes(); return; }
  const note = library.byId.get(id);
  if (!note) { showMissing(); return; }
  main.innerHTML = `<a class="back" href="#notes">返回学习笔记</a><header class="page-head"><span class="eyebrow">${note.category}</span>
  <h1>${escapeHtml(note.title)}</h1><p class="note-path">${escapeHtml(note.path)}${note.excerpt ? ' · 英语学习相关章节' : ''}</p></header>
  <article class="surface note-body">${markdown(note)}</article>`;
}
function showProgress() {
  const groups = [
    ['已完成', state.done.filter(id => questionById.has(id))],
    ['收藏题目', state.saved.filter(id => questionById.has(id))],
    ['有草稿的题目', Object.keys(state.drafts).filter(id => questionById.has(id))]
  ];
  main.innerHTML = `<header class="page-head"><span class="eyebrow">MY PRACTICE</span><h1>我的练习</h1><p>草稿、收藏和完成记录保存在当前浏览器。</p></header>` + groups.map(([name, ids]) =>
    `<section class="section"><div class="section-title"><h2>${name}</h2><span class="muted">${ids.length} 道</span></div>
    ${ids.length ? '<div class="cards">' + [...ids].reverse().map(id => questionCard(questionById.get(id))).join('') + '</div>'
      : '<p class="empty">暂无记录。</p>'}</section>`).join('');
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
    <li>英文范例为本网站原创示范。写作训练按 Task 1 约 20 分钟、至少 150 词，Task 2 约 40 分钟、至少 250 词设置。 ${sourceLink(official)} · ${sourceLink(gt)}</li>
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
  else if (page === 'speaking' || page === 'writing') showBank(page);
  else if (page === 'notes') showNotes(new URLSearchParams(query).get('category'));
  else if (page === 'progress') showProgress();
  else if (page === 'sources') showSources();
  else if (page === 'note') { section = 'notes'; showNote(id); }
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
