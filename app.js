/*
 * SyncFlow study — app logic
 * Flow: consent -> eligibility screening -> instructions -> scenario + chat -> handoff -> Google Form (per cell)
 *
 * Cell numbering (aligned with Live Google Doc & Chapter 3 Table 3.2):
 *   1 = AI-Only  x Low complexity
 *   2 = AI-First x Low complexity
 *   3 = AI-Only  x High complexity
 *   4 = AI-First x High complexity
 *
 * Researcher preview: add ?cell=1..4 (optionally &lang=en|id &screen=consent|screening|instructions|scenario|handoff).
 * Preview mode never touches the stored random assignment.
 */
(function () {
  'use strict';

  var CFG = window.SYNCFLOW_CONFIG || {};
  var ALL_CONTENT = window.SYNCFLOW_CONTENT || {};
  var params = new URLSearchParams(window.location.search);
  var requestedLang = params.get('lang');
  var lang = (requestedLang && ALL_CONTENT[requestedLang]) ? requestedLang : (ALL_CONTENT[CFG.lang] ? CFG.lang : 'en');
  var C = ALL_CONTENT[lang] || ALL_CONTENT.en || ALL_CONTENT.id;
  document.documentElement.lang = lang;
  if (C.pageTitle) document.title = C.pageTitle;

  var T = CFG.timing || { typingPlanMs: 1600, typingClosingMs: 1200, endCardDelayMs: 900 };
  var app = document.getElementById('app');

  var CELLS = {
    1: { support: 'aiOnly', complexity: 'low', label: C.common.cells[1] },
    2: { support: 'aiFirst', complexity: 'low', label: C.common.cells[2] },
    3: { support: 'aiOnly', complexity: 'high', label: C.common.cells[3] },
    4: { support: 'aiFirst', complexity: 'high', label: C.common.cells[4] }
  };

  /* ---------- Assignment (deferred until after eligibility screening in live mode) ---------- */
  var previewCell = parseInt(params.get('cell'), 10);
  var isPreview = Object.prototype.hasOwnProperty.call(CELLS, previewCell);
  var KEY = CFG.storageKey || 'syncflow_study_v2';

  function rand() {
    if (window.crypto && window.crypto.getRandomValues) {
      var a = new Uint32Array(1);
      window.crypto.getRandomValues(a);
      return a[0] / 4294967296;
    }
    return Math.random();
  }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(obj) { try { localStorage.setItem(KEY, JSON.stringify(obj)); } catch (e) { /* private mode */ } }
  function makeId() {
    var chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', s = 'SF-';
    for (var i = 0; i < 6; i++) s += chars[Math.floor(rand() * chars.length)];
    return s;
  }

  var state = {
    cell: isPreview ? previewCell : null,
    support: isPreview ? CELLS[previewCell].support : null,
    complexity: isPreview ? CELLS[previewCell].complexity : null,
    responseId: isPreview ? makeId() : null,
    screeningAnswers: {},
    studyStartMs: Date.now(),
    scenarioStartMs: null,
    scenarioSec: 0,
    totalSimSec: 0,
    chatPhase: 'before_send',   // before_send | typing | replied | ended
    chatBuilt: false,
    exitPath: 'completed',      // completed | escalated
    escalationStage: '',
    escalationTaps: 0,
    earlyEscalationTaps: 0,
    timers: []
  };

  function ensureAssigned() {
    if (state.cell && CELLS[state.cell]) return;
    if (isPreview) {
      state.cell = previewCell;
      state.support = CELLS[previewCell].support;
      state.complexity = CELLS[previewCell].complexity;
      if (!state.responseId) state.responseId = makeId();
      return;
    }
    var stored = load();
    var assignedCell = CELLS[stored.cell] ? stored.cell : (1 + Math.floor(rand() * 4));
    var assignedId = stored.responseId || makeId();
    save({ cell: assignedCell, responseId: assignedId, assignedAt: stored.assignedAt || new Date().toISOString() });
    state.cell = assignedCell;
    state.support = CELLS[assignedCell].support;
    state.complexity = CELLS[assignedCell].complexity;
    state.responseId = assignedId;
  }

  function finalizeTiming() {
    var now = Date.now();
    state.scenarioSec = state.scenarioStartMs ? Math.max(0, Math.round((now - state.scenarioStartMs) / 1000)) : 0;
    state.totalSimSec = state.studyStartMs ? Math.max(0, Math.round((now - state.studyStartMs) / 1000)) : state.scenarioSec;
  }

  /* ---------- Icons (stroke, 24px grid) ---------- */
  var P = {
    check: '<polyline points="20 6 9 17 4 12"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    xCircle: '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
    send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    grid: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    settings: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    sync: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
    alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    laptop: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    tablet: '<rect x="3" y="2" width="18" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    headset: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
    bot: '<rect x="3" y="8" width="18" height="12" rx="3"/><path d="M12 8V4"/><circle cx="12" cy="3" r="1"/><line x1="9" y1="13" x2="9" y2="15"/><line x1="15" y1="13" x2="15" y2="15"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
    checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    clipboard: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
    chevDown: '<polyline points="6 9 12 15 18 9"/>',
    chevRight: '<polyline points="9 18 15 12 9 6"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    pointer: '<path d="M9 11V5a2 2 0 0 1 4 0v5"/><path d="M13 10V8.5a2 2 0 0 1 4 0V11"/><path d="M17 10.5a2 2 0 0 1 4 0V15a7 7 0 0 1-7 7h-1.5a7 7 0 0 1-5.6-2.8L4.2 16a2 2 0 0 1 3.2-2.4L9 15.5"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || 'ic') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || '') + '</svg>';
  }

  /* ---------- Helpers ---------- */
  function mount(html) {
    clearTimers();
    document.body.classList.remove('chat-open', 'modal-open');
    app.innerHTML = html;
    window.scrollTo(0, 0);
  }
  function $(id) { return document.getElementById(id); }
  function later(fn, ms) { var t = setTimeout(fn, ms); state.timers.push(t); return t; }
  function clearTimers() { state.timers.forEach(clearTimeout); state.timers = []; }

  function progress(step, compact) {
    var total = 5, bars = '';
    for (var i = 1; i <= total; i++) bars += '<span class="' + (i <= step ? 'on' : '') + '"></span>';
    return '<div class="progress' + (compact ? ' compact' : '') + '" role="progressbar" aria-valuemin="1" aria-valuemax="' + total + '" aria-valuenow="' + step + '">' +
      '<div class="progress-meta"><span>' + C.common.studyTag + '</span><span>' + C.common.stepLabel(step, total) + '</span></div>' +
      '<div class="progress-bar">' + bars + '</div></div>';
  }

  /* ---------- Screen 1: Consent ---------- */
  function renderConsent() {
    var t = C.consent;
    mount(
      '<main class="page"><section class="research">' + progress(1) +
        '<div class="eyebrow">' + t.eyebrow + '</div>' +
        '<h1>' + t.title + '</h1>' +
        '<p class="lead">' + t.intro + '</p>' +
        '<dl class="facts">' + t.facts.map(function (f) {
          return '<div><dt>' + f.label + '</dt><dd>' + f.value + '</dd></div>';
        }).join('') + '</dl>' +
        '<ul class="checklist">' + t.points.map(function (p) {
          return '<li><span class="tick">' + icon('check') + '</span><span>' + p + '</span></li>';
        }).join('') + '</ul>' +
        '<p class="small">' + t.contact + '</p>' +
        '<label class="consent-box" id="consentBox"><input type="checkbox" id="agree"><span>' + t.agreeLabel + '</span></label>' +
        '<div class="actions">' +
          '<button class="btn ghost" id="decline" type="button">' + t.decline + '</button>' +
          '<button class="btn primary" id="accept" type="button" disabled>' + t.accept + icon('arrow', 'ic-sm') + '</button>' +
        '</div>' +
      '</section></main>'
    );
    var agree = $('agree'), accept = $('accept'), box = $('consentBox');
    agree.addEventListener('change', function () {
      accept.disabled = !agree.checked;
      box.classList.toggle('checked', agree.checked);
    });
    accept.addEventListener('click', function () {
      state.studyStartMs = Date.now();
      renderScreening();
    });
    $('decline').addEventListener('click', renderDeclined);
  }

  function renderDeclined() {
    var t = C.declined;
    mount(
      '<main class="page"><section class="research">' +
        '<div class="done-badge" style="background:var(--surface-3);color:var(--muted)">' + icon('info') + '</div>' +
        '<h1>' + t.title + '</h1><p class="lead">' + t.text + '</p>' +
        '<button class="btn ghost" id="back" type="button">' + t.back + '</button>' +
      '</section></main>'
    );
    $('back').addEventListener('click', renderConsent);
  }

  /* ---------- Screen 2: Eligibility Screening (before random assignment) ---------- */
  function renderScreening() {
    var s = C.screening;
    var items = s.questions.map(function (q, idx) {
      var val = state.screeningAnswers[q.id];
      return '<div class="screen-q' + (val ? ' answered' : '') + '" data-qid="' + q.id + '">' +
        '<div class="q-label">' + (idx + 1) + '. ' + q.label + '</div>' +
        '<div class="q-help">' + q.help + '</div>' +
        '<div class="yn-group" role="radiogroup" aria-label="' + q.label + '">' +
          '<label class="yn-opt' + (val === 'yes' ? ' sel' : '') + '"><input type="radio" name="q_' + q.id + '" value="yes"' + (val === 'yes' ? ' checked' : '') + '>' + s.yes + '</label>' +
          '<label class="yn-opt' + (val === 'no' ? ' sel-no' : '') + '"><input type="radio" name="q_' + q.id + '" value="no"' + (val === 'no' ? ' checked' : '') + '>' + s.no + '</label>' +
        '</div>' +
      '</div>';
    }).join('');

    mount(
      '<main class="page"><section class="research">' + progress(2) +
        '<div class="eyebrow">' + s.eyebrow + '</div>' +
        '<h1>' + s.title + '</h1>' +
        '<p class="lead">' + s.intro + '</p>' +
        '<div class="screen-list">' + items + '</div>' +
        '<div class="actions">' +
          '<button class="btn ghost" id="scrBack" type="button">' + s.back + '</button>' +
          '<button class="btn primary" id="scrNext" type="button" disabled>' + s.continueBtn + icon('arrow', 'ic-sm') + '</button>' +
        '</div>' +
      '</section></main>'
    );

    var nextBtn = $('scrNext');
    function syncBtn() {
      var allAnswered = s.questions.every(function (q) {
        return state.screeningAnswers[q.id] === 'yes' || state.screeningAnswers[q.id] === 'no';
      });
      nextBtn.disabled = !allAnswered;
    }
    syncBtn();

    Array.prototype.forEach.call(document.querySelectorAll('.screen-q input[type="radio"]'), function (inp) {
      inp.addEventListener('change', function () {
        var card = inp.closest('.screen-q');
        var qid = card.getAttribute('data-qid');
        state.screeningAnswers[qid] = inp.value;
        card.classList.add('answered');
        Array.prototype.forEach.call(card.querySelectorAll('.yn-opt'), function (lbl) {
          lbl.classList.remove('sel', 'sel-no');
        });
        inp.closest('.yn-opt').classList.add(inp.value === 'yes' ? 'sel' : 'sel-no');
        syncBtn();
      });
    });

    $('scrBack').addEventListener('click', renderConsent);
    nextBtn.addEventListener('click', function () {
      var eligible = s.questions.every(function (q) { return state.screeningAnswers[q.id] === 'yes'; });
      if (!eligible) {
        renderIneligible();
        return;
      }
      ensureAssigned();
      renderInstructions();
    });
  }

  function renderIneligible() {
    var t = C.ineligible;
    mount(
      '<main class="page"><section class="research">' +
        '<div class="done-badge" style="background:var(--surface-3);color:var(--muted)">' + icon('info') + '</div>' +
        '<h1>' + t.title + '</h1><p class="lead">' + t.text + '</p>' +
        '<button class="btn ghost" id="ineligBack" type="button">' + t.back + '</button>' +
      '</section></main>'
    );
    $('ineligBack').addEventListener('click', renderScreening);
  }

  /* ---------- Screen 3: Instructions ---------- */
  function renderInstructions() {
    ensureAssigned();
    var t = C.instructions;
    mount(
      '<main class="page"><section class="research">' + progress(3) +
        '<div class="eyebrow">' + t.eyebrow + '</div>' +
        '<h1>' + t.title + '</h1>' +
        '<div class="info-card"><div class="ico">' + icon('folder') + '</div><div><h3>' + t.aboutTitle + '</h3><p>' + t.about + '</p></div></div>' +
        '<div class="info-card"><div class="ico">' + icon('bot') + '</div><div><h3>' + t.aiTitle + '</h3><p>' + t.ai + '</p></div></div>' +
        '<h2 style="margin-top:24px">' + t.stepsTitle + '</h2>' +
        '<ol class="steps">' + t.steps.map(function (s) {
          return '<li><div><h3>' + s.title + '</h3><p>' + s.text + '</p></div></li>';
        }).join('') + '</ol>' +
        '<p class="fine">' + icon('info', 'ic-sm') + t.note + '</p>' +
        '<button class="btn primary block lg" id="start" type="button">' + t.start + icon('arrow', 'ic-sm') + '</button>' +
      '</section></main>'
    );
    $('start').addEventListener('click', renderScenario);
  }

  /* ---------- Screen 4: Scenario + app mockup ---------- */
  function statusChip(kind) {
    var ic = kind === 'ok' ? 'check' : (kind === 'conflict' ? 'sync' : 'alert');
    return '<span class="status s-' + kind + '">' + icon(ic) + C.mockup.status[kind] + '</span>';
  }

  var KIND_ICON = { doc: 'file', design: 'pen', sheet: 'grid', image: 'image' };
  var PEOPLE = { Anda: ['AN', 'a1'], You: ['ME', 'a1'], Rani: ['RA', 'a2'], Dimas: ['DI', 'a3'] };

  function mockup() {
    var m = C.mockup, high = state.complexity === 'high';

    var nav = m.nav.map(function (label, i) {
      var ic = ['home', 'folder', 'file', 'users', 'settings'][i];
      return '<div class="nav-item' + (i === 1 ? ' active' : '') + '">' + icon(ic) + label + '</div>';
    }).join('');

    var panel;
    if (high) {
      panel =
        '<div class="panel alert-panel">' +
          '<div class="panel-head"><div class="ph-ico">' + icon('alert') + '</div><div><strong>' + m.high.title + '</strong><span>' + m.high.sub + '</span></div></div>' +
          '<div class="devices">' + m.high.devices.map(function (d) {
            return '<div class="device"><div class="d-top"><div class="d-ico">' + icon(d.icon) + '</div><strong>' + d.name + '</strong></div>' +
              '<div class="d-meta">' + d.meta + '</div>' + statusChip(d.status) + '</div>';
          }).join('') + '</div>' +
          '<div class="tried"><span class="tried-label">' + m.high.triedLabel + '</span><div class="tried-list">' +
            C.scenario.high.list.map(function (s) {
              return '<span class="tried-chip">' + icon('xCircle') + s + ' · <em>' + m.high.failed + '</em></span>';
            }).join('') +
          '</div></div>' +
        '</div>';
    } else {
      panel =
        '<div class="panel">' +
          '<div class="panel-head"><div class="ph-ico">' + icon('link') + '</div><div><strong>' + m.low.title + '</strong><span>' + m.low.sub + '</span></div></div>' +
          m.low.rows.map(function (r) {
            var ctl = r.control === 'toggle' ? '<span class="toggle" aria-hidden="true"></span>' : '<span class="pill">' + r.pill + '</span>';
            return '<div class="share-row"><div><span class="row-title">' + r.title + '</span><span class="row-sub">' + r.sub + '</span></div>' + ctl + '</div>';
          }).join('') +
        '</div>';
    }

    var rows = m.files.map(function (f) {
      var st = high ? f.high : 'ok';
      var p = PEOPLE[f.by];
      return '<div class="file-row">' +
        '<div class="file-name"><span class="ftile k-' + f.kind + '">' + icon(KIND_ICON[f.kind]) + '</span><span>' + f.name + '</span></div>' +
        '<div class="c-by by"><span class="av ' + p[1] + '">' + p[0] + '</span>' + f.by + '</div>' +
        '<div class="c-time">' + f.time + '</div>' +
        '<div class="c-status">' + statusChip(st) + '</div>' +
      '</div>';
    }).join('');

    var avHtml = (m.avatars || [['ME', 'a1'], ['RA', 'a2'], ['DI', 'a3'], ['MA', 'a4']]).map(function (a) {
      return '<span class="av ' + a[1] + '">' + a[0] + '</span>';
    }).join('');

    return '' +
      '<section class="window" aria-label="' + (m.ariaLabel || 'SyncFlow') + '">' +
        '<div class="win-bar"><div class="dots"><i></i><i></i><i></i></div><div class="win-url">' + icon('lock') + m.url + '</div><div class="win-spacer"></div></div>' +
        '<div class="sf">' +
          '<nav class="sf-side">' +
            '<div class="sf-brand"><span class="logo">' + icon('sync') + '</span>' + C.common.brand + '</div>' +
            '<div class="workspace"><span class="ws-badge">' + (m.wsBadge || 'CT') + '</span>' + m.workspace + icon('chevDown', 'chev') + '</div>' +
            nav +
            '<div class="side-foot"><button class="nav-item" type="button" data-open-help>' + icon('chat') + m.help + '</button></div>' +
          '</nav>' +
          '<div class="sf-main">' +
            '<div class="sf-topbar">' +
              '<div class="m-brand"><span class="logo">' + icon('sync') + '</span>' + C.common.brand + '</div>' +
              '<div class="crumbs">' + m.crumbsParent + icon('chevRight') + '<b>' + m.folder + '</b></div>' +
              '<div class="search">' + icon('search') + m.search + '</div>' +
              '<div class="avatars">' + avHtml + '</div>' +
              '<span class="btn-sm">' + icon('link') + m.share + '</span>' +
            '</div>' +
            '<div class="sf-content">' +
              '<div class="title-row"><div class="folder-ico">' + icon('folder') + '</div><div><h3>' + m.folder + '</h3><p>' + m.folderMeta + '</p></div></div>' +
              panel +
              '<div class="file-table">' +
                '<div class="file-head"><div>' + m.cols[0] + '</div><div class="c-by">' + m.cols[1] + '</div><div class="c-time">' + m.cols[2] + '</div><div>' + m.cols[3] + '</div></div>' +
                rows +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<button class="sf-fab" type="button" data-open-help><span class="pulse"></span>' + m.help + '</button>' +
      '</section>';
  }

  function renderScenario() {
    ensureAssigned();
    var s = C.scenario[state.complexity], sc = C.scenarioCommon;
    var mark = s.listType === 'failed' ? icon('x') : '';
    state.chatBuilt = false;
    state.chatPhase = 'before_send';
    state.scenarioStartMs = Date.now();

    mount(
      '<div class="scenario-shell">' +
        '<header class="scenario-top">' + progress(4, true) + '</header>' +
        '<div class="scenario-grid">' +
          '<aside class="situation">' +
            '<div class="eyebrow">' + sc.eyebrow + '</div>' +
            '<h2>' + s.title + '</h2>' +
            '<p>' + s.narrative + '</p>' +
            '<div class="sit-list-label">' + s.listLabel + '</div>' +
            '<ul class="sit-list ' + s.listType + '">' + s.list.map(function (item) {
              return '<li><span class="mark">' + mark + '</span>' + item + '</li>';
            }).join('') + '</ul>' +
            '<div class="hint">' + icon('info', 'ic-sm') + '<span>' + sc.hint + '</span></div>' +
            '<button class="btn primary block desktop-cta" type="button" data-open-help>' + icon('chat', 'ic-sm') + sc.openHelp + '</button>' +
          '</aside>' +
          mockup() +
        '</div>' +
        '<div class="mobile-cta"><button class="btn primary block lg" type="button" data-open-help>' + icon('chat', 'ic-sm') + sc.openHelp + '</button></div>' +
      '</div>' +
      '<div id="chatRoot"></div><div id="modalRoot"></div>'
    );

    Array.prototype.forEach.call(document.querySelectorAll('[data-open-help]'), function (b) {
      b.addEventListener('click', openChat);
    });
  }

  /* ---------- Chat ---------- */
  function supportBanner() {
    var s = C.support[state.support];
    var right = state.support === 'aiFirst'
      ? '<button class="escalate-btn" id="escalateBtn" type="button">' + icon('headset') + s.button + '</button>'
      : '<span class="mode-tag">' + icon('bot') + s.tag + '</span>';
    var ic = state.support === 'aiFirst' ? 'users' : 'bot';
    return '<div class="support-mode" data-support="' + state.support + '">' +
      '<div class="mode-ico">' + icon(ic) + '</div>' +
      '<div class="mode-text"><strong>' + s.title + '</strong><span>' + s.text + '</span></div>' +
      right + '</div>';
  }

  function buildChat() {
    var c = C.chat;
    $('chatRoot').innerHTML =
      '<div class="chat-backdrop" id="chatBackdrop"></div>' +
      '<section class="chat" id="chat" role="dialog" aria-modal="true" aria-label="' + (c.ariaLabel || 'SyncFlow Support') + '">' +
        '<header class="chat-head">' +
          '<div class="bot-av">' + icon('bot') + '</div>' +
          '<div class="chat-title"><strong>' + c.name + '</strong><span><i class="dot-online"></i>' + c.sub + '</span></div>' +
          '<button class="icon-btn" id="closeChat" type="button" aria-label="' + c.close + '">' + icon('x') + '</button>' +
        '</header>' +
        supportBanner() +
        '<div class="gate-note" id="escGateNote" role="status" hidden>' + icon('info', 'ic-sm') + '<span id="escGateText"></span></div>' +
        '<div class="chat-body" id="chatBody">' +
          '<div class="day-sep">' + c.today + '</div>' +
          botMsg(c.greeting) +
        '</div>' +
        '<footer class="chat-foot" id="chatFoot">' +
          '<div class="tap-label">' + icon('pointer') + c.tapLabel + '</div>' +
          '<button class="prompt-chip" id="sendIssue" type="button"><span>' + c.issue[state.complexity] + '</span><span class="send-dot">' + icon('send') + '</span></button>' +
          '<div class="composer" aria-hidden="true"><input type="text" disabled placeholder="' + c.composer + '"><button type="button" disabled tabindex="-1">' + icon('send') + '</button></div>' +
        '</footer>' +
      '</section>';

    $('closeChat').addEventListener('click', closeChat);
    $('chatBackdrop').addEventListener('click', closeChat);
    $('sendIssue').addEventListener('click', sendIssue);
    if (state.support === 'aiFirst') $('escalateBtn').addEventListener('click', openEscalation);
    state.chatBuilt = true;
  }

  function hideGateNote() {
    var n = $('escGateNote');
    if (n) n.hidden = true;
  }

  function botMsg(html) {
    return '<div class="msg bot"><div class="m-av">' + icon('bot') + '</div><div class="bubble">' + html + '</div></div>';
  }
  function userMsg(html) {
    return '<div class="msg user"><div class="bubble">' + html + '</div></div>';
  }
  function append(html) {
    var body = $('chatBody');
    if (!body) return null;
    body.insertAdjacentHTML('beforeend', html);
    body.scrollTop = body.scrollHeight;
    return body.lastElementChild;
  }
  function showTyping() {
    return append('<div class="msg bot typing" id="typing"><div class="m-av">' + icon('bot') + '</div><div class="bubble"><span></span><span></span><span></span></div></div>');
  }
  function hideTyping() { var t = $('typing'); if (t) t.parentNode.removeChild(t); }

  function openChat() {
    if (!state.chatBuilt) buildChat();
    document.body.classList.add('chat-open');
    var target = $('sendIssue') || $('toHandoff') || $('closeChat');
    if (target) setTimeout(function () { target.focus({ preventScroll: true }); }, 280);
  }
  function closeChat() { document.body.classList.remove('chat-open'); }

  function sendIssue() {
    var c = C.chat;
    state.chatPhase = 'typing';
    hideGateNote();
    var foot = $('chatFoot');
    foot.innerHTML = '<div class="composer" aria-hidden="true"><input type="text" disabled placeholder="' + c.composer + '"><button type="button" disabled tabindex="-1">' + icon('send') + '</button></div>';

    append(userMsg(c.issue[state.complexity]));
    later(showTyping, 350);

    later(function () {
      hideTyping();
      var plan = '<div>' + c.planIntro + '</div><ol>' + c.plan[state.complexity].map(function (li) {
        return '<li>' + li + '</li>';
      }).join('') + '</ol>';
      append(botMsg(plan));
      later(showTyping, 300);

      later(function () {
        hideTyping();
        append(botMsg(c.closing[state.support]));
        state.chatPhase = 'replied';
        hideGateNote();

        later(function () {
          append('<div class="end-card">' + icon('checkCircle') + '<div><strong>' + c.endTitle + '</strong><p>' + c.endText + '</p></div></div>');
          foot.innerHTML = '<button class="btn primary block lg" id="toHandoff" type="button">' + c.next + icon('arrow', 'ic-sm') + '</button>';
          $('toHandoff').addEventListener('click', function () {
            state.exitPath = 'completed';
            finalizeTiming();
            renderHandoff();
          });
          state.chatPhase = 'ended';
        }, T.endCardDelayMs);
      }, 300 + T.typingClosingMs);
    }, 350 + T.typingPlanMs);
  }

  /* ---------- Escalation pop-up (AI-First cells only — gated until SyncFlow AI replies) ---------- */
  function openEscalation() {
    if (state.chatPhase === 'before_send' || state.chatPhase === 'typing') {
      state.earlyEscalationTaps++;
      var note = $('escGateNote'), txt = $('escGateText');
      if (note && txt) {
        txt.textContent = state.chatPhase === 'typing' ? C.chat.typingWaitNote : C.chat.waitForAiNote;
        note.hidden = false;
      }
      var chip = $('sendIssue');
      if (chip) chip.focus({ preventScroll: true });
      return;
    }

    var e = C.escalation;
    var phaseAtTap = state.chatPhase;
    state.escalationTaps++;
    document.body.classList.add('modal-open');
    $('modalRoot').innerHTML =
      '<div class="modal-backdrop"><div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="escTitle">' +
        '<div class="m-ico">' + icon('headset', 'ic-lg') + '</div>' +
        '<h2 id="escTitle">' + e.title + '</h2>' +
        '<p>' + e.text + '</p>' +
        '<div class="callout">' + e.callout + '</div>' +
        '<div class="m-actions">' +
          '<button class="btn primary block" id="escNext" type="button">' + e.next + icon('arrow', 'ic-sm') + '</button>' +
          (CFG.allowReturnFromEscalation ? '<button class="btn ghost block" id="escBack" type="button">' + e.back + '</button>' : '') +
        '</div>' +
      '</div></div>';
    $('escNext').focus();
    $('escNext').addEventListener('click', function () {
      state.exitPath = 'escalated';
      state.escalationStage = phaseAtTap;
      finalizeTiming();
      renderHandoff();
    });
    if ($('escBack')) {
      $('escBack').addEventListener('click', function () {
        $('modalRoot').innerHTML = '';
        document.body.classList.remove('modal-open');
      });
    }
  }

  /* ---------- Screen 5: Handoff to the cell's Google Form ---------- */
  function formUrl() {
    ensureAssigned();
    var f = (CFG.forms || {})[state.cell] || {};
    if (!f.url || !/^https?:\/\//i.test(f.url)) return null;
    var u;
    try { u = new URL(f.url); } catch (e) { return null; }
    var p = f.prefill || {}, any = false;
    function set(key, val) { if (key) { u.searchParams.set(key, String(val)); any = true; } }
    set(p.responseId, state.responseId);
    set(p.scenarioSec, state.scenarioSec);
    set(p.totalSimSec, state.totalSimSec);
    set(p.escalation, state.exitPath === 'escalated' ? C.common.yes : C.common.no);
    set(p.escalationStage, state.escalationStage || 'none');
    if (any) u.searchParams.set('usp', 'pp_url');
    return u.toString();
  }

  function renderHandoff() {
    ensureAssigned();
    var h = C.handoff;
    mount(
      '<main class="page"><section class="research">' + progress(5) +
        '<div class="done-badge">' + icon('checkCircle') + '</div>' +
        '<div class="eyebrow">' + h.eyebrow + '</div>' +
        '<h1>' + h.title + '</h1>' +
        '<div class="notice" role="alert">' + icon('alert') + '<div><strong>' + h.alertTitle + '</strong><p>' + h.alertText + '</p></div></div>' +
        '<ul class="bullets">' + h.bullets.map(function (b) { return '<li><span>' + b + '</span></li>'; }).join('') + '</ul>' +
        '<button class="btn primary block lg" id="openForm" type="button">' + icon('clipboard', 'ic-sm') + h.button + icon('arrow', 'ic-sm') + '</button>' +
        '<div id="formMsg"></div>' +
        '<p class="small center-foot">' + h.foot + '</p>' +
      '</section></main>'
    );
    $('openForm').addEventListener('click', function () {
      var url = formUrl();
      if (!url) {
        $('formMsg').innerHTML = '<div class="form-error">' + h.missingForm + '</div>';
        return;
      }
      window.location.href = url;
    });
  }

  /* ---------- Researcher preview bar ---------- */
  function previewBar() {
    if (!isPreview) return;
    document.body.classList.add('has-preview');
    var screen = params.get('screen') || 'consent';
    var langQ = '&lang=' + encodeURIComponent(lang);
    var bar = document.createElement('div');
    bar.className = 'preview-bar';
    var cells = [1, 2, 3, 4].map(function (n) {
      return '<a class="' + (n === previewCell ? 'on' : '') + '" href="?cell=' + n + '&screen=' + screen + langQ + '" title="' + CELLS[n].label + '">' + n + '</a>';
    }).join('');
    var langs = ['en', 'id'].map(function (code) {
      return '<a class="pv-lang' + (code === lang ? ' on' : '') + '" href="?cell=' + previewCell + '&screen=' + screen + '&lang=' + code + '">' + code.toUpperCase() + '</a>';
    }).join('');
    bar.innerHTML = '<strong>' + C.common.previewTitle + '</strong><span class="pv-label">' + C.common.previewCell + previewCell + ' · ' + CELLS[previewCell].label + '</span><span class="pv-cells">' + cells + '</span><span class="pv-sep"></span><span class="pv-cells">' + langs + '</span>';
    document.body.appendChild(bar);
  }

  /* ---------- Boot ---------- */
  var startScreen = isPreview ? (params.get('screen') || 'consent') : 'consent';
  previewBar();
  ({
    consent: renderConsent,
    screening: renderScreening,
    instructions: renderInstructions,
    scenario: renderScenario,
    handoff: renderHandoff
  }[startScreen] || renderConsent)();

  // Expose read-only state for pilot debugging in the console.
  window.SYNCFLOW_STATE = function () {
    return {
      cell: state.cell,
      label: state.cell ? CELLS[state.cell].label : 'unassigned',
      lang: lang,
      responseId: state.responseId,
      chatPhase: state.chatPhase,
      exitPath: state.exitPath,
      escalationStage: state.escalationStage,
      escalationTaps: state.escalationTaps,
      earlyEscalationTaps: state.earlyEscalationTaps,
      scenarioSec: state.scenarioSec,
      totalSimSec: state.totalSimSec
    };
  };
})();
