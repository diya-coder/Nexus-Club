/* Nexus Club — script.js */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------- Translations ---------- */
  const T = {
    en: {
      _title: 'Nexus Club | Science • Language • Beyond',
      _desc: 'Nexus Club is a university student club that brings together English and science through courses, workshops, meetings and scientific trips. Open to all students.',
      skip: 'Skip to content',
      nav_home: 'Home', nav_about: 'About', nav_goals: 'Our Goals', nav_activities: 'Activities', nav_join: 'Join Us',
      hero_title: 'Where Science Meets Language, and Ideas Go Beyond.',
      hero_desc: 'Explore science, develop your language, and discover new possibilities with Nexus Club.',
      hero_btn1: 'Discover the Club', hero_btn2: 'Join Us',
      about_title: 'Who We Are',
      about_p1: 'Nexus Club is a scientific, cultural, and linguistic student club that brings together English and science.',
      about_p2: 'Our goal is to develop scientific English and connect it with different academic disciplines.',
      about_p3: 'We organize courses, workshops, meetings, and scientific trips.',
      about_p4: 'Our club is open to all university students, regardless of their major or English proficiency level.',
      about_p5: 'In short, we learn, discover, and grow together. ❤️',
      c_science: 'Science', c_language: 'Language', c_discovery: 'Discovery', c_community: 'Community',
      goals_title: 'What We Aim For',
      g1_t: 'Developing Scientific English', g1_d: 'Build the vocabulary and confidence to read, write and speak about science in English.',
      g2_t: 'Connecting English with Disciplines', g2_d: 'Link language learning to the fields students study every day.',
      g3_t: 'Courses and Workshops', g3_d: 'Organize practical sessions where students learn by doing.',
      g4_t: 'Curiosity and Discovery', g4_d: 'Encourage students to ask questions and explore the world of science.',
      g5_t: 'An Inclusive Community', g5_d: 'A welcoming space for students from every major and every level.',
      act_title: 'Explore Our Activities',
      a1_t: 'Scientific Workshops', a1_d: 'Interactive workshops exploring scientific topics.',
      a2_t: 'English Courses', a2_d: 'Developing English communication and scientific vocabulary.',
      a3_t: 'Scientific Meetings', a3_d: 'Bringing students together to exchange knowledge and ideas.',
      a4_t: 'Scientific Trips', a4_d: 'Discovering science beyond the classroom.',
      join_title: 'Be Part of Nexus',
      join_desc: 'Your journey of learning and discovery starts here. Join a community that believes in knowledge, creativity, and growth.',
      join_btn: 'Join Our Community',
      foot_desc: 'A scientific, cultural and linguistic student club bringing together English and science.',
      foot_nav: 'Explore', foot_follow: 'Follow us', foot_rights: 'All rights reserved.',
      team_title: 'Meet Our Leadership',
      t1_name: 'Larbi Laouamer', t1_role: 'Club President', t1_alt: 'Portrait of Larbi Laouamer, Club President',
      t2_name: 'Abderrahmane Guedda', t2_role: 'Vice President', t2_alt: 'Portrait of Abderrahmane Guedda, Vice President',
      modal_close: 'Close',
      modal_title: 'One step to join the Nexus family!',
      modal_text: 'To complete your request to join the club, please send a clear photo of one of the following documents:',
      modal_li1: 'A school certificate.', modal_li2: 'A university registration certificate.',
      modal_note: "Please send the document to the official administrator's Instagram account to complete the registration.",
      modal_btn: 'Got it, go to Instagram'
    },
    ar: {
      _title: 'نادي نيكسوس | العلم • اللغة • وما بعدهما',
      _desc: 'نادي نيكسوس نادٍ طلابي جامعي يجمع بين اللغة الإنجليزية والعلوم من خلال الدورات وورشات العمل واللقاءات والرحلات العلمية. مفتوح لجميع الطلبة.',
      skip: 'انتقل إلى المحتوى',
      nav_home: 'الرئيسية', nav_about: 'من نحن', nav_goals: 'أهدافنا', nav_activities: 'أنشطتنا', nav_join: 'انضم إلينا',
      hero_title: 'حيث يلتقي العلم باللغة، وتنطلق الأفكار إلى ما هو أبعد.',
      hero_desc: 'اكتشف العلوم، وطوّر لغتك، واستكشف آفاقًا جديدة مع نادي نيكسوس.',
      hero_btn1: 'اكتشف النادي', hero_btn2: 'انضم إلينا',
      about_title: 'من نحن',
      about_p1: 'نادي نيكسوس نادٍ طلابي علمي وثقافي ولغوي، يجمع بين اللغة الإنجليزية والعلوم.',
      about_p2: 'هدفنا تطوير اللغة الإنجليزية العلمية وربطها بمختلف التخصصات الأكاديمية.',
      about_p3: 'ننظّم دورات وورشات عمل ولقاءات ورحلات علمية.',
      about_p4: 'نادينا مفتوح لجميع طلبة الجامعة، مهما كان تخصصهم أو مستواهم في اللغة الإنجليزية.',
      about_p5: 'باختصار، نتعلّم ونكتشف وننمو معًا. ❤️',
      c_science: 'العلم', c_language: 'اللغة', c_discovery: 'الاكتشاف', c_community: 'المجتمع',
      goals_title: 'ما نطمح إليه',
      g1_t: 'تطوير اللغة الإنجليزية العلمية', g1_d: 'اكتساب المفردات والثقة اللازمتين لقراءة العلوم وكتابتها والتحدث عنها بالإنجليزية.',
      g2_t: 'ربط الإنجليزية بالتخصصات', g2_d: 'ربط تعلّم اللغة بالمجالات التي يدرسها الطلبة كل يوم.',
      g3_t: 'دورات وورشات تعليمية', g3_d: 'تنظيم جلسات تطبيقية يتعلّم فيها الطالب بالممارسة.',
      g4_t: 'الفضول والاكتشاف', g4_d: 'تشجيع الطلبة على طرح الأسئلة واستكشاف عالم العلوم.',
      g5_t: 'مجتمع شامل للجميع', g5_d: 'فضاء مرحِّب بطلبة جميع التخصصات ومختلف المستويات.',
      act_title: 'اكتشف أنشطتنا',
      a1_t: 'ورشات علمية', a1_d: 'ورشات تفاعلية لاستكشاف مواضيع علمية.',
      a2_t: 'دورات في اللغة الإنجليزية', a2_d: 'تطوير مهارات التواصل بالإنجليزية والمفردات العلمية.',
      a3_t: 'لقاءات علمية', a3_d: 'جمع الطلبة لتبادل المعرفة والأفكار.',
      a4_t: 'رحلات علمية', a4_d: 'اكتشاف العلم خارج جدران القاعة.',
      join_title: 'كن جزءًا من نيكسوس',
      join_desc: 'هنا تبدأ رحلتك في التعلّم والاكتشاف. انضم إلى مجتمع يؤمن بالمعرفة والإبداع والنمو.',
      join_btn: 'انضم إلى مجتمعنا',
      foot_desc: 'نادٍ طلابي علمي وثقافي ولغوي يجمع بين اللغة الإنجليزية والعلوم.',
      foot_nav: 'تصفّح', foot_follow: 'تابعنا', foot_rights: 'جميع الحقوق محفوظة.',
      team_title: 'تعرّف على قيادة النادي',
      t1_name: 'العربي العوامر', t1_role: 'مسؤول النادي', t1_alt: 'صورة العربي العوامر، مسؤول النادي',
      t2_name: 'عبد الرحمان ڨدة', t2_role: 'نائب مسؤول النادي', t2_alt: 'صورة عبد الرحمان ڨدة، نائب مسؤول النادي',
      modal_close: 'إغلاق',
      modal_title: 'خطوة واحدة للانضمام إلى عائلة Nexus!',
      modal_text: 'لإتمام طلب الانضمام إلى النادي، يرجى إرسال صورة واضحة لإحدى الوثيقتين التاليتين:',
      modal_li1: 'شهادة مدرسية.', modal_li2: 'شهادة تسجيل جامعي.',
      modal_note: 'يرجى إرسال الوثيقة إلى الحساب الرسمي للمسؤول على Instagram لاستكمال إجراءات التسجيل.',
      modal_btn: 'فهمت، الانتقال إلى Instagram'
    }
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const KEY = 'nexus-lang';

  function safeGet() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function safeSet(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* storage unavailable */ } }

  /* ---------- Language ---------- */
  function setLang(lang) {
    if (!T[lang]) lang = 'en';
    const d = T[lang], root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach(el => { if (d[el.dataset.i18n] !== undefined) el.textContent = d[el.dataset.i18n]; });
    $$('[data-i18n-alt]').forEach(el => { if (d[el.dataset.i18nAlt] !== undefined) el.alt = d[el.dataset.i18nAlt]; });
    $$('[data-i18n-aria]').forEach(el => { if (d[el.dataset.i18nAria] !== undefined) el.setAttribute('aria-label', d[el.dataset.i18nAria]); });
    document.title = d._title;
    $('meta[name="description"]').setAttribute('content', d._desc);
    $('#langCur').textContent = lang.toUpperCase();
    $$('#langMenu button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
    safeSet(lang);
  }

  const saved = safeGet();
  setLang(saved === 'ar' || saved === 'en' ? saved : 'en');
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Language menu ---------- */
  const langBtn = $('#langBtn'), langMenu = $('#langMenu');
  const toggleLang = open => {
    langMenu.classList.toggle('open', open);
    langBtn.setAttribute('aria-expanded', open);
  };
  langBtn.addEventListener('click', e => { e.stopPropagation(); toggleLang(!langMenu.classList.contains('open')); });
  $$('#langMenu button').forEach(b => b.addEventListener('click', () => { setLang(b.dataset.lang); toggleLang(false); }));
  document.addEventListener('click', () => toggleLang(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { toggleLang(false); toggleMenu(false); } });

  /* ---------- Mobile menu ---------- */
  const burger = $('#burger'), links = $('#links');
  function toggleMenu(open) {
    links.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  }
  burger.addEventListener('click', e => { e.stopPropagation(); toggleMenu(!links.classList.contains('open')); });
  $$('#links a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('click', e => { if (!links.contains(e.target)) toggleMenu(false); });

  /* ---------- Navbar state & active link ---------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 30);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const sections = $$('main section[id]');
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          $$('#links a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id && !a.classList.contains('nav-join')));
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => spy.observe(s));

    /* ---------- Reveal on scroll (staggered per group) ---------- */
    ['.about-copy', '.join-in'].forEach(sel => {
      const p = $(sel); if (!p) return;
      p.classList.remove('reveal');
      Array.from(p.children).forEach(c => c.classList.add('reveal'));
    });
    $$('.foot-in > *').forEach(c => c.classList.add('reveal'));
    const rev = new IntersectionObserver((entries, o) => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.classList.add('in'); o.unobserve(el);
        /* once finished, drop the reveal state so hover effects & delays are not affected */
        setTimeout(() => { el.classList.remove('reveal', 'in'); el.style.transitionDelay = ''; }, parseInt(el.style.transitionDelay || 0, 10) + 1400);
      });
    }, { threshold: 0.12 });
    $$('.reveal').forEach(el => {
      const idx = Array.from(el.parentElement.children).filter(c => c.classList.contains('reveal')).indexOf(el);
      el.style.transitionDelay = Math.min(idx, 4) * 120 + 'ms';
      rev.observe(el);
    });
  } else {
    $$('.reveal').forEach(el => el.classList.add('in'));
  }

  /* ---------- Config (config.js) ---------- */
  const CFG = window.NEXUS_CONFIG || {};

  /* ---------- Join pop-up ---------- */
  const modal = $('#joinModal'), go = $('#joinGo'), closeBtn = $('#joinClose');
  let lastFocus = null;
  if (CFG.instagramUrl) go.href = CFG.instagramUrl;
  function openModal(e) {
    if (e) e.preventDefault();
    lastFocus = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => go.focus(), 60);
  }
  function closeModal() {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('[data-join-modal]').forEach(a => a.addEventListener('click', openModal));
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  go.addEventListener('click', () => setTimeout(closeModal, 150));
  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Tab') {            /* keep keyboard focus inside the pop-up */
      const f = [closeBtn, go];
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[1].focus(); }
      else if (!e.shiftKey && i === 1) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- Motion (kept light) ---------- */
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!still) {
    /* button click ripple */
    $$('.btn').forEach(b => b.addEventListener('pointerdown', e => {
      const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
      const s = document.createElement('span');
      s.className = 'ripple';
      s.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
      b.appendChild(s);
      setTimeout(() => s.remove(), 650);
    }));
    /* pause endless animations in sections that are not on screen */
    if ('IntersectionObserver' in window) {
      const vis = new IntersectionObserver(es => es.forEach(en => en.target.classList.toggle('paused', !en.isIntersecting)), { rootMargin: '120px 0px' });
      $$('main section').forEach(s => vis.observe(s));
    }
  }
})();