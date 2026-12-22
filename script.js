'use strict';

const NAV = [
  ['БИО','bio'],['ПУТЬ ДЕЙЕНЕРИС','path'],['ФАКТЫ','facts'],['БЛИЗКИЕ','people'],
  ['ДРАКОНЫ','dragons'],['ГАЛЕРЕЯ','gallery'],['ТИТУЛЫ','titles'],['КОНТАКТЫ','contact']
];

const PEOPLE = [
  {
    id:'p0',
    name:'Джорах Мормонт',
    sub:'Рыцарь, первый советник',
    text:'Изгнанный рыцарь с Медвежьего острова. Первым присягнул Дейенерис и стал её советником и защитником.',
    img:'img/jorah.webp'
  },
  {
    id:'p1',
    name:'Миссандея',
    sub:'Переводчица и советница',
    text:'Бывшая рабыня из Наата. Знает множество языков, переводит для Дейенерис и помогает ей советом.',
    img:'img/missandei.webp'
  },
  {
    id:'p2',
    name:'Серый Червь',
    sub:'Командир Безупречных',
    text:'Бывший раб-солдат, получивший свободу. Командует Безупречными и верно служит Дейенерис.',
    img:'img/grey-worm.webp'
  },
  {
    id:'p3',
    name:'Барристан Селми',
    sub:'Лорд-командующий гвардии',
    text:'Бывший лорд-командующий Королевской гвардии. Служил нескольким королям, а затем перешёл на сторону Дейенерис.',
    img:'img/barristan.webp'
  },
  {
    id:'p4',
    name:'Дарио Нахарис',
    sub:'Наёмник, командир отряда',
    text:'Наёмник и командир собственного отряда. Встал на сторону Дейенерис и сражался за неё.',
    img:'img/daario.webp'
  }
];

const DRAGONS = [
  {
    id:'d0',
    name:'Дрогон',
    sub:'Чёрный дракон, самый крупный и свирепый.',
    role:'Чёрный дракон',
    text:'Самый крупный и свирепый из трёх драконов Дейенерис. Назван в честь кхала Дрого.',
    img:'img/drogon.webp'
  },
  {
    id:'d1',
    name:'Рейгаль',
    sub:'Зелёный дракон, назван в честь брата Рейгара.',
    role:'Зелёный дракон',
    text:'Зелёный дракон, названный в честь брата Дейенерис Рейгара.',
    img:'img/rhaegal.webp'
  },
  {
    id:'d2',
    name:'Визерион',
    sub:'Кремовый дракон, назван в честь брата Визериса.',
    role:'Кремовый дракон',
    text:'Кремовый дракон, названный в честь брата Дейенерис Визериса.',
    img:'img/viserion.webp'
  }
];

const GALLERY = [
  'img/gallery-1.webp',
  'img/gallery-2.webp',
  'img/gallery-4.webp',
  'img/gallery-3.webp',
  'img/gallery-5.webp',
  'img/gallery-6.webp'
];

const $ = selector => document.querySelector(selector);

const motionPreference = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

const finePointer = window.matchMedia(
  '(hover: hover) and (pointer: fine)'
);

const imgStyle = img => img
  ? ` style="--img:url('${img}')"`
  : '';

/* =========================================
   НАВИГАЦИЯ И МОБИЛЬНОЕ МЕНЮ
   ========================================= */

const menu = $('#menu');
const burger = $('#burger');

const overlays = ['#menu', '#viewer', '#detail'];
let detailTrigger = null;
const syncOverlay = () => {
  const active = overlays.map(id => $(id)).find(el => !el.hidden);
  for (const el of document.querySelectorAll('header, main, footer, #toTop')) el.inert = Boolean(active);
  document.body.classList.toggle('modal-open', Boolean(active));
};
const closeMenu = (restoreFocus = false) => {
  if (menu.hidden) return;

  menu.hidden = true;
  syncOverlay();

  burger.setAttribute('aria-expanded','false');
  burger.setAttribute('aria-label','Открыть меню');

  if (restoreFocus) {
    burger.focus({preventScroll:true});
  }
};

burger.addEventListener('click', () => {
  if (!menu.hidden) {
    closeMenu(true);
    return;
  }

  menu.hidden = false;
  syncOverlay();

  burger.setAttribute('aria-expanded','true');
  burger.setAttribute('aria-label','Закрыть меню');

  $('#menuClose').focus();
});

$('#menuClose').addEventListener('click', () => {
  closeMenu(true);
});

$('#menuList').addEventListener('click', event => {
  if (event.target.closest('a')) {
    closeMenu(false);
    const target = document.querySelector(event.target.closest('a').hash);
    if (target) { target.tabIndex = -1; target.focus({preventScroll:true}); }
  }
});

/* =========================================
   РЕНДЕР КАРТОЧЕК
   ========================================= */

/* =========================================
   ЛАЙТБОКС
   ========================================= */

const viewer = $('#viewer');
const viewerPhoto = $('#vPhoto');

let currentPhoto = 0;
let galleryTrigger = null;

const viewerClose = $('#vClose');

const viewerControls = document.createElement('div');

viewerControls.className = 'vcontrols';

viewerControls.innerHTML = `
  <button
    type="button"
    class="vstep"
    aria-label="Предыдущая фотография"
  >←</button>

  <button
    type="button"
    class="vstep"
    aria-label="Следующая фотография"
  >→</button>
`;

viewerClose.before(viewerControls);

viewerControls.append(viewerClose);

const [prevPhoto,nextPhoto] =
  viewerControls.querySelectorAll('.vstep');

prevPhoto.addEventListener('click', () => {
  showPhoto(currentPhoto - 1);
});

nextPhoto.addEventListener('click', () => {
  showPhoto(currentPhoto + 1);
});

function closeViewer() {
  if (viewer.hidden) return;

  viewer.hidden = true;
  syncOverlay();

  if (galleryTrigger) {
    galleryTrigger.focus({preventScroll:true});
  }

  galleryTrigger = null;
}

function showPhoto(index) {
  currentPhoto = (
    index + GALLERY.length
  ) % GALLERY.length;

  viewerPhoto.style.setProperty(
    '--img',
    `url('${GALLERY[currentPhoto]}')`
  );

  viewerPhoto.classList.remove('zoomed');
  viewerPhoto.setAttribute('aria-pressed','false');

  viewerPhoto.setAttribute(
    'aria-label',
    `Фотография ${currentPhoto + 1} из ${GALLERY.length}`
  );
}

$('#galleryGrid').addEventListener('click', event => {
  const button = event.target.closest('button[data-k]');

  if (!button) return;

  galleryTrigger = button;

  showPhoto(Number(button.dataset.k));

  viewer.hidden = false;
  syncOverlay();

  viewerClose.focus();
});

viewerClose.addEventListener('click', closeViewer);

viewer.addEventListener('click', event => {
  if (event.target === viewer) {
    closeViewer();
  }
});

viewerPhoto.addEventListener('click', () => {
  viewerPhoto.setAttribute('aria-pressed', String(viewerPhoto.classList.toggle('zoomed')));
});

/* =========================================
   СТРАНИЦЫ ПЕРСОНАЖЕЙ И ДРАКОНОВ
   ========================================= */

const ALL = Object.fromEntries(
  PEOPLE.concat(DRAGONS).map(item => [
    item.id,
    item
  ])
);

function route() {
  const id = location.hash.startsWith('#d-')
    ? location.hash.slice(3)
    : '';

  const item = Object.hasOwn(ALL, id) ? ALL[id] : null;
  const box = $('#detail');

  if (!item) {
    const wasOpen = !box.hidden;
    if (wasOpen) {
      box.hidden = true;
      syncOverlay();
    }
    if (wasOpen && detailTrigger) detailTrigger.focus({preventScroll:true});
    detailTrigger = null;
    return;
  }

  const back = id.startsWith('p')
    ? '#people'
    : '#dragons';

  box.innerHTML = `
    <div class="dhead">
      <a href="#hero" class="logo">
        <b>DAENERYS</b>
        <small>TARGARYEN</small>
      </a>
    </div>

    <div class="dbody">
      <div
        class="ph"
        role="img"
        aria-label="${item.name}"
        ${imgStyle(item.img)}
      ></div>

      <div class="dtext">
        <h1>${item.name}</h1>

        <span class="role">
          ${item.role || item.sub}
        </span>

        <p>${item.text}</p>

        <a class="btn" href="${back}">
          ← Назад
        </a>
      </div>
    </div>
  `;

  if (box.hidden) detailTrigger = document.activeElement;
  box.hidden = false;
  syncOverlay();
  box.scrollTop = 0;
  box.querySelector('h1').tabIndex = -1;
  box.querySelector('h1').focus({preventScroll:true});
}

window.addEventListener('hashchange', route);

if (location.hash.startsWith("#d-")) route();

/* =========================================
   ФОРМА ОБРАТНОЙ СВЯЗИ
   ========================================= */

const form = $('#form');
const status = $('#status');
const toast = $('#toast');

const setStatus = (kind,message) => {
  status.className = `status ${kind}`;

  status.querySelector('p').textContent = message;
};

form.addEventListener('submit', async event => {
  event.preventDefault();

  const fields = form.elements;

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const invalid = {
    name: !fields.name.value.trim(),

    email: !validEmail.test(
      fields.email.value.trim()
    ),

    message: !fields.message.value.trim()
  };

  Object.entries(invalid).forEach(
    ([name,isInvalid]) => {
      fields[name]
        .closest('label')
        .classList.toggle('err',isInvalid);

      fields[name].setAttribute(
        'aria-invalid',
        String(isInvalid)
      );
    }
  );

  if (Object.values(invalid).some(Boolean)) {

    setStatus(
      'bad',
      'Проверьте поля: заполните имя, адрес почты и сообщение.'
    );

    const firstInvalid = Object.keys(invalid).find(
      name => invalid[name]
    );

    fields[firstInvalid].focus();

    return;
  }

  const endpoint = form.dataset.endpoint.trim();
  if (!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint)) {
    setStatus('bad', 'Поля заполнены правильно. Отправка недоступна: владелец сайта ещё не подключил Formspree.');
    return;
  }
  const submit = form.querySelector('button[type="submit"]');
  if (submit.disabled) return;
  submit.disabled = true;
  form.setAttribute('aria-busy','true');
  setStatus('', 'Отправляем сообщение…');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const payload = new FormData(form);
    const response = await fetch(endpoint, {method:'POST', body:payload, headers:{Accept:'application/json'}, signal:controller.signal});
    if (!response.ok) throw new Error('HTTP ' + response.status);
    setStatus('ok', 'Сообщение успешно отправлено.');
    form.reset();
    toast.querySelector('b').textContent = 'Сообщение отправлено';
    toast.querySelector('small').textContent = 'Спасибо за обратную связь!';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'),2500);
  } catch {
    setStatus('bad', 'Не удалось отправить сообщение. Проверьте подключение и повторите попытку.');
  } finally {
    clearTimeout(timeout);
    submit.disabled = false;
    form.removeAttribute('aria-busy');
  }
});

form.addEventListener('input', event => {
  const label = event.target.closest('label');

  if (label && event.target.value.trim()) {

    label.classList.remove('err');

    event.target.setAttribute(
      'aria-invalid',
      'false'
    );
  }
});

toast.addEventListener('click', () => {
  toast.classList.remove('show');
});

/* =========================================
   СОСТОЯНИЕ ПРОКРУТКИ
   ========================================= */

const topShade = $('#topShade');
const toTop = $('#toTop');

function updateScrollUI() {
  const y = window.scrollY || 0;

  topShade.classList.toggle('visible', y > 40);

  toTop.classList.toggle('show', y > 500);
  toTop.tabIndex = y > 500 ? 0 : -1;
}

window.addEventListener(
  'scroll',
  updateScrollUI,
  {passive:true}
);

toTop.addEventListener('click', () => {
  window.scrollTo({
    top:0,
    behavior:motionPreference.matches
      ? 'auto'
      : 'smooth'
  });
});

// Default top-of-page state is already reflected in the HTML.


/* =========================================
   БИОГРАФИЯ — ИСПРАВЛЕНИЕ HOVER
   ========================================= */

const bioSection = $('#bio');

const clearBioHover = () => {
  bioSection.classList.remove('bio-pointer-over');
};

bioSection.addEventListener('pointermove', event => {
  if (event.pointerType === 'mouse') {
    bioSection.classList.add('bio-pointer-over');
  }
},{passive:true});

bioSection.addEventListener(
  'pointerleave',
  clearBioHover
);

bioSection.addEventListener(
  'pointercancel',
  clearBioHover
);

window.addEventListener(
  'scroll',
  clearBioHover,
  {passive:true}
);

window.addEventListener(
  'blur',
  clearBioHover
);

/* =========================================
   ПОВТОРНЫЕ АНИМАЦИИ ПРИ ПРОКРУТКЕ
   ========================================= */

const revealEls = [
  ...document.querySelectorAll(
    '.tcard,.icard,.bio,.stop,.wrap > h2'
  )
].filter(element => !element.closest('#gallery'));

let revealObserver = null;
let resetObserver = null;

/* Задержка появления карточек по очереди */

function setupReveal() {

  if (revealObserver) {
    revealObserver.disconnect();
  }

  if (resetObserver) {
    resetObserver.disconnect();
  }

  /* Отключение анимации по настройкам системы */

  if (
    motionPreference.matches ||
    !('IntersectionObserver' in window)
  ) {
    revealEls.forEach(element => {
      element.classList.remove('reveal','in');
    });

    return;
  }

  /* Запуск при каждом возвращении элемента */

  revealObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {
        if (entry.isIntersecting) {

          entry.target.classList.add(
            'reveal',
            'in'
          );

        }
      });

    },
    {
      rootMargin:'0px',
      threshold:0
    }
  );

  /* Сброс после выхода элемента за пределы экрана */

  resetObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {
        if (!entry.isIntersecting) {

          entry.target.classList.remove(
            'in',
            'reveal'
          );

        }
      });

    },
    {
      rootMargin:'48px 0px',
      threshold:0
    }
  );

  /* Продолжаем наблюдать за всеми элементами */

  revealEls.forEach(element => {
    revealObserver.observe(element);
    resetObserver.observe(element);
  });
}

window.addEventListener("scroll", setupReveal, {once:true,passive:true});

/* =========================================
   ОТСЛЕЖИВАНИЕ ТЕКУЩЕЙ СЕКЦИИ
   ========================================= */

function setupNavObserver() {
  if (!('IntersectionObserver' in window)) return;

  const navObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        document.querySelectorAll('#nav a')
          .forEach(link => {

            link.classList.toggle(
              'active',
              link.getAttribute('href') ===
                `#${entry.target.id}`
            );

          });

      });

    },
    {
      rootMargin:'-25% 0px -65% 0px'
    }
  );

  NAV.forEach(([,id]) => {

    const section = document.getElementById(id);

    if (section) {
      navObserver.observe(section);
    }

  });
}

window.addEventListener("scroll", setupNavObserver, {once:true,passive:true});

/* =========================================
   УПРАВЛЕНИЕ С КЛАВИАТУРЫ
   ========================================= */

document.addEventListener('keydown', event => {

  const modal = overlays.map(id => $(id)).find(el => !el.hidden);
  if (modal && event.key === 'Tab') {
    const items = [...modal.querySelectorAll('a[href],button:not([disabled]),input,textarea')].filter(el => el.getClientRects().length);
    if (items.length && (event.shiftKey ? document.activeElement === items[0] || !items.includes(document.activeElement) : document.activeElement === items.at(-1))) {
      event.preventDefault();
      (event.shiftKey ? items.at(-1) : items[0]).focus();
    }
  }
  if (event.key === 'Escape') {

    if (!viewer.hidden) {
      closeViewer();
    } else if (!$('#detail').hidden) {
      location.hash = location.hash.startsWith('#d-p') ? '#people' : '#dragons';
    } else {
      closeMenu(true);
    }

  }

  if (
    !viewer.hidden &&
    ['ArrowRight','ArrowLeft'].includes(event.key)
  ) {

    event.preventDefault();

    showPhoto(
      currentPhoto +
      (event.key === 'ArrowRight' ? 1 : -1)
    );

  }
});

/* =========================================
   ВИДЕО ГЛАВНОГО ЭКРАНА
   ========================================= */

const hero = $('.hero');
const heroVideo = $('.hero-video');

let playGeneration = 0;

function videoFallback() {

  hero.classList.add('video-fallback');

  hero.classList.remove('video-playing');

}

function videoPlaying() {

  if (
    motionPreference.matches ||
    heroVideo.paused ||
    heroVideo.ended ||
    heroVideo.readyState < 2
  ) {

    videoFallback();

    return;
  }

  hero.classList.remove('video-fallback');

  hero.classList.add('video-playing');

}

function playHero() {

  if (!heroVideo) return;

  const generation = ++playGeneration;

  heroVideo.muted = true;

  heroVideo.playsInline = true;

  if (!heroVideo.poster) {
    heroVideo.poster = 'img/gallery-1.webp';
  }

  if (motionPreference.matches) {

    heroVideo.autoplay = false;

    heroVideo.pause();

    videoFallback();

    return;

  }

  const source = heroVideo.querySelector('source');
  if (source && !source.getAttribute('src')) {
    source.src = source.dataset.src;
    heroVideo.load();
  }
  heroVideo.autoplay = false; // playback is controlled explicitly by the visibility and pause state

  const attempt = heroVideo.play();

  if (
    attempt &&
    typeof attempt.then === 'function'
  ) {

    attempt.then(() => {

      if (generation === playGeneration) {
        videoPlaying();
      }

    }).catch(() => {

      if (generation === playGeneration) {
        videoFallback();
      }

    });

  }
}

if (heroVideo) {

  videoFallback();

  heroVideo.addEventListener(
    'playing',
    videoPlaying
  );

  [
    'error',
    'pause',
    'ended',
    'emptied'
  ].forEach(event => {

    heroVideo.addEventListener(
      event,
      videoFallback
    );

  });

  const source = heroVideo.querySelector('source');

  if (source) {

    source.addEventListener(
      'error',
      videoFallback
    );

  }

  // Autoplay the silent, original-quality background after the poster.
  // Resume when the hero becomes visible again; no playback controls.
  let inView = true;
  let firstPaintComplete = false;
  const reconcilePlayback = () => {
    if (firstPaintComplete && inView &&
        !document.hidden && !motionPreference.matches && !navigator.connection?.saveData) {
      if (heroVideo.paused) playHero();
    } else {
      ++playGeneration;
      heroVideo.pause();
    }
  };
  motionPreference.addEventListener('change', reconcilePlayback);
  document.addEventListener('visibilitychange', reconcilePlayback);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      reconcilePlayback();
    }).observe(hero);
  }
  const startAfterPoster = () => requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      firstPaintComplete = true;
      reconcilePlayback();
    })
  );
  if (document.readyState === 'complete') startAfterPoster();
  else window.addEventListener('load', startAfterPoster, {once:true});
  // Retry on a legitimate user gesture if autoplay was blocked by the browser.
  document.addEventListener('pointerdown', reconcilePlayback, {once:true,passive:true});

}

/* =========================================
   МАГНИТНЫЙ ЭФФЕКТ
   Только кнопки и карточки с фотографиями
   ========================================= */

let magneticTarget = null;

function resetMagnet() {

  if (!magneticTarget) return;

  magneticTarget.style.removeProperty('--mx');

  magneticTarget.style.removeProperty('--my');

  magneticTarget = null;

}

document.addEventListener(
  'pointermove',
  event => {

    if (
      motionPreference.matches ||
      !finePointer.matches ||
      event.pointerType !== 'mouse'
    ) {

      resetMagnet();

      return;

    }

    const target = event.target.closest(
      '.btn,.icard'
    );

    if (target !== magneticTarget) {
      resetMagnet();
    }

    if (
      !target ||
      target.closest('#gallery')
    ) {
      return;
    }

    magneticTarget = target;

    const rect = target.getBoundingClientRect();

    const limit = value => {
      return Math.max(
        -1,
        Math.min(1,value)
      );
    };

    const x = limit(
      (event.clientX - rect.left) /
      rect.width * 2 - 1
    ) * 3;

    const y = limit(
      (event.clientY - rect.top) /
      rect.height * 2 - 1
    ) * 3;

    target.style.setProperty(
      '--mx',
      `${x}px`
    );

    target.style.setProperty(
      '--my',
      `${y}px`
    );

  },
  {passive:true}
);

document.addEventListener(
  'pointerout',
  event => {

    if (
      magneticTarget &&
      !magneticTarget.contains(event.relatedTarget)
    ) {
      resetMagnet();
    }

  }
);

window.addEventListener(
  'scroll',
  resetMagnet,
  {passive:true}
);

window.addEventListener(
  'blur',
  resetMagnet
);

window.addEventListener(
  'hashchange',
  resetMagnet
);

/* =========================================
   ПОБУКВЕННАЯ АНИМАЦИЯ ЗАГОЛОВКА
   ========================================= */

// Keep the main heading visible on the first paint. Scroll and hover
// animations remain available for the rest of the site.

/* =========================================
   RIPPLE — ЭФФЕКТ НАЖАТИЯ НА КНОПКУ
   ========================================= */

document.addEventListener('click', event => {

  const btn = event.target.closest('.btn');

  if (
    !btn ||
    motionPreference.matches
  ) {
    return;
  }

  const rect = btn.getBoundingClientRect();

  const ripple = document.createElement('span');

  ripple.className = 'ripple';

  ripple.setAttribute(
    'aria-hidden',
    'true'
  );

  const size = Math.max(
    rect.width,
    rect.height
  );

  ripple.style.width = `${size}px`;

  ripple.style.height = `${size}px`;

  ripple.style.left = `${
    event.detail
      ? event.clientX - rect.left
      : rect.width / 2
  }px`;

  ripple.style.top = `${
    event.detail
      ? event.clientY - rect.top
      : rect.height / 2
  }px`;

  btn.appendChild(ripple);

  ripple.addEventListener(
    'animationend',
    () => ripple.remove(),
    {once:true}
  );

  window.setTimeout(
    () => ripple.remove(),
    800
  );

});

/* =========================================
   ПРОГРЕСС-БАР ПРОКРУТКИ
   ========================================= */

const scrollBar = document.createElement('div');

scrollBar.id = 'scrollBar';

scrollBar.setAttribute(
  'aria-hidden',
  'true'
);

document.body.appendChild(scrollBar);

let progressFrame = 0;
function updateScrollBar() {
  if (progressFrame) return;
  progressFrame = requestAnimationFrame(() => {
    progressFrame = 0;
    if (window.scrollY === 0) { scrollBar.style.transform = 'scaleX(0)'; return; }
  const max =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const pct = max > 0
    ? Math.max(
        0,
        Math.min(
          100,
          window.scrollY / max * 100
        )
      )
    : 0;

  scrollBar.style.transform = `scaleX(${pct / 100})`;
  });
}

window.addEventListener(
  'scroll',
  updateScrollBar,
  {passive:true}
);

window.addEventListener(
  'resize',
  updateScrollBar
);



/* =========================================
   ПОСЛЕДОВАТЕЛЬНОЕ ПОЯВЛЕНИЕ ПУНКТОВ МЕНЮ
   ========================================= */

/* =========================================
   ПОДДЕРЖКА PREFERS-REDUCED-MOTION
   ========================================= */

window.matchMedia('(min-width: 851px)').addEventListener('change', event => { if (event.matches) closeMenu(false); });

const motionChanged = () => {

  resetMagnet();

  setupReveal();

  if (motionPreference.matches && heroVideo) {
    ++playGeneration;
    heroVideo.pause();
    videoFallback();
  }

};

if (motionPreference.addEventListener) {

  motionPreference.addEventListener(
    'change',
    motionChanged
  );

} else if (motionPreference.addListener) {

  motionPreference.addListener(
    motionChanged
  );

}