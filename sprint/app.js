(() => {
  'use strict';

  const STORAGE_KEY = 'sprintDesk.v2';
  const LEGACY_KEY = 'fc7.v1';

  const DAYS = [
    {
      d: '2026-11-28',
      dow: 'Sat',
      num: '28',
      title: 'Sat Nov 28',
      focus: 'Profile live and first proposal sent',
      stop: false,
      off: false,
      tasks: [
        { id: '2026-11-28:0', label: 'Upwork profile live, ID verified, Plus plan', note: '', presetDone: true },
        { id: '2026-11-28:1', label: 'Portfolio uploaded: FastFix and Blindless', note: '', presetDone: true },
        { id: '2026-11-28:2', label: 'Two catalog offers live (chatbot, receptionist)', note: '', presetDone: true },
        { id: '2026-11-28:3', label: 'First proposal sent (AI receptionist)', note: '', presetDone: true }
      ]
    },
    {
      d: '2026-11-29',
      dow: 'Sun',
      num: '29',
      title: 'Sun Nov 29',
      focus: 'Rest day. No outreach scheduled.',
      stop: false,
      off: true,
      tasks: []
    },
    {
      d: '2026-11-30',
      dow: 'Mon',
      num: '30',
      title: 'Mon Nov 30',
      focus: 'First Loom batch out and warm chats started',
      stop: true,
      off: false,
      tasks: [
        { id: '2026-11-30:0', label: 'Record Batch 1: 5 local San Jose Looms', note: 'Show their site + 5 real customer questions; verify #5 garage door' },
        { id: '2026-11-30:1', label: 'Record 3:30 PM Upwork video queue', note: 'Review each link, then say "send"' },
        { id: '2026-11-30:2', label: 'Send 3 warm "where is the boring work?" texts', note: 'Herk Days 2–3 · no pitching yet' },
        { id: '2026-11-30:3', label: 'Add Upwork tax info (W-9)', note: 'Required before payouts clear' },
        { id: '2026-11-30:4', label: 'Fill 13 remaining names on the trust map', note: 'business-dev/7-day-warm-plan.md' }
      ]
    },
    {
      d: '2026-12-01',
      dow: 'Tue',
      num: '01',
      title: 'Tue Dec 1',
      focus: 'Keep video volume steady and open extra channels',
      stop: false,
      off: false,
      tasks: [
        { id: '2026-12-01:0', label: 'Record 5 queued videos', note: '3:30 PM Upwork queue + 6 AM local queue' },
        { id: '2026-12-01:1', label: 'Send 3 warm chats and log exact pain words', note: 'Write down how they describe the headache' },
        { id: '2026-12-01:2', label: 'Publish Fiverr gig and Contra profile', note: 'Copy ready in channel-kit.md ($75+ starter)' },
        { id: '2026-12-01:3', label: 'Post in 1 San Jose Facebook or Nextdoor group', note: 'Use Local Post script; follow group rules' }
      ]
    },
    {
      d: '2026-12-02',
      dow: 'Wed',
      num: '02',
      title: 'Wed Dec 2',
      focus: 'Offer one free pilot and audit early metrics',
      stop: true,
      off: false,
      tasks: [
        { id: '2026-12-02:0', label: 'Record 5 queued videos', note: 'Before the 6 PM shift stop' },
        { id: '2026-12-02:1', label: 'Offer 1 free pilot to the clearest pain', note: 'Ask real traffic + 1 lead value first; track every AI lead' },
        { id: '2026-12-02:2', label: 'Review Loom numbers', note: 'Under 20% watched: fix first line. Views with no replies: tighten offer.' }
      ]
    },
    {
      d: '2026-12-03',
      dow: 'Thu',
      num: '03',
      title: 'Thu Dec 3',
      focus: 'Follow up on Monday Looms and build the pilot',
      stop: false,
      off: false,
      tasks: [
        { id: '2026-12-03:0', label: 'Record 5 queued videos', note: '' },
        { id: '2026-12-03:1', label: 'Send Day-3 follow-up on Monday Looms', note: 'Short, polite, one question' },
        { id: '2026-12-03:2', label: 'Build the pilot around 1 measurable outcome', note: 'Send scope text first; record their before number' }
      ]
    },
    {
      d: '2026-12-04',
      dow: 'Fri',
      num: '04',
      title: 'Fri Dec 4',
      focus: 'Ship the pilot live and answer every reply fast',
      stop: true,
      off: false,
      tasks: [
        { id: '2026-12-04:0', label: 'Record 5 queued videos', note: '' },
        { id: '2026-12-04:1', label: 'Put pilot live and send the "it is live" text', note: 'Note before/after calls or response time' },
        { id: '2026-12-04:2', label: 'Reply to every message within 10 minutes', note: 'Stop at 6 PM PT for shift' }
      ]
    },
    {
      d: '2026-12-05',
      dow: 'Sat',
      num: '05',
      title: 'Sat Dec 5',
      focus: 'Convert pilot to paid upkeep and close client #1',
      stop: false,
      off: false,
      tasks: [
        { id: '2026-12-05:0', label: 'Record 5 queued videos (10 AM queue)', note: '' },
        { id: '2026-12-05:1', label: 'Ask pilot feedback, then offer paid upkeep', note: '$99/mo suggested (your call)' },
        { id: '2026-12-05:2', label: 'Request written/video testimonial, then referrals', note: 'Always in that order' },
        { id: '2026-12-05:3', label: 'Sprint review: double down on what got replies', note: '' }
      ]
    }
  ];

  /* Deduplicated 2x2 outreach funnel (Videos lives in Pace strip; Clients won lives in dedicated row) */
  const FUNNEL_COUNTERS = [
    { key: 'upwork', label: 'Upwork', goal: 20 },
    { key: 'warm', label: 'Warm texts', goal: 15 },
    { key: 'replies', label: 'Replies', goal: null },
    { key: 'calls', label: 'Calls', goal: null }
  ];

  const BATCH_1 = [
    {
      id: 'b1',
      num: '#1',
      file: '01-emerald-view-tree',
      name: 'Emerald View Tree',
      facts: '5.0 stars · 250 reviews · 0 owner replies · site is call-only',
      pitch: 'Missed calls receive an instant text-back so leads do not call the next tree service.',
      warn: ''
    },
    {
      id: 'b2',
      num: '#2',
      file: '02-jc-tree-experts',
      name: 'JC Tree Experts',
      facts: '4.9 stars · 139 reviews · operating since 1986 · promises 24/7 response',
      pitch: 'AI receptionist answers overnight storm calls and texts you a morning summary.',
      warn: ''
    },
    {
      id: 'b3',
      num: '#3',
      file: '03-fairprice-movers',
      name: 'FairPrice Movers',
      facts: '4.9–5.0 stars · 600+ reviews · no live chat or SMS quote',
      pitch: 'Automatic text-back with an estimated price range within 60 seconds.',
      warn: ''
    },
    {
      id: 'b4',
      num: '#4',
      file: '04-pure-moving',
      name: 'Pure Moving',
      facts: '4.9 stars · 540 reviews · long multi-field quote form',
      pitch: '3-question quote flow by text so mobile visitors finish without abandoning.',
      warn: ''
    },
    {
      id: 'b5',
      num: '#5',
      file: '05-sj-garage-door',
      name: 'SJ Garage Door Repair',
      facts: '4.9 stars · 68 reviews · no website listed',
      pitch: 'Clean one-page site with a "text a photo of your door" quote button.',
      warn: 'Check this is a real owner-run shop (not a lead-gen call center) before recording.'
    }
  ];

  const DAILY_LOOP = [
    { time: '06:00', startMin: 360, endMin: 930, owner: 'Bot', title: 'Local audit queue ready', detail: '5 San Jose businesses audited in loom-queue/ with Gmail drafts' },
    { time: '15:30', satTime: '10:00', startMin: 930, satStartMin: 600, endMin: 960, owner: 'Bot', title: '5-video Upwork queue ready', detail: 'Scored Upwork jobs first, then local (10:00 AM on Saturday)' },
    { time: '16:00', startMin: 960, endMin: 1020, owner: 'You', title: 'Record 5 Looms back to back', detail: 'Open deck, F11, record ~3 min each, read script verbatim' },
    { time: '17:00', startMin: 1020, endMin: 1050, owner: 'You', title: 'Send batch', detail: 'Verify every Loom link matches its business; press Send on drafts' },
    { time: '17:30', startMin: 1050, endMin: 1080, owner: 'You', title: 'Warm circle and fast replies', detail: 'Send 3 warm texts and reply to any inbound message within 10 min' },
    { time: '18:00', startMin: 1080, endMin: 1200, owner: 'Stop', stopOnly: true, title: 'Mon / Wed / Fri hard stop', detail: 'Close laptop on time for shift' }
  ];

  const SCRIPTS = [
    {
      id: 'warm-owner',
      stage: 'warm',
      title: 'Warm insight chat (business owner)',
      when: 'Mon–Tue · start conversation without pitching',
      en: "Hey {name}, quick question. What's the most boring, repetitive part of running your business right now? I'm building small AI tools for local owners and want to hear real headaches before I build anything.",
      es: 'Oye {nombre}, pregunta rápida. ¿Qué es lo más aburrido y repetitivo de manejar tu negocio ahorita? Estoy armando herramientas de IA para dueños locales y quiero escuchar el problema real antes de construir algo.'
    },
    {
      id: 'warm-intro',
      stage: 'warm',
      title: 'Warm intro ask',
      when: 'Mon–Tue · for connectors who know local owners',
      en: "Hey {name}, quick favor. Know any business owner who's always behind on missed calls, quotes, or paperwork? I'm doing a few small free builds this week to prove they save time.",
      es: 'Oye {nombre}, un favor. ¿Conoces a algún dueño que siempre anda atrasado con llamadas perdidas, cotizaciones o papeleo? Estoy haciendo unas pruebas pequeñas gratis esta semana para demostrar que ahorran tiempo.'
    },
    {
      id: 'sandbox-demo',
      stage: 'warm',
      title: 'Sandbox AI concierge demo offer',
      when: 'Local / warm · show their own site answering 5 customer questions',
      en: "Hey {name}, I spun up a quick sandbox of an AI helper trained on your website so you can see how it answers your customers' top 5 questions and captures name and phone after hours. Want me to send the 2-minute walkthrough? If it fits, I'll run a free trial so you can see real leads first.",
      es: 'Hola {nombre}, armé una prueba rápida de un asistente de IA entrenado con tu sitio para que veas cómo responde las 5 preguntas típicas de tus clientes y toma nombre y teléfono fuera de horario. ¿Te mando el video de 2 minutos? Si te gusta, lo probamos gratis primero para que veas clientes reales.'
    },
    {
      id: 'pilot-offer',
      stage: 'warm',
      title: 'Free 1-week pilot offer',
      when: 'Wed–Thu · after someone names a real headache',
      en: "Thanks for walking me through that. Let me build one small fix for it this week for free, like an automatic text whenever you miss a call. All I'd ask is honest feedback on Saturday. Want me to set it up?",
      es: 'Gracias por contarme eso. Déjame hacerte algo pequeño para resolverlo esta semana, gratis, como un texto automático cuando se te pasa una llamada. Solo te pido tu opinión honesta el sábado. ¿Le entramos?'
    },
    {
      id: 'pilot-live',
      stage: 'warm',
      title: 'Pilot is live',
      when: 'Fri · hand off and confirm one metric',
      en: "Hey {name}, it's live. Try it a couple of times today and tell me anything that feels off so I can tune it right away.",
      es: 'Hola {nombre}, ya quedó en vivo. Pruébalo un par de veces hoy y dime qué le falla o qué le falta para ajustarlo de una vez.'
    },
    {
      id: 'upwork-call',
      stage: 'upwork',
      title: 'Upwork reply to 15-min call',
      when: 'Within 10 minutes of a client replying on Upwork',
      en: "Thanks {name}, glad the walkthrough helped. Happy to answer everything on a quick 15-minute call here on Upwork, and I'll send an exact fixed-price scope right after. I can do today at 4:30 PM PT or tomorrow at 4:30 PM PT. Does either work?",
      es: 'Gracias {nombre}, qué bueno que te sirvió el video. Con gusto vemos todo en una llamada rápida de 15 minutos aquí por Upwork y te mando precio fijo al terminar. Puedo hoy a las 4:30 PM PT o mañana a las 4:30 PM PT. ¿Te funciona alguno?'
    },
    {
      id: 'close-upkeep',
      stage: 'upwork',
      title: 'Paid upkeep conversion',
      when: 'Sat · only after they confirm the pilot helped',
      en: "Glad it's saving time, {name}. I can keep it running, monitor it, and tweak it as you need for $99/month, or take the next manual task off your plate. Want to keep it going?",
      es: 'Qué bueno que te está ahorrando tiempo, {nombre}. Te lo puedo mantener funcionando y ajustarlo cuando necesites por $99 al mes, o te quito el siguiente pendiente manual. ¿Le seguimos?'
    },
    {
      id: 'close-review',
      stage: 'upwork',
      title: 'Review and referral ask',
      when: 'After delivery · Upwork review or warm referral',
      en: "Really glad it's working, {name}. Would you mind leaving a short 2-line review (or closing the Upwork contract with a quick note)? And if you know one other owner who'd want this, I'd appreciate an intro.",
      es: 'Me da mucho gusto que te sirva, {nombre}. ¿Me podrías dejar una reseña cortita de 2 líneas de lo que cambió? Y si conoces a otro dueño al que le serviría esto, te agradecería mucho el contacto.'
    },
    {
      id: 'local-group',
      stage: 'local',
      title: 'San Jose Facebook / Nextdoor post',
      when: 'Tue · post as yourself and follow group rules',
      en: "Small business owners in San Jose: if you miss calls while you're on a job, I'm setting up a few free 1-week trials of an AI that texts callers back right away and books the job. Looking for 3 local shops to test it with. Comment or DM me.",
      es: 'Dueños de negocios en San José: si se les pasan llamadas mientras están trabajando, estoy ofreciendo unas pruebas gratis de una semana de una IA que le manda texto al cliente al instante y le agenda el trabajo. Busco 3 negocios locales. Comenten o mándenme mensaje.'
    }
  ];

  // Load state with migration from legacy fc7.v1
  function loadState() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        return {
          done: parsed.done || {},
          c: parsed.c || {},
          customTasks: parsed.customTasks || {},
          batch: parsed.batch || {},
          tab: parsed.tab || 'today',
          lang: parsed.lang || 'en',
          stage: ['all', 'warm', 'upwork', 'local'].includes(parsed.stage) ? parsed.stage : 'all'
        };
      } catch (_) {}
    }

    const legacy = localStorage.getItem(LEGACY_KEY);
    const base = { done: {}, c: {}, customTasks: {}, batch: {}, tab: 'today', lang: 'en', stage: 'all' };
    if (legacy) {
      try {
        const old = JSON.parse(legacy);
        if (old.done) base.done = old.done;
        if (old.c) base.c = old.c;
      } catch (_) {}
    }
    return base;
  }

  let state = loadState();
  const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

  // Pacific Time clock
  function getPacificDate() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);
    const get = (t) => parts.find((p) => p.type === t)?.value || '';
    const iso = `${get('year')}-${get('month')}-${get('day')}`;
    const hour = Number(get('hour')) % 24;
    const minute = Number(get('minute'));
    const pretty = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles',
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    }).format(now);
    return { iso, pretty, hour, minute, totalMin: hour * 60 + minute };
  }

  let pt = getPacificDate();
  let todayDay = DAYS.find((x) => x.d === pt.iso) || (pt.iso < DAYS[0].d ? DAYS[0] : DAYS[DAYS.length - 1]);
  let selectedDayIso = todayDay.d;

  // Next active workday after today (used for dynamic Week expand and jump CTA)
  function getNextActiveDay(fromIso) {
    const idx = DAYS.findIndex((x) => x.d === fromIso);
    for (let i = idx + 1; i < DAYS.length; i++) {
      if (!DAYS[i].off) return DAYS[i];
    }
    return null;
  }

  // Persist user's expanded Week accordions across task toggles
  const openWeekDays = new Set([todayDay.d]);
  {
    const initTasks = [...todayDay.tasks, ...(state.customTasks[todayDay.d] || [])];
    const initDone = initTasks.filter((t) => (t.id in state.done ? Boolean(state.done[t.id]) : Boolean(t.presetDone))).length;
    if (todayDay.off || (initTasks.length > 0 && initDone === initTasks.length)) {
      const nxt = getNextActiveDay(todayDay.d);
      if (nxt) openWeekDays.add(nxt.d);
    }
  }

  function getDayTasks(day) {
    const extras = (state.customTasks[day.d] || []).map((t) => ({ ...t, custom: true }));
    return [...day.tasks, ...extras];
  }

  function isTaskDone(task) {
    if (task.id in state.done) return Boolean(state.done[task.id]);
    return Boolean(task.presetDone);
  }

  function getDayCounts(day) {
    const all = getDayTasks(day);
    const done = all.filter(isTaskDone).length;
    return { done, total: all.length };
  }

  function daysLeftToTarget() {
    const current = new Date(pt.iso + 'T12:00:00');
    const target = new Date('2026-12-05T12:00:00');
    const diff = Math.round((target - current) / 86400000);
    if (diff > 1) return `${diff} days left`;
    if (diff === 1) return '1 day left';
    if (diff === 0) return 'Final day';
    return 'Sprint window ended';
  }

  // Toast with optional Undo
  let toastTimer = null;
  let undoFn = null;
  const toastEl = document.getElementById('toast');
  const toastTextEl = document.getElementById('toastText');
  const toastUndoEl = document.getElementById('toastUndo');

  function showToast(msg, onUndo) {
    toastTextEl.textContent = msg;
    undoFn = onUndo || null;
    toastUndoEl.hidden = !undoFn;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
      undoFn = null;
    }, onUndo ? 4200 : 2200);
  }

  toastUndoEl.addEventListener('click', () => {
    if (undoFn) {
      const fn = undoFn;
      undoFn = null;
      toastEl.hidden = true;
      fn();
    }
  });

  // Two-step Reset confirmation state
  let resetPending = false;
  let resetTimer = null;
  function clearResetConfirm() {
    resetPending = false;
    clearTimeout(resetTimer);
    const btn = document.getElementById('btnResetCounters');
    if (btn) {
      btn.textContent = 'Reset';
      btn.classList.remove('is-confirm');
    }
  }

  // Renderers
  function renderHeader() {
    document.getElementById('headerMeta').textContent = `${pt.pretty} (PT) · ${daysLeftToTarget()}`;

    const won = state.c.won || 0;
    const wonStatus = document.getElementById('wonStatus');
    document.getElementById('wonStatusText').textContent = `${won} / 1 won`;
    wonStatus.classList.toggle('is-won', won >= 1);
  }

  function renderPace() {
    const videos = state.c.videos || 0;
    document.getElementById('paceVideos').textContent = String(videos);

    const blocksDone = Math.min(7, Math.floor(videos / 5));
    const remaining = Math.max(0, 35 - videos);
    document.getElementById('paceSummary').textContent = remaining === 0
      ? '7/7 blocks done'
      : `${blocksDone}/7 blocks · ${remaining} left`;

    const segs = document.getElementById('videoSegments');
    let html = '';
    for (let b = 0; b < 7; b++) {
      const blockComplete = videos >= (b + 1) * 5;
      html += `<div class="seg-block${blockComplete ? ' is-complete' : ''}">`;
      for (let s = 0; s < 5; s++) {
        const idx = b * 5 + s;
        html += `<span class="seg-slot${idx < videos ? ' is-filled' : ''}"></span>`;
      }
      html += '</div>';
    }
    segs.innerHTML = html;
  }

  function renderDayStrip() {
    const el = document.getElementById('dayStrip');
    el.innerHTML = DAYS.map((day) => {
      const { done, total } = getDayCounts(day);
      const isSelected = day.d === selectedDayIso;
      const isToday = day.d === todayDay.d;
      const isComplete = total > 0 && done === total;
      const meta = day.off ? 'Off' : `${done}/${total}`;
      return `
        <button
          type="button"
          class="day-pill${isSelected ? ' is-selected' : ''}${day.off ? ' is-off' : ''}${isComplete ? ' is-complete' : ''}"
          role="option"
          aria-selected="${isSelected}"
          data-day="${day.d}"
        >
          <span class="day-pill__top">
            <span class="day-pill__dow">${day.dow}${isToday ? '<span class="day-pill__today-dot" aria-label="Today"></span>' : ''}</span>
            ${day.stop ? '<span class="day-pill__stop">6p</span>' : ''}
          </span>
          <span class="day-pill__num">${day.num}</span>
          <span class="day-pill__meta">${meta}</span>
        </button>
      `;
    }).join('');
  }

  function renderContextBar(day) {
    const bar = document.getElementById('contextBar');
    const { done, total } = getDayCounts(day);
    const nextActive = getNextActiveDay(day.d);

    if (day.off && nextActive) {
      bar.hidden = false;
      bar.className = 'context-bar';
      bar.innerHTML = `
        <span>Sunday off. Next sprint block starts ${nextActive.dow} at 4 PM PT.</span>
        <button type="button" class="context-bar__btn" data-jump-day="${nextActive.d}">Preview ${nextActive.dow}</button>
      `;
      return;
    }

    if (total > 0 && done === total && nextActive) {
      bar.hidden = false;
      bar.className = 'context-bar is-ok';
      bar.innerHTML = `
        <span>${day.dow} complete. Preview ${nextActive.dow}'s tasks.</span>
        <button type="button" class="context-bar__btn" data-jump-day="${nextActive.d}">Open ${nextActive.dow}</button>
      `;
      return;
    }

    if (day.stop) {
      let msg = '6 PM PT shift stop · record Looms 4–5 PM first';
      if (day.d === todayDay.d && pt.totalMin >= 720 && pt.totalMin < 1080) {
        const minsLeft = 1080 - pt.totalMin;
        const hrs = Math.floor(minsLeft / 60);
        const mins = minsLeft % 60;
        msg = `Shift stop in ${hrs ? `${hrs}h ` : ''}${mins}m (6 PM PT)`;
      }
      bar.hidden = false;
      bar.className = 'context-bar is-warn';
      bar.innerHTML = `
        <span>${msg}</span>
        <button type="button" class="context-bar__btn" data-go-tab="queue">Queue</button>
      `;
      return;
    }

    bar.hidden = true;
    bar.innerHTML = '';
  }

  function renderTaskRows(day) {
    const tasks = getDayTasks(day);
    if (!tasks.length) {
      return `
        <div class="rest-state">
          <div class="rest-state__title">No outreach scheduled today</div>
          <p class="rest-state__text">Sunday stays clear. Resume Monday at 4:00 PM PT with Batch 1.</p>
        </div>
      `;
    }

    return tasks.map((task) => {
      const done = isTaskDone(task);
      return `
        <label class="task-row${done ? ' is-done' : ''}">
          <input class="task-row__check" type="checkbox" data-task-id="${task.id}" ${done ? 'checked' : ''}>
          <span class="task-row__body">
            <span class="task-row__label">${escapeHtml(task.label)}</span>
            ${task.note ? `<span class="task-row__note">${escapeHtml(task.note)}</span>` : ''}
          </span>
          ${task.custom ? `<button type="button" class="task-row__del" data-del-day="${day.d}" data-del-id="${task.id}" aria-label="Remove task">×</button>` : ''}
        </label>
      `;
    }).join('');
  }

  function renderSelectedDay() {
    const day = DAYS.find((x) => x.d === selectedDayIso) || todayDay;
    const { done, total } = getDayCounts(day);

    document.getElementById('dayHeading').textContent = day.title;
    document.getElementById('dayFocus').textContent = day.focus;

    const pill = document.getElementById('dayProgress');
    pill.textContent = day.off ? 'Rest day' : `${done} / ${total}`;
    pill.classList.toggle('is-done', total > 0 && done === total);

    const jumpBtn = document.getElementById('btnJumpToday');
    jumpBtn.textContent = `Back to ${todayDay.dow}`;
    jumpBtn.hidden = day.d === todayDay.d;

    document.getElementById('addTaskForm').hidden = day.off;

    renderContextBar(day);
    document.getElementById('todayTasks').innerHTML = renderTaskRows(day);
  }

  function renderCounters() {
    const el = document.getElementById('counterGrid');
    el.innerHTML = FUNNEL_COUNTERS.map((ctr) => {
      const val = state.c[ctr.key] || 0;
      const pct = ctr.goal ? Math.min(100, Math.round((val / ctr.goal) * 100)) : 0;
      const hit = ctr.goal && val >= ctr.goal;
      return `
        <div class="counter-tile${hit ? ' is-goal-hit' : ''}">
          <div class="counter-tile__head">
            <span class="counter-tile__name">${ctr.label}</span>
            ${ctr.goal ? `<span class="counter-tile__goal">/ ${ctr.goal}</span>` : ''}
          </div>
          <div class="counter-tile__controls">
            <button type="button" class="counter-tile__btn" data-dec="${ctr.key}" aria-label="Decrease ${ctr.label}">−</button>
            <span class="counter-tile__val">${val}</span>
            <button type="button" class="counter-tile__btn" data-inc="${ctr.key}" aria-label="Increase ${ctr.label}">+</button>
          </div>
          ${ctr.goal ? `<div class="counter-tile__bar"><div class="counter-tile__fill" style="width:${pct}%"></div></div>` : ''}
        </div>
      `;
    }).join('');

    const won = state.c.won || 0;
    const wonRow = document.getElementById('wonRow');
    wonRow.classList.toggle('is-goal-hit', won >= 1);
    wonRow.innerHTML = `
      <div class="won-row__meta">
        <div class="won-row__title">Clients won</div>
        <div class="won-row__sub">${won >= 1 ? 'Sprint target reached' : 'Target: 1 paid client by Dec 5'}</div>
      </div>
      <div class="won-row__controls">
        <button type="button" class="counter-tile__btn" data-dec="won" aria-label="Decrease clients won">−</button>
        <span class="counter-tile__val">${won}</span>
        <button type="button" class="counter-tile__btn" data-inc="won" aria-label="Increase clients won">+</button>
      </div>
    `;
  }

  function renderQueue() {
    const sentCount = BATCH_1.filter((b) => state.batch[b.id] === 'sent').length;
    const remaining = BATCH_1.length - sentCount;

    const badge = document.getElementById('navQueueBadge');
    badge.textContent = String(remaining);
    badge.hidden = remaining === 0;

    const prog = document.getElementById('batchProgress');
    prog.textContent = `${sentCount} / ${BATCH_1.length} sent`;
    prog.classList.toggle('is-done', sentCount === BATCH_1.length);

    document.getElementById('batchList').innerHTML = BATCH_1.map((b) => {
      const st = state.batch[b.id] || 'queued';
      return `
        <article class="batch-item">
          <div class="batch-item__head">
            <div>
              <span class="batch-item__num">${b.num}</span>
              <span class="batch-item__name">${b.name}</span>
            </div>
            <span class="batch-item__file">${b.file}</span>
          </div>
          <p class="batch-item__facts">${b.facts}</p>
          <div class="batch-item__pitch-box">
            <p class="batch-item__pitch" id="pitch-${b.id}">${b.pitch}</p>
            <button type="button" class="btn-copy" data-copy-pitch="${b.id}">Copy</button>
          </div>
          ${b.warn ? `<p class="batch-item__warn">${b.warn}</p>` : ''}
          <div class="status-seg" role="group" aria-label="Status for ${b.name}">
            <button type="button" class="status-seg__btn${st === 'queued' ? ' is-active' : ''}" data-batch-id="${b.id}" data-set-state="queued">To record</button>
            <button type="button" class="status-seg__btn${st === 'recorded' ? ' is-active' : ''}" data-batch-id="${b.id}" data-set-state="recorded">Recorded</button>
            <button type="button" class="status-seg__btn${st === 'sent' ? ' is-active' : ''}" data-batch-id="${b.id}" data-set-state="sent">Sent</button>
          </div>
        </article>
      `;
    }).join('');

    // Highlight current PT window accurately (respect Saturday 10 AM queue and Mon/Wed/Fri-only stop)
    const isActiveDay = !todayDay.off;
    const isSat = todayDay.dow === 'Sat';
    document.getElementById('dailyLoop').innerHTML = DAILY_LOOP.map((row) => {
      const start = isSat && row.satStartMin !== undefined ? row.satStartMin : row.startMin;
      const displayTime = isSat && row.satTime ? row.satTime : row.time;
      const canHighlight = isActiveDay && (!row.stopOnly || todayDay.stop);
      const isNow = canHighlight && pt.totalMin >= start && pt.totalMin < row.endMin;
      return `
        <div class="tt-row${isNow ? ' is-now' : ''}">
          <div class="tt-row__time">${displayTime}</div>
          <div>
            <div class="tt-row__title">
              ${row.title}
              <span class="tt-row__owner${isNow ? ' tt-row__owner--now' : ''}">${isNow ? 'Now' : row.owner}</span>
            </div>
            <p class="tt-row__detail">${row.detail}</p>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderWeek() {
    let totalAll = 0;
    let doneAll = 0;

    const html = DAYS.map((day) => {
      const { done, total } = getDayCounts(day);
      totalAll += total;
      doneAll += done;
      const pct = total ? Math.round((done / total) * 100) : 0;
      const isToday = day.d === todayDay.d;
      const isComplete = total > 0 && done === total;
      const isOpen = openWeekDays.has(day.d);
      return `
        <details class="week-day${isToday ? ' is-today' : ''}${day.off ? ' is-off' : ''}${isComplete ? ' is-complete' : ''}" data-week-day="${day.d}" ${isOpen ? 'open' : ''}>
          <summary class="week-day__summary">
            <div class="week-day__left">
              <div class="week-day__title">
                <span>${day.title}</span>
                ${isToday ? '<span class="week-day__tag week-day__tag--today">Today</span>' : ''}
                ${day.stop ? '<span class="week-day__tag">Stop 6 PM</span>' : ''}
              </div>
              <p class="panel__sub">${day.focus}</p>
            </div>
            <div class="week-day__right">
              <span class="count-pill${isComplete ? ' is-done' : ''}">${day.off ? 'Off' : `${done} / ${total}`}</span>
              <svg class="week-day__chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 6l4 4 4-4"/>
              </svg>
            </div>
          </summary>
          ${day.off ? '' : `<div class="week-day__bar"><div class="week-day__fill" style="width:${pct}%"></div></div>`}
          <div class="week-day__body">${renderTaskRows(day)}</div>
        </details>
      `;
    }).join('');

    const weekList = document.getElementById('weekList');
    weekList.innerHTML = html;
    weekList.querySelectorAll('details[data-week-day]').forEach((det) => {
      det.addEventListener('toggle', () => {
        const d = det.dataset.weekDay;
        if (det.open) openWeekDays.add(d);
        else openWeekDays.delete(d);
      });
    });

    const pill = document.getElementById('weekProgress');
    pill.textContent = `${doneAll} / ${totalAll} tasks`;
    pill.classList.toggle('is-done', totalAll > 0 && doneAll === totalAll);
  }

  function renderScriptBody(raw, fillName) {
    const replaced = fillName
      ? raw.replace(/\{name\}|\{nombre\}/g, fillName)
      : raw;
    return escapeHtml(replaced).replace(/(\{[^}]+\})/g, '<mark class="token">$1</mark>');
  }

  function renderScripts() {
    const nameInput = document.getElementById('prospectName');
    const rawName = (nameInput.value || '').trim();
    document.getElementById('btnClearName').hidden = rawName.length === 0;

    document.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === state.lang);
    });
    document.querySelectorAll('#scriptFilters .chip').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.stage === state.stage);
    });

    const filtered = state.stage === 'all' ? SCRIPTS : SCRIPTS.filter((s) => s.stage === state.stage);
    const countEl = document.getElementById('scriptsCount');
    if (countEl) countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'script' : 'scripts'}`;
    document.getElementById('scriptsGrid').innerHTML = filtered.map((sc) => {
      const bodyHtml = renderScriptBody(sc[state.lang], rawName);
      return `
        <article class="script-card">
          <div class="script-card__head">
            <div>
              <h3 class="script-card__title">${sc.title}</h3>
              <p class="script-card__when">${sc.when}</p>
            </div>
            <button type="button" class="btn-copy" data-copy-id="${sc.id}">Copy</button>
          </div>
          <div class="script-card__body" id="sc-${sc.id}">${bodyHtml}</div>
        </article>
      `;
    }).join('');
  }

  function setTab(tab) {
    state.tab = tab;
    save();
    document.querySelectorAll('.nav__item').forEach((btn) => {
      const active = btn.dataset.tab === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.view').forEach((sec) => {
      const active = sec.id === `view-${tab}`;
      sec.hidden = !active;
      sec.classList.toggle('is-active', active);
    });
  }

  function renderAll() {
    renderHeader();
    renderPace();
    renderDayStrip();
    renderSelectedDay();
    renderCounters();
    renderQueue();
    renderWeek();
    renderScripts();
    setTab(state.tab);
  }

  function adjustCounter(key, delta, labelForToast) {
    const prev = state.c[key] || 0;
    const next = Math.max(0, prev + delta);
    if (next === prev) return;
    state.c[key] = next;
    save();
    renderHeader();
    renderPace();
    renderCounters();
    if (labelForToast) {
      showToast(labelForToast, () => {
        state.c[key] = prev;
        save();
        renderHeader();
        renderPace();
        renderCounters();
      });
    }
  }

  function copyText(text, btn) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    btn.textContent = 'Copied';
    btn.classList.add('is-copied');
    setTimeout(() => {
      btn.textContent = 'Copy';
      btn.classList.remove('is-copied');
    }, 1500);
    const unresolved = text.match(/\{[^}]+\}/);
    showToast(unresolved ? `Copied. Replace ${unresolved[0]} before sending.` : 'Copied to clipboard');
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Event Listeners
  document.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (!target) return;

    if (target.id !== 'btnResetCounters' && resetPending) {
      clearResetConfirm();
    }

    if (target.dataset.tab) {
      setTab(target.dataset.tab);
      return;
    }

    if (target.dataset.goTab) {
      setTab(target.dataset.goTab);
      return;
    }

    if (target.dataset.day) {
      selectedDayIso = target.dataset.day;
      renderDayStrip();
      renderSelectedDay();
      return;
    }

    if (target.dataset.jumpDay) {
      selectedDayIso = target.dataset.jumpDay;
      renderDayStrip();
      renderSelectedDay();
      return;
    }

    if (target.id === 'btnJumpToday') {
      selectedDayIso = todayDay.d;
      renderDayStrip();
      renderSelectedDay();
      return;
    }

    if (target.id === 'btnQuickVideo') {
      adjustCounter('videos', 1, `Looms logged: ${(state.c.videos || 0) + 1} / 35`);
      return;
    }

    if (target.id === 'btnDecVideo') {
      adjustCounter('videos', -1);
      return;
    }

    if (target.dataset.inc) {
      adjustCounter(target.dataset.inc, 1);
      return;
    }

    if (target.dataset.dec) {
      adjustCounter(target.dataset.dec, -1);
      return;
    }

    if (target.id === 'btnResetCounters') {
      if (!resetPending) {
        resetPending = true;
        target.textContent = 'Confirm reset';
        target.classList.add('is-confirm');
        resetTimer = setTimeout(clearResetConfirm, 4000);
        return;
      }
      clearResetConfirm();
      const snapshot = { ...state.c };
      state.c = { videos: snapshot.videos || 0 };
      save();
      renderHeader();
      renderCounters();
      showToast('Funnel counters cleared', () => {
        state.c = snapshot;
        save();
        renderHeader();
        renderCounters();
      });
      return;
    }

    if (target.dataset.batchId && target.dataset.setState) {
      const id = target.dataset.batchId;
      const cur = state.batch[id] || 'queued';
      const next = target.dataset.setState;
      if (cur === next) return;

      const prevVideos = state.c.videos || 0;
      state.batch[id] = next;
      if (next === 'sent' && cur !== 'sent') {
        state.c.videos = prevVideos + 1;
      } else if (cur === 'sent' && next !== 'sent') {
        state.c.videos = Math.max(0, prevVideos - 1);
      }
      save();
      renderHeader();
      renderPace();
      renderCounters();
      renderQueue();

      if (next === 'sent' && cur !== 'sent') {
        showToast('Marked sent · Looms +1', () => {
          state.batch[id] = cur;
          state.c.videos = prevVideos;
          save();
          renderHeader();
          renderPace();
          renderCounters();
          renderQueue();
        });
      } else if (cur === 'sent' && next !== 'sent') {
        showToast('Removed from sent · Looms −1', () => {
          state.batch[id] = cur;
          state.c.videos = prevVideos;
          save();
          renderHeader();
          renderPace();
          renderCounters();
          renderQueue();
        });
      }
      return;
    }

    if (target.dataset.copyPitch) {
      const el = document.getElementById(`pitch-${target.dataset.copyPitch}`);
      if (el) copyText(el.textContent, target);
      return;
    }

    if (target.dataset.delId && target.dataset.delDay) {
      const d = target.dataset.delDay;
      const id = target.dataset.delId;
      const list = state.customTasks[d] || [];
      const idx = list.findIndex((t) => t.id === id);
      const removed = idx >= 0 ? list[idx] : null;
      const prevDone = state.done[id];
      state.customTasks[d] = list.filter((t) => t.id !== id);
      delete state.done[id];
      save();
      renderDayStrip();
      renderSelectedDay();
      renderWeek();
      if (removed) {
        showToast('Task removed', () => {
          const curList = state.customTasks[d] || [];
          curList.splice(Math.min(idx, curList.length), 0, removed);
          state.customTasks[d] = curList;
          if (prevDone !== undefined) state.done[id] = prevDone;
          save();
          renderDayStrip();
          renderSelectedDay();
          renderWeek();
        });
      }
      return;
    }

    if (target.dataset.lang) {
      state.lang = target.dataset.lang;
      save();
      renderScripts();
      return;
    }

    if (target.dataset.stage) {
      state.stage = target.dataset.stage;
      save();
      renderScripts();
      return;
    }

    if (target.id === 'btnClearName') {
      const inp = document.getElementById('prospectName');
      inp.value = '';
      inp.focus();
      renderScripts();
      return;
    }

    if (target.dataset.copyId) {
      const textEl = document.getElementById(`sc-${target.dataset.copyId}`);
      if (textEl) copyText(textEl.textContent, target);
      return;
    }

    if (target.id === 'btnExport' || target.id === 'btnExportMobile') {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sprint-desk-backup-${pt.iso}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup exported');
      return;
    }

    if (target.id === 'btnImport' || target.id === 'btnImportMobile') {
      document.getElementById('importFile').click();
    }
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.taskId) {
      state.done[t.dataset.taskId] = t.checked;
      save();
      renderDayStrip();
      renderSelectedDay();
      renderWeek();
      return;
    }

    if (t.id === 'importFile' && t.files && t.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          state = {
            done: parsed.done || {},
            c: parsed.c || {},
            customTasks: parsed.customTasks || {},
            batch: parsed.batch || {},
            tab: parsed.tab || 'today',
            lang: parsed.lang || 'en',
            stage: ['all', 'warm', 'upwork', 'local'].includes(parsed.stage) ? parsed.stage : 'all'
          };
          save();
          renderAll();
          showToast('Backup restored');
        } catch (_) {
          showToast('Invalid backup file');
        }
      };
      reader.readAsText(t.files[0]);
      t.value = '';
    }
  });

  document.getElementById('addTaskForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('addTaskInput');
    const val = input.value.trim();
    if (!val) return;
    if (!state.customTasks[selectedDayIso]) state.customTasks[selectedDayIso] = [];
    state.customTasks[selectedDayIso].push({
      id: `${selectedDayIso}:c:${Date.now()}`,
      label: val,
      note: ''
    });
    input.value = '';
    save();
    renderDayStrip();
    renderSelectedDay();
    renderWeek();
    showToast('Task added');
  });

  document.getElementById('prospectName').addEventListener('input', () => {
    renderScripts();
  });

  renderAll();

  // Keep Pacific Time clock, shift countdown, and Now highlight live
  setInterval(() => {
    const nextPt = getPacificDate();
    const dayChanged = nextPt.iso !== pt.iso;
    pt = nextPt;
    if (dayChanged) {
      const prevToday = todayDay.d;
      todayDay = DAYS.find((x) => x.d === pt.iso) || (pt.iso < DAYS[0].d ? DAYS[0] : DAYS[DAYS.length - 1]);
      if (selectedDayIso === prevToday) selectedDayIso = todayDay.d;
      openWeekDays.add(todayDay.d);
      renderAll();
    } else {
      renderHeader();
      renderSelectedDay();
      renderQueue();
    }
  }, 60000);
})();
