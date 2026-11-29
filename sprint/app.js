(() => {
  'use strict';

  const KEY = 'sprintDesk.v3';

  /* ---------- Texts you copy (EN + ES) ---------- */
  const T = {
    warmOwner: {
      label: 'If they own a business',
      en: "Hey {name}, quick question. What's the most boring, repetitive part of running your business right now? I'm building small AI tools for local owners and want to hear the real headaches before I build anything.",
      es: 'Oye {name}, pregunta rápida. ¿Qué es lo más aburrido y repetitivo de manejar tu negocio ahorita? Estoy armando herramientas de IA para dueños locales y quiero escuchar el problema real antes de construir algo.'
    },
    warmIntro: {
      label: 'If they know business owners',
      en: "Hey {name}, quick favor. Know any business owner who's always behind on missed calls, quotes or paperwork? I'm doing a few small free builds this week to prove they save time.",
      es: 'Oye {name}, un favor. ¿Conoces a algún dueño que siempre anda atrasado con llamadas perdidas, cotizaciones o papeleo? Estoy haciendo unas pruebas pequeñas gratis esta semana para demostrar que ahorran tiempo.'
    },
    walkIn: {
      label: 'Say this to the owner',
      en: "Hi, I'm John. I live around here and I set up a simple tool for local shops. When you miss a call, the caller gets a text back right away, so they don't call the next place. I'd like to set it up for you free for one week. If you like it, it's $99 a month. If not, I turn it off and you owe nothing. Want to try it?",
      es: 'Hola, soy John. Vivo por aquí y les instalo una herramienta sencilla a negocios locales. Cuando se les pasa una llamada, al cliente le llega un texto al instante, para que no le marque a otro negocio. Se la quiero poner gratis una semana. Si le gusta, son $99 al mes. Si no, la apago y no me debe nada. ¿La probamos?'
    },
    dm: {
      label: "Can't go out? Send this DM to 5 local shops on Instagram or Facebook",
      en: "Hi, hope you're well. I'm in San Jose and I help local shops text back missed calls automatically, so the caller doesn't go to the next place. I'm setting it up free for a week for a few shops. Worth a quick 15-minute call?",
      es: 'Hola, espero que estés bien. Soy de San José y ayudo a negocios locales a contestar con un texto automático las llamadas perdidas, para que el cliente no se vaya con otro. Lo estoy poniendo gratis una semana a unos cuantos negocios. ¿Te late una llamada rápida de 15 minutos?'
    },
    groupPost: {
      label: 'Post this',
      en: "Small business owners in San Jose: if you miss calls while you're on a job, I'm setting up a few free 1-week trials of an AI that texts callers back right away and books the job. Looking for 3 local shops to test it with. Comment or DM me.",
      es: 'Dueños de negocios en San José: si se les pasan llamadas mientras están trabajando, estoy ofreciendo unas pruebas gratis de una semana de una IA que le manda texto al cliente al instante y le agenda el trabajo. Busco 3 negocios locales. Comenten o mándenme mensaje.'
    },
    freeWeek: {
      label: 'Send this',
      en: "Thanks for walking me through that, {name}. Let me set up one small fix for it this week, free. If it helps, it's $99 a month to keep it running. If it doesn't, I turn it off and you owe nothing. Want me to set it up?",
      es: 'Gracias por contarme eso, {name}. Déjame armarte algo pequeño para resolverlo esta semana, gratis. Si te sirve, son $99 al mes para mantenerlo. Si no, lo apago y no me debes nada. ¿Le entramos?'
    },
    videoFollowUp: {
      label: 'Send this to each one who has not answered',
      en: "Hi {name}, did you get a chance to watch the 2-minute video I made for your shop? If it's useful, I can set it up free for a week so you can see it work. If not, no worries.",
      es: 'Hola {name}, ¿pudiste ver el video de 2 minutos que hice para tu negocio? Si te sirve, te lo instalo gratis una semana para que lo veas funcionando. Si no, no hay problema.'
    },
    live: {
      label: 'Send this',
      en: "Hey {name}, it's live. Try it a couple of times today and tell me anything that feels off so I can fix it right away.",
      es: 'Hola {name}, ya quedó en vivo. Pruébalo un par de veces hoy y dime qué le falla o qué le falta para ajustarlo de una vez.'
    },
    feedback: {
      label: 'Send this first',
      en: 'Hey {name}, how did the week go with it? Anything annoying or missing?',
      es: 'Hola {name}, ¿cómo te fue esta semana con eso? ¿Algo que te estorbe o que le falte?'
    },
    keep: {
      label: 'Send this when they say it helped',
      en: "Glad it's saving you time, {name}. Like we said, it's $99 a month to keep it running, and I'll tune it whenever you need. Want to keep it going?",
      es: 'Qué bueno que te está ahorrando tiempo, {name}. Como quedamos, son $99 al mes para mantenerlo, y lo ajusto cuando lo necesites. ¿Le seguimos?'
    },
    review: {
      label: '1. Ask for the review',
      en: "Really glad it's working, {name}. Would you write 2 lines about what changed? I'd use it to show other owners.",
      es: 'Me da gusto que te sirva, {name}. ¿Me escribes 2 líneas de lo que cambió? Me ayudaría para enseñárselo a otros dueños.'
    },
    referral: {
      label: '2. Then ask for the referral',
      en: "One more thing: who's one other owner you know who'd want this?",
      es: 'Una cosa más: ¿a qué otro dueño conoces que le serviría esto?'
    },
    replyUpwork: {
      label: 'If it is an Upwork client',
      en: "Thanks {name}, glad the video helped. Happy to answer everything on a quick 15-minute call here on Upwork, and I'll send an exact fixed price right after. I can do {slot1} PT or {slot2} PT. Does either work?",
      es: 'Gracias {name}, qué bueno que te sirvió el video. Con gusto vemos todo en una llamada rápida de 15 minutos aquí por Upwork y te mando precio fijo al terminar. Puedo {slot1} PT o {slot2} PT. ¿Te funciona alguno?'
    },
    replyLocal: {
      label: 'If it is a local owner or someone you know',
      en: 'Thanks for getting back to me, {name}. Easiest is a quick 15-minute call. I can do {slot1} or {slot2}. Which works?',
      es: 'Gracias por contestar, {name}. Lo más fácil es una llamada rápida de 15 minutos. Puedo {slot1} o {slot2}. ¿Cuál te queda?'
    },
    nudge: {
      label: 'Not yet? Send this once, 2 days from now',
      en: "No worries if you're slammed, {name}. Still happy to set it up whenever you're ready.",
      es: 'No te preocupes si andas a las carreras, {name}. Cuando quieras te lo instalo.'
    }
  };

  /* ---------- Step builders ---------- */
  const check = (k) => ({
    id: `${k}-check`,
    title: 'Check for replies',
    mins: 5,
    where: 'Phone',
    why: 'The first person to answer usually wins the job.',
    todo: [
      'Open your Upwork messages, your Gmail and your texts.',
      'Someone answered? Tap <b>Someone replied</b> below and follow those steps first.',
      'Nothing yet? Tap Done.'
    ],
    link: { label: 'Open Upwork messages', href: 'https://www.upwork.com/ab/messages/rooms/' }
  });

  const record = (k, pack, note, n = 5, kind = 'short ') => ({
    id: `${k}-record`,
    title: `Record ${n} ${kind}videos`,
    mins: n * 9,
    where: 'Computer',
    note,
    from: 'Koerner, Saraev',
    why: 'A 2-minute video about their own business is what gets an answer.',
    todo: [
      `On your computer, open our OpenBot chat and download the video pack. ${pack} Unzip it and open <b>index.html</b>.`,
      'Open deck 1. Press <b>F11</b> for full screen. Start Loom with your face in the corner.',
      'Read the script out loud. Press the right arrow key at each [→].',
      `Stop the recording and copy the Loom link. Do the same for decks 2 to ${n}.`
    ],
    tip: 'Keep this page open on your phone next to you. One take each. Sent beats perfect.',
    link: { label: 'Open Loom', href: 'https://www.loom.com/' }
  });

  const send = (k, n = 5, kind = '') => ({
    id: `${k}-send`,
    title: `Send the ${n} ${kind}videos`,
    mins: 15,
    where: 'Computer',
    from: 'Saraev',
    why: 'A video that is not sent cannot get you a client.',
    todo: [
      `Paste the ${n} Loom links into our OpenBot chat, in order.`,
      'Upwork jobs: read my proposal, then type <b>send</b>. I submit it with your video.',
      'Local shops: I answer in our OpenBot chat with one message per shop and where it goes: a Gmail draft or their contact form.',
      'Before each send, check the video matches the business.'
    ],
    link: { label: 'Open Gmail drafts', href: 'https://mail.google.com/mail/u/0/#drafts' },
    adds: { videos: n }
  });

  const walk = (k, n) => ({
    id: `${k}-walk`,
    title: `Walk into ${n} shops near you`,
    mins: n * 10,
    where: 'In person',
    from: 'Blackman',
    why: 'Owners say yes to a face much faster than to an email.',
    todo: [
      'Go now, before shops close. Pick ones with a front door: auto repair, tire shop, barber, salon, pet groomer.',
      'Ask: "Is the owner or manager around?"',
      'Say the script. It is 20 seconds.',
      'They say yes: get their first name and best number, then type it into our OpenBot chat. I plan the build.',
      'Owner not in: ask when they are back and go to the next shop.'
    ],
    scripts: [T.walkIn, T.dm],
    tip: 'Skip chains. Skip dentists, HVAC, plumbing, roofing, electrical and lawyers.',
    adds: { shops: n }
  });

  const DAYS = [
    {
      d: '2026-11-28', name: 'Sat Nov 28', short: 'Sat', setup: true,
      steps: [
        { id: 'sat0-profile', title: 'Upwork profile live and verified', preset: true },
        { id: 'sat0-portfolio', title: 'Portfolio uploaded', preset: true },
        { id: 'sat0-offers', title: 'Two offers live on Upwork', preset: true },
        { id: 'sat0-proposal', title: 'First proposal sent', preset: true }
      ]
    },
    { d: '2026-11-29', name: 'Sun Nov 29', short: 'Sun', off: true, steps: [] },
    {
      d: '2026-11-30', name: 'Mon Nov 30', short: 'Mon', stop: true,
      steps: [
        record('mon', 'I post it at 3:30 PM as a zip. Upwork jobs come first because new jobs fill up fast.'),
        send('mon'),
        {
          id: 'mon-warm',
          title: 'Text 3 people you know',
          mins: 10,
          from: 'Herk',
          why: 'Most first clients come from people who already trust you.',
          todo: [
            'Pick 3 people from your list. It is <b>7-day-warm-plan.md</b> in our OpenBot chat. Business owners first.',
            'Type their first name in the box below. Tap Copy.',
            'Paste it into a text to them and send. Do this for all 3.',
            'Do not pitch. Ask, then listen.'
          ],
          scripts: [T.warmOwner, T.warmIntro],
          adds: { texts: 3 }
        },
        record('monb', 'This one is <b>first-batch-nov29.zip</b>, already in our OpenBot chat.', 'Skip deck 5 (garage door). It has a generic name, is open 24 hours and has no website, so it may be a call center. Record decks 1 to 4 only.', 4, 'local shop '),
        send('monb', 4, 'local shop '),
        {
          id: 'mon-tax',
          carry: true,
          title: 'Add your tax info on Upwork',
          mins: 10,
          why: 'Upwork needs it before it can pay you.',
          todo: [
            'Open the Upwork tax page with the button below.',
            'Answer the security question, then fill in the W-9.',
            'Save.'
          ],
          link: { label: 'Open Upwork tax info', href: 'https://www.upwork.com/nx/tax/' }
        },
        {
          id: 'mon-names',
          carry: true,
          title: 'Send me 13 more names',
          mins: 10,
          from: 'Herk',
          why: 'Your list has 7 names. The plan needs 20.',
          todo: [
            'Think of church, family, contractors you have hired, places where you are a regular, and old coworkers. Nobody from your current job.',
            'Type each one in our OpenBot chat like this: <b>Mike, auto shop, gym buddy</b>.',
            'I rank them, so you know who to text first.'
          ]
        }
      ]
    },
    {
      d: '2026-12-01', name: 'Tue Dec 1', short: 'Tue',
      steps: [
        check('tue'),
        walk('tue', 5),
        record('tue', 'I post it at 3:30 PM as a zip.'),
        send('tue'),
        {
          id: 'tue-warm',
          title: 'Text 3 more people you know',
          mins: 10,
          from: 'Herk',
          why: 'Their exact words become your pitch tomorrow.',
          todo: [
            'Pick the next 3 people from your list.',
            'Type their first name in the box below. Tap Copy. Paste it into a text and send.',
            'When someone answers, ask: What eats your week? Who does it now? What happens when it slips?',
            'Write down their exact words.'
          ],
          scripts: [T.warmOwner, T.warmIntro],
          adds: { texts: 3 }
        },
        {
          id: 'tue-post',
          title: 'Post in one San Jose group',
          mins: 10,
          why: 'One post can reach hundreds of local owners.',
          todo: [
            'Tap the button below. It searches Facebook groups for San Jose small business. Join one.',
            'Read the group rules. If it bans offers, pick the next group.',
            'Tap Copy, paste the post and publish it as yourself.'
          ],
          scripts: [T.groupPost],
          link: { label: 'Search Facebook groups', href: 'https://www.facebook.com/search/groups/?q=san%20jose%20small%20business' }
        },
        {
          id: 'tue-fiverr',
          title: 'List yourself on Fiverr and Contra',
          mins: 30,
          bonus: true,
          why: 'Two more places where a buyer can find you while you sleep.',
          todo: [
            'Open <b>channel-kit.md</b> from our OpenBot chat.',
            'Fiverr: create a seller account, then paste the gig title, description and 3 packages.',
            'Contra: paste the headline, bio and services.'
          ]
        }
      ]
    },
    {
      d: '2026-12-02', name: 'Wed Dec 2', short: 'Wed', stop: true,
      steps: [
        check('wed'),
        record('wed', 'I post it at 3:30 PM as a zip.'),
        send('wed'),
        {
          id: 'wed-offer',
          title: 'Offer one free week',
          mins: 10,
          from: 'Herk, Blackman',
          why: 'Saying the price now means Saturday is not a surprise.',
          only: 'Only if someone told you a real headache. Nobody yet? Tap Does not apply.',
          todo: [
            'Pick the 1 person with the clearest problem.',
            'Type their first name in the box below. Tap Copy. Paste it into a text and send.',
            'They say yes? Type their first name and their headache into our OpenBot chat. I plan the build for Thursday.'
          ],
          scripts: [T.freeWeek]
        },
        {
          id: 'wed-numbers',
          title: 'Tell me your video numbers',
          mins: 5,
          why: 'The numbers show what to change for Thursday.',
          todo: [
            'Open Loom and look at the views on each video.',
            'Type the views and the number of replies into our OpenBot chat.',
            'I change the first line if few people watched, or the offer if they watched and did not answer.'
          ],
          link: { label: 'Open Loom', href: 'https://www.loom.com/' }
        }
      ]
    },
    {
      d: '2026-12-03', name: 'Thu Dec 3', short: 'Thu',
      steps: [
        check('thu'),
        walk('thu', 5),
        record('thu', 'I post it at 3:30 PM as a zip.'),
        send('thu'),
        {
          id: 'thu-follow',
          title: "Follow up on Monday's local videos",
          mins: 10,
          why: 'Most answers come after the second message.',
          todo: [
            "Open the messages you sent to Monday's local shops. Upwork jobs get no follow-up.",
            'For each shop that has not answered: type the name, tap Copy, paste and send.',
            'One follow-up each. No more.'
          ],
          scripts: [T.videoFollowUp]
        },
        {
          id: 'thu-build',
          title: 'Start the free week build',
          mins: 20,
          from: 'Herk',
          only: 'Only if someone said yes to the free week.',
          why: 'One small fix and one number to prove it worked.',
          todo: [
            'Type into our OpenBot chat who said yes and their headache, in their own words. First name only.',
            'I write the short plan text and the build list.',
            'You send the plan text. Then we build it.'
          ]
        }
      ]
    },
    {
      d: '2026-12-04', name: 'Fri Dec 4', short: 'Fri', stop: true,
      steps: [
        check('fri'),
        record('fri', 'I post it at 3:30 PM as a zip.'),
        send('fri'),
        {
          id: 'fri-live',
          title: 'Tell them it is live',
          mins: 5,
          from: 'Herk',
          only: 'Only if you built a free week for someone.',
          why: 'They have to use it today for Saturday to work.',
          todo: [
            'Type their first name in the box below. Tap Copy. Paste it into a text and send.',
            'Ask them for one number from before: missed calls a week, or how long a reply took. Type it into our OpenBot chat.'
          ],
          scripts: [T.live]
        }
      ]
    },
    {
      d: '2026-12-05', name: 'Sat Dec 5', short: 'Sat',
      steps: [
        check('sat'),
        record('sat', 'I post it at 10 AM as a zip.'),
        send('sat'),
        walk('sat', 10),
        {
          id: 'sat-feedback',
          title: 'Ask how the free week went',
          mins: 5,
          from: 'Herk',
          only: 'Only if you have a free week running.',
          why: 'You ask for money after they say it helped, not before.',
          todo: ['Type their first name in the box below. Tap Copy. Paste it into a text and send.', 'Wait for the answer before the next step.'],
          scripts: [T.feedback]
        },
        {
          id: 'sat-keep',
          title: 'Ask them to keep it for $99 a month',
          mins: 5,
          from: 'Herk, Blackman',
          only: 'Only after they say it helped.',
          after: 'sat-feedback',
          yes: true,
          why: 'This is the message that gets you client number 1.',
          todo: [
            'Type their first name in the box below. Tap Copy. Paste it into a text and send.',
            'They say yes? Tap <b>They said yes</b> below.'
          ],
          scripts: [T.keep]
        },
        {
          id: 'sat-review',
          title: 'Ask for a review, then a referral',
          mins: 5,
          from: 'Herk',
          only: 'Only after they agree to keep it.',
          after: 'sat-keep',
          why: 'A review and one intro make client number 2 easier.',
          todo: ['Type their first name, tap Copy on the review text, paste and send.', 'After they answer, send the referral text the same way.'],
          scripts: [T.review, T.referral]
        },
        {
          id: 'sat-wrap',
          title: 'Tell me what got answers',
          mins: 5,
          why: 'Next week we do more of what worked and drop the rest.',
          todo: [
            'Type into our OpenBot chat which got answers: videos, Upwork, texts or walk-ins.',
            'I write next week from that.'
          ]
        }
      ]
    }
  ];

  /* ---------- Steps for when someone answers ---------- */
  const REPLY = [
    {
      id: 'r-answer',
      title: 'Answer within 10 minutes',
      mins: 2,
      why: 'Speed is the one thing you can beat bigger shops on.',
      todo: ['Type their first name in the box below.', 'Tap Copy on the text that fits. The call times are filled in for you.', 'Paste it as your reply and send.'],
      scripts: [T.replyUpwork, T.replyLocal]
    },
    {
      id: 'r-call',
      title: 'On the call, ask these 5 questions',
      mins: 15,
      from: 'Brennan, Ramshaw',
      why: 'You listen. They tell you what to sell them.',
      todo: [
        'What is the most annoying part of this for you?',
        'What does it cost you when it slips?',
        'What do you use for it today?',
        'What does "done" look like to you?',
        'What is one new customer worth to you?'
      ],
      tip: 'Take notes. Do not pitch. If you record, ask first. Call is later? Tap Back to today at the top. Your place is saved.'
    },
    {
      id: 'r-plan',
      title: 'Send the plan the same day',
      mins: 10,
      from: 'Ramshaw',
      why: 'A clear plan on the same day is what turns a call into a paid job.',
      todo: [
        'Paste your call notes into our OpenBot chat.',
        'I write a one-page plan in their words, with the price and a first payment.',
        'You read it and send it. Upwork clients stay on Upwork.'
      ]
    },
    { id: 'r-result', title: 'Did they say yes?', result: true, scripts: [T.nudge] }
  ];

  const VIDEO_GOAL = DAYS.reduce((sum, day) => sum + day.steps.reduce((a, st) => a + ((st.adds && st.adds.videos) || 0), 0), 0);

  /* ---------- State ---------- */
  function blank() {
    return { done: {}, doneOn: {}, skip: {}, na: {}, lang: 'en', won: false, replies: 0, calls: 0, reply: null };
  }

  function clean(p) {
    const b = blank();
    if (!p || typeof p !== 'object') return b;
    ['done', 'doneOn', 'skip', 'na'].forEach((k) => {
      if (p[k] && typeof p[k] === 'object' && !Array.isArray(p[k])) b[k] = p[k];
    });
    b.lang = p.lang === 'es' ? 'es' : 'en';
    b.won = p.won === true;
    b.replies = Number.isInteger(p.replies) && p.replies > 0 ? p.replies : 0;
    b.calls = Number.isInteger(p.calls) && p.calls > 0 ? p.calls : 0;
    if (p.reply && Number.isInteger(p.reply.i) && p.reply.i >= 0 && p.reply.i < REPLY.length) {
      b.reply = { i: p.reply.i, max: Number.isInteger(p.reply.max) ? p.reply.max : p.reply.i };
    }
    return b;
  }

  function loadState() {
    try { return clean(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch (_) { return blank(); }
  }

  let state = loadState();
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {}
  };

  const cursor = {};        // day -> step index the user jumped to
  let replyOpen = false;    // reply steps are on screen
  let overtime = false;     // user chose to keep going after 6 PM
  let nameValue = '';

  /* ---------- Clock (Pacific Time) ---------- */
  const query = new URLSearchParams(location.search);

  function now() {
    const fd = query.get('date');
    const ft = query.get('time');
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(new Date());
    const get = (t) => (parts.find((p) => p.type === t) || {}).value || '';
    let iso = `${get('year')}-${get('month')}-${get('day')}`;
    let mins = (Number(get('hour')) % 24) * 60 + Number(get('minute'));
    if (/^\d{4}-\d{2}-\d{2}$/.test(fd || '')) iso = fd;
    if (/^\d{1,2}:\d{2}$/.test(ft || '')) {
      const [h, m] = ft.split(':').map(Number);
      mins = h * 60 + m;
    }
    return { iso, mins };
  }

  let clock = now();
  const LAST = DAYS[DAYS.length - 1];
  const dayFor = (iso) => DAYS.find((x) => x.d === iso) || (iso < DAYS[0].d ? DAYS[0] : LAST);
  let today = dayFor(clock.iso);
  let viewIso = today.d;
  let showOver = clock.iso > LAST.d;

  {
    const n = Number(query.get('step'));
    if (Number.isInteger(n) && n >= 1 && n <= today.steps.length) cursor[today.d] = n - 1;
    const r = Number(query.get('reply'));
    if (Number.isInteger(r) && r >= 1 && r <= REPLY.length) {
      state.reply = { i: r - 1, max: r - 1 };
      replyOpen = true;
    }
  }

  /* ---------- Helpers ---------- */
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const isDone = (s) => (s.id in state.done ? Boolean(state.done[s.id]) : Boolean(s.preset));
  const isNa = (s) => Boolean(state.na[s.id]) && !isDone(s);
  const isSkipped = (s) => Boolean(state.skip[s.id]) && !isDone(s) && !isNa(s);
  const isOpen = (s) => !isDone(s) && !isNa(s) && !isSkipped(s);

  // Today also shows one-off steps that were missed on an earlier day.
  function stepsFor(day) {
    if (day.d !== today.d || day.off || day.setup) return day.steps;
    const carried = [];
    DAYS.forEach((x) => {
      if (x.d >= day.d) return;
      x.steps.forEach((s) => {
        if (s.carry && (!isDone(s) || state.doneOn[s.id] === day.d)) carried.push(s);
      });
    });
    return carried.length ? day.steps.concat(carried) : day.steps;
  }

  function clearOldSkips() {
    DAYS.forEach((x) => { if (x.d < today.d) x.steps.forEach((st) => { delete state.skip[st.id]; }); });
  }
  clearOldSkips();

  const openIndex = (day) => stepsFor(day).findIndex(isOpen);
  const doneCount = (day) => stepsFor(day).filter(isDone).length;

  function currentIndex(day) {
    const c = cursor[day.d];
    if (Number.isInteger(c) && c >= 0 && c < stepsFor(day).length) return c;
    return openIndex(day);
  }

  function nextWorkDay(iso) {
    const i = DAYS.findIndex((x) => x.d === iso);
    for (let j = i + 1; j < DAYS.length; j++) if (!DAYS[j].off) return DAYS[j];
    return null;
  }

  function totals() {
    const t = { videos: 0, texts: 0, shops: 0 };
    DAYS.forEach((day) => day.steps.forEach((s) => {
      if (s.adds && isDone(s)) Object.keys(s.adds).forEach((k) => { t[k] += s.adds[k]; });
    }));
    return t;
  }

  function daysLeft() {
    const diff = Math.round((new Date('2026-12-05T12:00:00Z') - new Date(`${clock.iso}T12:00:00Z`)) / 86400000);
    if (diff > 1) return `${diff} days left`;
    if (diff === 1) return '1 day left';
    if (diff === 0) return 'Last day';
    return 'Week is over';
  }

  function fmtMins(m) {
    if (m < 60) return `about ${m} min`;
    const h = Math.floor(m / 60);
    const r = m % 60;
    return r ? `about ${h} h ${r} min` : `about ${h} h`;
  }

  /* Two call times he is really free: weekdays 5:30 PM, Saturday 11 AM, never Sunday. */
  const DOW_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const DOW_ES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

  function callSlots(lang) {
    const out = [];
    for (let n = 0; out.length < 2 && n < 9; n++) {
      const d = new Date(`${clock.iso}T12:00:00Z`);
      d.setUTCDate(d.getUTCDate() + n);
      const w = d.getUTCDay();
      if (w === 0) continue;
      const sat = w === 6;
      const start = sat ? 660 : 1050;
      if (n === 0 && clock.mins > start - 30) continue;
      const time = sat ? '11:00 AM' : '5:30 PM';
      if (lang === 'es') out.push(`${n === 0 ? 'hoy' : n === 1 ? 'mañana' : `el ${DOW_ES[w]}`} a las ${time}`);
      else out.push(`${n === 0 ? 'today' : n === 1 ? 'tomorrow' : DOW_EN[w]} at ${time}`);
    }
    return out;
  }

  /* ---------- Toast ---------- */
  const toastEl = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  const toastUndo = document.getElementById('toastUndo');
  let toastTimer = null;
  let undoFn = null;

  function toast(msg, onUndo, label) {
    toastText.textContent = msg;
    undoFn = onUndo || null;
    toastUndo.textContent = label || 'Undo';
    toastUndo.hidden = !undoFn;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; undoFn = null; }, onUndo ? 5000 : 2400);
  }

  toastUndo.addEventListener('click', () => {
    const fn = undoFn;
    undoFn = null;
    toastEl.hidden = true;
    if (fn) fn();
  });

  /* ---------- Texts to copy ---------- */
  function scriptText(sc) {
    const lang = sc[state.lang] ? state.lang : 'en';
    const slots = callSlots(lang);
    let raw = sc[lang].replace(/\{slot1\}/g, slots[0] || '').replace(/\{slot2\}/g, slots[1] || '');
    const name = nameValue.trim();
    if (name) raw = raw.replace(/\{name\}/g, name);
    return raw;
  }

  function scriptHtml(sc) {
    return esc(scriptText(sc)).replace(/\{name\}/g, '<mark>their name</mark>');
  }

  function scriptsBlock(step) {
    if (!step.scripts || !step.scripts.length) return '';
    const needsName = step.scripts.some((sc) => /\{name\}/.test(sc.en));
    return `
      <div class="scripts">
        <div class="script-tools">
          ${needsName ? `<label class="name-field"><span>Their first name</span><input type="text" id="nameInput" value="${esc(nameValue)}" maxlength="40" autocomplete="off" autocapitalize="words" placeholder="Type it here"></label>` : '<span></span>'}
          <div class="lang" role="group" aria-label="Language of the text">
            <button type="button" data-lang="en" class="${state.lang === 'en' ? 'is-on' : ''}" aria-pressed="${state.lang === 'en'}">English</button>
            <button type="button" data-lang="es" class="${state.lang === 'es' ? 'is-on' : ''}" aria-pressed="${state.lang === 'es'}">Español</button>
          </div>
        </div>
        ${step.scripts.map((sc, i) => `
          <div class="script">
            <p class="script__label">${esc(sc.label)}</p>
            <p class="script__text" data-script="${i}">${scriptHtml(sc)}</p>
            <button type="button" class="btn-copy" data-copy="${i}">Copy this text</button>
          </div>`).join('')}
      </div>`;
  }

  function refreshScripts(step) {
    document.querySelectorAll('[data-script]').forEach((el) => {
      const sc = step.scripts[Number(el.dataset.script)];
      if (sc) el.innerHTML = scriptHtml(sc);
    });
  }

  /* ---------- Renderers ---------- */
  function segs(steps, idx, doneFn) {
    return `<div class="segs" aria-hidden="true">${steps.map((s, i) => {
      const cls = doneFn(s) ? 'is-done' : i === idx ? 'is-now' : isNa(s) ? 'is-na' : isSkipped(s) ? 'is-skip' : '';
      return `<span class="${cls}"></span>`;
    }).join('')}</div>`;
  }

  function stepBody(step) {
    return `
      ${step.why ? `<p class="why">${esc(step.why)}</p>` : ''}
      ${step.only ? `<p class="only">${esc(step.only)}</p>` : ''}
      ${step.note ? `<p class="only">${esc(step.note)}</p>` : ''}
      ${step.todo ? `<ol class="todo">${step.todo.map((t) => `<li>${t}</li>`).join('')}</ol>` : ''}
      ${scriptsBlock(step)}
      ${step.tip ? `<p class="tip">${esc(step.tip)}</p>` : ''}
      ${step.link ? `<a class="btn-link" href="${step.link.href}" target="_blank" rel="noopener">${esc(step.link.label)}<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5h6.5V10M12.5 3.5L4 12"/></svg></a>` : ''}
      ${step.from ? `<p class="from">Method from ${esc(step.from)}</p>` : ''}`;
  }

  function eyebrow(i, n, step) {
    return `Step ${i + 1} of ${n}${step.mins ? ` · ${fmtMins(step.mins)}` : ''}${step.where ? ` · ${esc(step.where)}` : ''}`;
  }

  function renderTop() {
    const day = dayFor(viewIso);
    let block = 'From 4 PM';
    if (day.off) block = 'Day off';
    else if (day.setup) block = 'Setup day';
    else if (day.stop) block = '4 to 6 PM';
    else if (day.short === 'Sat') block = 'Open day';
    document.getElementById('topMeta').textContent = showOver ? 'Nov 28 to Dec 5 · Week is over' : `${day.name} · ${block} · ${daysLeft()}`;

    const pill = document.getElementById('goalPill');
    pill.textContent = state.won ? 'Client won' : '0 of 1 client';
    pill.classList.toggle('is-won', state.won);
  }

  const pastStop = () => viewIso === today.d && today.stop && clock.mins >= 1080 && !overtime && !showOver;

  function renderStrip() {
    const el = document.getElementById('strip');
    const day = dayFor(viewIso);
    let html = '';
    if (showOver || replyOpen) {
      html = '';
    } else if (clock.iso > LAST.d) {
      html = `<div class="strip"><span>The week is over. You are looking back at ${esc(day.name)}.</span><button type="button" class="strip__btn" data-act="today">Close</button></div>`;
    } else if (viewIso !== today.d) {
      html = `<div class="strip"><span>You are looking at ${esc(day.name)}.</span><button type="button" class="strip__btn" data-act="today">Back to today</button></div>`;
    } else if (today.stop && openIndex(today) !== -1 && clock.mins >= 900 && clock.mins < 1080) {
      const left = 1080 - clock.mins;
      const h = Math.floor(left / 60);
      const m = left % 60;
      html = `<div class="strip is-warn"><span>Stop at 6 PM for your shift. ${h ? `${h} h ` : ''}${m} min left.</span></div>`;
    }
    el.innerHTML = html;
  }

  function nextDayButton(day) {
    const nxt = nextWorkDay(day.d);
    return nxt ? `<button type="button" class="btn-secondary" data-act="view" data-day="${nxt.d}">See ${esc(nxt.short)}'s steps</button>` : '';
  }

  function renderRunner() {
    const el = document.getElementById('runner');

    if (replyOpen && state.reply) {
      el.innerHTML = replyCard();
      return;
    }

    if (showOver) {
      el.innerHTML = `
        <article class="card card--rest">
          <p class="eyebrow">Nov 28 to Dec 5</p>
          <h2 class="step-title" id="stepTitle" tabindex="-1">${state.won ? 'Week done. Client number 1 is in.' : 'The 7 days are over.'}</h2>
          <p class="why">Type into our OpenBot chat what got answers: videos, Upwork, texts or walk-ins. I build next week from that.</p>
          <div class="actions actions--static"><button type="button" class="btn-secondary" data-act="view" data-day="${LAST.d}">Look back at Sat Dec 5</button></div>
        </article>`;
      return;
    }

    const day = dayFor(viewIso);
    const steps = stepsFor(day);

    if (day.off) {
      const nxt = nextWorkDay(day.d);
      el.innerHTML = `
        <article class="card card--rest">
          <p class="eyebrow">${esc(day.name)}</p>
          <h2 class="step-title" id="stepTitle" tabindex="-1">Day off. Nothing to do.</h2>
          <p class="why">Sunday stays clear. ${nxt ? `Your next step is ${esc(nxt.name)} at 4 PM.` : ''}</p>
          <div class="actions actions--static">${nextDayButton(day)}</div>
        </article>`;
      return;
    }

    if (pastStop() && openIndex(day) !== -1) {
      el.innerHTML = `
        <article class="card card--rest">
          ${segs(steps, -1, isDone)}
          <p class="eyebrow">${esc(day.name)} · ${doneCount(day)} of ${steps.length} done</p>
          <h2 class="step-title" id="stepTitle" tabindex="-1">It is past 6 PM. Stop here.</h2>
          <p class="why">Your shift comes first. Tomorrow has its own steps.</p>
          <div class="actions actions--static">
            ${nextDayButton(day)}
            <button type="button" class="btn-quiet" data-act="overtime">Show today's steps anyway</button>
          </div>
        </article>`;
      return;
    }

    const idx = currentIndex(day);

    if (idx === -1) {
      const skipped = steps.filter(isSkipped);
      const nxt = nextWorkDay(day.d);
      el.innerHTML = `
        <article class="card card--rest">
          ${segs(steps, -1, isDone)}
          <p class="eyebrow">${esc(day.name)} · ${doneCount(day)} of ${steps.length} done</p>
          <h2 class="step-title" id="stepTitle" tabindex="-1">${skipped.length ? 'Almost done for today.' : 'Done for today.'}</h2>
          ${skipped.length ? `<p class="why">You skipped ${skipped.length === 1 ? 'this one' : 'these'}. Tap to do it now:</p><div class="skipped">${skipped.map((s) => `<button type="button" class="chip" data-act="jump" data-i="${steps.indexOf(s)}">${esc(s.title)}</button>`).join('')}</div>` : ''}
          ${nxt ? `<p class="why">Next: ${esc(nxt.name)}${nxt.short === 'Sat' ? ' at 10 AM' : ' at 4 PM'}.</p>
          <div class="actions actions--static">${nextDayButton(day)}</div>` : '<p class="why">That was the last day of the week.</p>'}
        </article>`;
      return;
    }

    const step = steps[idx];
    const done = isDone(step);
    const last = idx === steps.length - 1;
    const canWin = Boolean(step.yes) && !state.won;
    let side = '<button type="button" class="btn-quiet" data-act="skip">Skip for now</button>';
    if (done) side = '<button type="button" class="btn-quiet" data-act="undone">Mark not done</button>';
    else if (step.only) side = '<button type="button" class="btn-quiet" data-act="skip">Still waiting</button><button type="button" class="btn-quiet" data-act="na">Does not apply</button>';
    let mainLabel = last ? 'Done. Finish today' : 'Done. Next step';
    if (done) mainLabel = last ? 'Close this step' : 'Next step';
    else if (canWin) mainLabel = 'Sent it. Next step';

    el.innerHTML = `
      <article class="card">
        ${segs(steps, idx, isDone)}
        <p class="eyebrow">${eyebrow(idx, steps.length, step)}${step.bonus ? ' <span class="tag">Bonus</span>' : ''}${done ? ' <span class="tag tag--ok">Done</span>' : ''}</p>
        <h2 class="step-title" id="stepTitle" tabindex="-1">${esc(step.title)}</h2>
        ${stepBody(step)}
        <div class="actions">
          ${canWin ? '<button type="button" class="btn-primary" data-act="won-step">They said yes. Client won</button>' : ''}
          <button type="button" class="${canWin ? 'btn-secondary' : 'btn-primary'}" data-act="${done ? 'next' : 'done'}">${mainLabel}</button>
          <div class="actions__row">
            <button type="button" class="btn-quiet" data-act="back" ${idx === 0 ? 'disabled' : ''}>Back</button>
            ${side}
          </div>
        </div>
      </article>`;
  }

  function replyCard() {
    const i = state.reply.i;
    const step = REPLY[i];
    const head = `
      <div class="reply-head">
        <span class="reply-head__label">Someone replied</span>
        <button type="button" class="link-btn" data-act="reply-close">Back to today</button>
      </div>
      ${segs(REPLY, i, (s) => REPLY.indexOf(s) < i)}
      <p class="eyebrow">${eyebrow(i, REPLY.length, step)}</p>
      <h2 class="step-title" id="stepTitle" tabindex="-1">${esc(step.title)}</h2>`;

    if (step.result) {
      return `
        <article class="card card--reply">
          ${head}
          <p class="why">Paying means they agreed to a price. A free week is a start, not a client yet.</p>
          <ol class="todo">
            <li>Paying: tap the blue button.</li>
            <li>Free week: type their first name and their headache into our OpenBot chat. I plan the build.</li>
            <li>Not yet: send the text below once, 2 days from now. Then move on.</li>
          </ol>
          ${scriptsBlock(step)}
          <div class="actions actions--static">
            <button type="button" class="btn-primary" data-act="won">Yes, they are paying</button>
            <button type="button" class="btn-secondary" data-act="reply-free">Yes, to a free week</button>
            <button type="button" class="btn-secondary" data-act="reply-notyet">Not yet</button>
            <div class="actions__row"><button type="button" class="btn-quiet" data-act="reply-back">Back</button><span></span></div>
          </div>
        </article>`;
    }

    return `
      <article class="card card--reply">
        ${head}
        ${stepBody(step)}
        <div class="actions">
          <button type="button" class="btn-primary" data-act="reply-next">Done. Next step</button>
          <div class="actions__row">
            <button type="button" class="btn-quiet" data-act="reply-back" ${i === 0 ? 'disabled' : ''}>Back</button>
            <span></span>
          </div>
        </div>
      </article>`;
  }

  function renderReplyEntry() {
    const el = document.getElementById('replyEntry');
    const day = dayFor(viewIso);
    if (replyOpen || ((day.setup || day.off) && !showOver)) { el.innerHTML = ''; return; }
    const won = state.won ? `
      <div class="reply-entry is-won">
        <div><p class="reply-entry__title">Client number 1 is in.</p><p class="reply-entry__sub">Keep the steps going for number 2.</p></div>
        <button type="button" class="btn-secondary" data-act="unwon">Undo</button>
      </div>` : '';
    const entry = state.reply ? `
      <div class="reply-entry">
        <div><p class="reply-entry__title">Reply steps: step ${state.reply.i + 1} of ${REPLY.length}</p><p class="reply-entry__sub">Your place is saved. <button type="button" class="link-btn link-btn--inline" data-act="reply-open">Someone else replied</button></p></div>
        <button type="button" class="btn-secondary" data-act="reply-resume">Continue</button>
      </div>` : `
      <div class="reply-entry">
        <div><p class="reply-entry__title">Someone replied?</p><p class="reply-entry__sub">Stop and do these 4 steps first.</p></div>
        <button type="button" class="btn-secondary" data-act="reply-open">Start</button>
      </div>`;
    el.innerHTML = won + entry;
  }

  function renderIndex() {
    const day = dayFor(viewIso);
    const steps = stepsFor(day);
    const fold = document.getElementById('foldToday');
    fold.hidden = day.off || replyOpen || showOver;
    document.getElementById('foldTodayLabel').textContent = viewIso === today.d ? 'All steps for today' : `All steps for ${day.name}`;
    document.getElementById('foldTodayCount').textContent = `${doneCount(day)} of ${steps.length}`;
    const idx = currentIndex(day);
    document.getElementById('stepIndex').innerHTML = steps.map((s, i) => `
      <li>
        <button type="button" class="index-row${isDone(s) ? ' is-done' : ''}${i === idx ? ' is-now' : ''}" data-act="jump" data-i="${i}">
          <span class="index-row__mark" aria-hidden="true">${isDone(s) ? '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"/></svg>' : i + 1}</span>
          <span class="index-row__title">${esc(s.title)}</span>
          <span class="index-row__state">${isDone(s) ? 'Done' : isNa(s) ? 'Not needed' : isSkipped(s) ? 'Skipped' : s.mins ? `${s.mins} min` : ''}</span>
        </button>
      </li>`).join('');
  }

  function renderWeek() {
    const t = totals();
    let total = 0;
    let done = 0;
    document.getElementById('weekList').innerHTML = DAYS.map((day) => {
      const d = day.steps.filter(isDone).length;
      total += day.steps.length;
      done += d;
      return `
        <button type="button" class="week-row${day.d === viewIso ? ' is-view' : ''}${day.off ? ' is-off' : ''}" data-act="view" data-day="${day.d}">
          <span class="week-row__name">${esc(day.name)}${day.d === today.d && !showOver ? ' <span class="tag">Today</span>' : ''}</span>
          <span class="week-row__note">${day.off ? 'Day off' : day.setup ? 'Setup' : day.stop ? 'Stop at 6 PM' : ''}</span>
          <span class="week-row__count">${day.off ? 'Off' : `${d} of ${day.steps.length}`}</span>
        </button>`;
    }).join('');
    document.getElementById('foldWeekCount').textContent = `${done} of ${total} steps`;
    document.getElementById('stats').innerHTML = `
      <div><dt>Videos sent</dt><dd>${t.videos}<small> / ${VIDEO_GOAL}</small></dd></div>
      <div><dt>People texted</dt><dd>${t.texts}</dd></div>
      <div><dt>Shops visited</dt><dd>${t.shops}</dd></div>
      <div><dt>Replies</dt><dd>${state.replies}</dd></div>
      <div><dt>Calls</dt><dd>${state.calls}</dd></div>`;
  }

  function renderAll(focus) {
    renderTop();
    renderStrip();
    renderRunner();
    renderReplyEntry();
    renderIndex();
    renderWeek();
    if (focus) {
      const h = document.getElementById('stepTitle');
      window.scrollTo({ top: 0 });
      if (h) h.focus({ preventScroll: true });
    }
  }

  /* ---------- Actions ---------- */
  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    ta.remove();
  }

  function copy(text, btn) {
    if (/\{name\}/.test(text)) {
      const input = document.getElementById('nameInput');
      if (input) {
        input.classList.add('is-missing');
        input.focus();
      }
      toast('Type their first name first.', () => copy(text.replace(/,? \{name\}/g, ''), btn), "I don't know it");
      return;
    }
    const finish = () => {
      btn.textContent = 'Copied. Now paste it';
      btn.classList.add('is-copied');
      setTimeout(() => { btn.textContent = 'Copy this text'; btn.classList.remove('is-copied'); }, 2000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(finish, () => { legacyCopy(text); finish(); });
    } else {
      legacyCopy(text);
      finish();
    }
  }

  function activeStep() {
    if (replyOpen && state.reply) return REPLY[state.reply.i];
    const day = dayFor(viewIso);
    const idx = currentIndex(day);
    return idx === -1 ? null : stepsFor(day)[idx];
  }

  function markDone(step) {
    state.done[step.id] = true;
    state.doneOn[step.id] = today.d;
    delete state.skip[step.id];
    delete state.na[step.id];
  }

  // After a step is settled, go to the next open step below it, else the first open one.
  function advance(day, idx) {
    const steps = stepsFor(day);
    let n = -1;
    for (let i = idx + 1; i < steps.length; i++) if (isOpen(steps[i])) { n = i; break; }
    if (n === -1) delete cursor[day.d]; else cursor[day.d] = n;
    nameValue = '';
  }

  function closeReply() {
    state.reply = null;
    replyOpen = false;
    nameValue = '';
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const act = btn.dataset.act;
    const day = dayFor(viewIso);
    const steps = stepsFor(day);
    const idx = currentIndex(day);

    if (btn.dataset.lang) {
      state.lang = btn.dataset.lang;
      save();
      const step = activeStep();
      document.querySelectorAll('.lang button').forEach((b) => {
        b.classList.toggle('is-on', b.dataset.lang === state.lang);
        b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang));
      });
      if (step && step.scripts) refreshScripts(step);
      return;
    }

    if (btn.dataset.copy !== undefined) {
      const step = activeStep();
      const sc = step && step.scripts && step.scripts[Number(btn.dataset.copy)];
      if (sc) copy(scriptText(sc), btn);
      return;
    }

    if (btn.id === 'btnExport') {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `first-client-backup-${clock.iso}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast('Backup saved to your downloads.');
      return;
    }

    if (btn.id === 'btnImport') {
      document.getElementById('importFile').click();
      return;
    }

    if (!act) return;

    switch (act) {
      case 'done': {
        markDone(steps[idx]);
        advance(day, idx);
        save();
        renderAll(true);
        break;
      }
      case 'won-step': {
        markDone(steps[idx]);
        state.won = true;
        advance(day, idx);
        save();
        renderAll(true);
        toast('Client number 1. Marked as won.', () => { state.won = false; save(); renderAll(false); });
        break;
      }
      case 'next': {
        const n = idx + 1;
        if (n < steps.length) cursor[day.d] = n; else delete cursor[day.d];
        nameValue = '';
        renderAll(true);
        break;
      }
      case 'undone': {
        const step = steps[idx];
        state.done[step.id] = false;
        delete state.doneOn[step.id];
        save();
        renderAll(false);
        break;
      }
      case 'skip': {
        const step = steps[idx];
        state.skip[step.id] = true;
        advance(day, idx);
        save();
        renderAll(true);
        toast('Skipped. It comes back at the end of today.', () => {
          delete state.skip[step.id];
          save();
          renderAll(true);
        });
        break;
      }
      case 'na': {
        const step = steps[idx];
        const marked = [step.id];
        state.na[step.id] = true;
        steps.forEach((s) => {
          if (s.after && state.na[s.after] && !isDone(s) && !state.na[s.id]) {
            state.na[s.id] = true;
            marked.push(s.id);
          }
        });
        advance(day, idx);
        save();
        renderAll(true);
        toast('Marked as not needed.', () => {
          marked.forEach((id) => { delete state.na[id]; });
          save();
          renderAll(true);
        });
        break;
      }
      case 'back': {
        if (idx > 0) { cursor[day.d] = idx - 1; nameValue = ''; renderAll(true); }
        break;
      }
      case 'jump': {
        cursor[day.d] = Number(btn.dataset.i);
        nameValue = '';
        if (day.d === today.d) overtime = true;
        document.getElementById('foldToday').open = false;
        renderAll(true);
        break;
      }
      case 'view': {
        viewIso = btn.dataset.day;
        showOver = false;
        replyOpen = false;
        nameValue = '';
        document.getElementById('foldWeek').open = false;
        renderAll(true);
        break;
      }
      case 'today': {
        viewIso = today.d;
        showOver = clock.iso > LAST.d;
        nameValue = '';
        renderAll(true);
        break;
      }
      case 'overtime': {
        overtime = true;
        renderAll(true);
        break;
      }
      case 'reply-open': {
        state.reply = { i: 0, max: 0 };
        replyOpen = true;
        nameValue = '';
        save();
        renderAll(true);
        break;
      }
      case 'reply-resume': {
        replyOpen = true;
        nameValue = '';
        renderAll(true);
        break;
      }
      case 'reply-close': {
        replyOpen = false;
        nameValue = '';
        renderAll(true);
        break;
      }
      case 'reply-back': {
        if (state.reply && state.reply.i > 0) { state.reply.i -= 1; save(); renderAll(true); }
        break;
      }
      case 'reply-next': {
        if (!state.reply) break;
        const r = state.reply;
        if (r.i >= r.max) {
          if (r.i === 0) state.replies += 1;
          if (r.i === 1) state.calls += 1;
          r.max = r.i + 1;
        }
        r.i += 1;
        nameValue = '';
        save();
        renderAll(true);
        break;
      }
      case 'won': {
        state.won = true;
        closeReply();
        save();
        renderAll(true);
        toast('Client number 1. Marked as won.', () => { state.won = false; save(); renderAll(false); });
        break;
      }
      case 'unwon': {
        state.won = false;
        save();
        renderAll(false);
        break;
      }
      case 'reply-free': {
        closeReply();
        save();
        renderAll(true);
        toast('Saved. Free week noted.');
        break;
      }
      case 'reply-notyet': {
        closeReply();
        save();
        renderAll(true);
        toast('Saved. Back to your steps.');
        break;
      }
      default:
        break;
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'nameInput') {
      nameValue = e.target.value;
      e.target.classList.remove('is-missing');
      const step = activeStep();
      if (step && step.scripts) refreshScripts(step);
    }
  });

  document.getElementById('importFile').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const p = JSON.parse(String(reader.result));
        if (!p || typeof p !== 'object' || !p.done || typeof p.done !== 'object' || Array.isArray(p.done)) throw new Error('bad');
        state = clean(p);
        replyOpen = false;
        save();
        renderAll(true);
        toast('Backup loaded.');
      } catch (_) {
        toast('That file is not a backup from this page.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  renderAll(false);

  setInterval(() => {
    const next = now();
    const changed = next.iso !== clock.iso;
    clock = next;
    if (changed) {
      const was = today.d;
      today = dayFor(clock.iso);
      overtime = false;
      showOver = clock.iso > LAST.d;
      clearOldSkips();
      if (viewIso === was) viewIso = today.d;
      renderAll(false);
    } else {
      renderTop();
      renderStrip();
      const title = document.getElementById('stepTitle');
      const typing = document.activeElement && document.activeElement.id === 'nameInput';
      if (pastStop() && !typing && title && !/past 6 PM/.test(title.textContent) && !replyOpen) renderAll(false);
    }
  }, 60000);
})();
