'use strict';

const NAV = [
  ['БИО','bio'],['ПУТЬ ДЕЙЕНЕРИС','path'],['ФАКТЫ','facts'],['БЛИЗКИЕ','people'],
  ['ДРАКОНЫ','dragons'],['ГАЛЕРЕЯ','gallery'],['ТИТУЛЫ','titles'],['КОНТАКТЫ','contact']
];

const FACTS = [
  ['01','Буря','Родилась на Драконьем Камне в ночь бури.'],
  ['02','Огонь','Вышла из погребального костра с тремя драконами.'],
  ['03','Свобода','Освободила рабов Залива Работорговцев.'],
  ['04','Драконы','Первые драконы в мире почти за полтора века.']
];

const TITLES = [
  ['Бурерождённая','Родилась в ночь шторма на Драконьем Камне.'],
  ['Мать драконов','Хозяйка трёх драконов, вылупившихся из окаменевших яиц.'],
  ['Разрушительница оков','Освободила рабов Залива Работорговцев.']
];

const PEOPLE = [
  {
    id:'p0',
    name:'Джорах Мормонт',
    sub:'Рыцарь, первый советник',
    text:'Изгнанный рыцарь с Медвежьего острова. Первым присягнул Дейенерис и стал её советником и защитником.',
    img:'img/jorah.jpg'
  },
  {
    id:'p1',
    name:'Миссандея',
    sub:'Переводчица и советница',
    text:'Бывшая рабыня из Наата. Знает множество языков, переводит для Дейенерис и помогает ей советом.',
    img:'img/missandei.jpg'
  },
  {
    id:'p2',
    name:'Серый Червь',
    sub:'Командир Безупречных',
    text:'Бывший раб-солдат, получивший свободу. Командует Безупречными и верно служит Дейенерис.',
    img:'img/grey-worm.jpg'
  },
  {
    id:'p3',
    name:'Барристан Селми',
    sub:'Лорд-командующий гвардии',
    text:'Бывший лорд-командующий Королевской гвардии. Служил нескольким королям, а затем перешёл на сторону Дейенерис.',
    img:'img/barristan.jpg'
  },
  {
    id:'p4',
    name:'Дарио Нахарис',
    sub:'Наёмник, командир отряда',
    text:'Наёмник и командир собственного отряда. Встал на сторону Дейенерис и сражался за неё.',
    img:'img/daario.jpg'
  }
];

const DRAGONS = [
  {
    id:'d0',
    name:'Дрогон',
    sub:'Чёрный дракон, самый крупный и свирепый.',
    role:'Чёрный дракон',
    text:'Самый крупный и свирепый из трёх драконов Дейенерис. Назван в честь кхала Дрого.',
    img:'img/drogon.jpg'
  },
  {
    id:'d1',
    name:'Рейгаль',
    sub:'Зелёный дракон, назван в честь брата Рейгара.',
    role:'Зелёный дракон',
    text:'Зелёный дракон, названный в честь брата Дейенерис Рейгара.',
    img:'img/rhaegal.jpg'
  },
  {
    id:'d2',
    name:'Визерион',
    sub:'Кремовый дракон, назван в честь брата Визериса.',
    role:'Кремовый дракон',
    text:'Кремовый дракон, названный в честь брата Дейенерис Визериса.',
    img:'img/viserion.jpg'
  }
];

const PATH = [
  ['01','Драконий Камень','Начало пути','Дейенерис родилась на острове в ночь шторма. Вскоре после её рождения остров перешёл к врагам дома Таргариен, а верные слуги увезли её вместе с братом Визерисом за Узкое море.'],
  ['02','Браавос и Вольные города','Изгнание','Брат и сестра нашли убежище в Браавосе, а затем долго скитались по Вольным городам. Визерис мечтал вернуть трон и считал сестру лишь разменной монетой.'],
  ['03','Пентос','Свадьба и три яйца','Магистр Иллирио Мопатис дал им приют. Визерис выдал сестру замуж за кхала Дрого, чтобы получить войско. На свадьбу Дейенерис подарили три окаменевших драконьих яйца.'],
  ['04','Дотракийское море','Костёр','Дейенерис стала кхалиси и научилась быть сильной. После смерти Дрого она вошла в его погребальный костёр с яйцами и вышла невредимой, с тремя живыми драконами.'],
  ['05','Красная пустошь','Через пустыню','Остатки кхаласара шли через пустыню без воды, и многие не дошли. Дейенерис вывела тех, кто выжил, к городу Кварт.'],
  ['06','Кварт','Дом Бессмертных','Правители города не дали ей помощи, а драконов похитили. Дейенерис пришлось отбивать их в Доме Бессмертных.'],
  ['07','Залив Работорговцев','Освободительница','В Астапоре она получила армию Безупречных и дала им свободу, затем освободила Юнкай и Миэрин. В Миэрине осталась править как королева.'],
  ['08','Вестерос: Драконий Камень','Возвращение','Дейенерис пересекла Узкое море с флотом и высадилась на острове, где родилась. Отсюда начался её поход за Железный трон.']
];

const GALLERY = [
  'img/gallery-1.jpg',
  'img/gallery-2.jpg',
  'img/gallery-4.jpg',
  'img/gallery-3.jpg',
  'img/gallery-5.jpg',
  'img/gallery-6.jpg'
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

const navLinks = NAV.map(([label,id]) =>
  `<a href="#${id}">${label}</a>`
).join('');

$('#nav').innerHTML = navLinks;
$('#fnav').innerHTML = navLinks;
$('#menuList').innerHTML = navLinks;

const menu = $('#menu');
const burger = $('#burger');

const closeMenu = (restoreFocus = false) => {
  if (menu.hidden) return;

  menu.hidden = true;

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
  }
});

/* =========================================
   РЕНДЕР КАРТОЧЕК
   ========================================= */

$('#factsGrid').innerHTML = FACTS.map(
  ([number,title,copy]) => `
    <article class="tcard">
      <div class="num">${number}</div>
      <h3>${title}</h3>
      <p>${copy}</p>
    </article>
  `
).join('');

$('#titlesGrid').innerHTML = TITLES.map(
  ([title,copy]) => `
    <article class="tcard">
      <h3>${title}</h3>
      <p>${copy}</p>
    </article>
  `
).join('');

const card = item => `
  <a
    class="icard"
    href="#d-${item.id}"
    aria-label="Подробнее: ${item.name}"
  >
    <div
      class="ph"
      role="img"
      aria-label="${item.name}"
      ${imgStyle(item.img)}
    ></div>

    <div>
      <h3>${item.name}</h3>
      <p>${item.sub}</p>
    </div>
  </a>
`;

$('#peopleGrid').innerHTML = PEOPLE.map(card).join('');

$('#dragonsGrid').innerHTML = DRAGONS.map(card).join('');

$('#pathList').innerHTML = PATH.map((stop,index) => `
  <article class="stop${index === 0 ? ' start' : ''}${index === PATH.length-1 ? ' end' : ''}">
    <div class="box">
      <span class="num">${stop[0]}</span>
      <h3>${stop[1]}</h3>
      <span class="tag">${stop[2]}</span>
      <p>${stop[3]}</p>
    </div>
  </article>
`).join('');

/* =========================================
   ГАЛЕРЕЯ
   ========================================= */

$('#galleryGrid').innerHTML = GALLERY.map(
  (img,index) => `
    <button
      type="button"
      class="ph"
      data-k="${index}"
      aria-label="Открыть фотографию ${index+1}"
      ${imgStyle(img)}
    ></button>
  `
).join('');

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

  viewerClose.focus();
});

viewerClose.addEventListener('click', closeViewer);

viewer.addEventListener('click', event => {
  if (event.target === viewer) {
    closeViewer();
  }
});

viewerPhoto.addEventListener('click', () => {
  viewerPhoto.classList.toggle('zoomed');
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

  const item = ALL[id];
  const box = $('#detail');

  if (!item) {
    box.hidden = true;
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

  box.hidden = false;

  box.scrollTop = 0;
}

window.addEventListener('hashchange', route);

route();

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

form.addEventListener('submit', event => {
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

  setStatus(
    'ok',
    'Проверка пройдена. Для реальной отправки подключите почтовый сервис или серверный обработчик.'
  );

  toast.classList.add('show');

  window.setTimeout(() => {
    toast.classList.remove('show');
  },2500);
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

updateScrollUI();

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

document.querySelectorAll('.grid').forEach(grid => {
  if (grid.closest('#gallery')) return;

  [...grid.children].forEach((child,index) => {
    child.style.setProperty(
      '--d',
      `${Math.min(index * 65,260)}ms`
    );
  });
});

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

setupReveal();

/* =========================================
   ОТСЛЕЖИВАНИЕ ТЕКУЩЕЙ СЕКЦИИ
   ========================================= */

if ('IntersectionObserver' in window) {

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

/* =========================================
   УПРАВЛЕНИЕ С КЛАВИАТУРЫ
   ========================================= */

document.addEventListener('keydown', event => {

  if (event.key === 'Escape') {

    if (!viewer.hidden) {
      closeViewer();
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
    heroVideo.poster = 'img/gallery-1.jpg';
  }

  if (motionPreference.matches) {

    heroVideo.autoplay = false;

    heroVideo.pause();

    videoFallback();

    return;

  }

  heroVideo.autoplay = true;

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
    'waiting',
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

  playHero();

  document.addEventListener(
    'pointerdown',
    () => {

      if (
        !hero.classList.contains('video-playing') &&
        !heroVideo.error
      ) {
        playHero();
      }

    },
    {
      once:true,
      passive:true
    }
  );

  window.addEventListener(
    'load',
    () => {

      if (
        !hero.classList.contains('video-playing') &&
        !heroVideo.error
      ) {
        playHero();
      }

    },
    {
      once:true
    }
  );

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

const heroTitle = $('.hero h1');

if (
  heroTitle &&
  !motionPreference.matches
) {

  const title = heroTitle.textContent;

  heroTitle.setAttribute(
    'aria-label',
    title
  );

  heroTitle.dataset.title = title;

  heroTitle.textContent = '';

  [...title].forEach((char,index) => {

    const span = document.createElement('span');

    span.className = 'ch';

    span.textContent = char === ' '
      ? '\u00A0'
      : char;

    span.setAttribute(
      'aria-hidden',
      'true'
    );

    span.style.setProperty(
      '--i',
      index
    );

    heroTitle.appendChild(span);

  });

}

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

function updateScrollBar() {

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

  scrollBar.style.width = `${pct}%`;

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

window.addEventListener(
  'load',
  updateScrollBar,
  {once:true}
);

updateScrollBar();

/* =========================================
   ПОСЛЕДОВАТЕЛЬНОЕ ПОЯВЛЕНИЕ ПУНКТОВ МЕНЮ
   ========================================= */

document.querySelectorAll('#menuList a')
  .forEach((link,index) => {

    link.style.setProperty(
      '--i',
      index
    );

  });

/* =========================================
   ПОДДЕРЖКА PREFERS-REDUCED-MOTION
   ========================================= */

const motionChanged = () => {

  resetMagnet();

  setupReveal();

  playHero();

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