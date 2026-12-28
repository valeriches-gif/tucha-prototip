(() => {
  // The anchor of each island is the centre of its ground plane.
  // Each set of coordinates gives x, y and the width of the island.
  const places = [
    {
      id: 'storage', name: 'ТУЧА Депо', file: 'sklad.webp',
      title: 'Хранилище', text: 'Примем партию в Депо, проверим товар и будем вести учёт остатков.',
      go: 'Узнать о хранении', wide: [350, 161, 233], narrow: [91, 83, 116]
    },
    {
      id: 'workshop', name: 'Мастерская', file: 'masterskaya.webp',
      title: 'Подготовка заказов', text: 'Здесь товары маркируют, собирают в заказы и упаковывают перед отправкой.',
      go: 'В мастерскую', wide: [826, 154, 213], narrow: [264, 96, 106]
    },
    {
      id: 'showcase', name: 'Витрина', file: 'vitrina.webp',
      title: 'Продвижение товара', text: 'Покажите свой товар в зале и на сайте. Покупатель сможет заказать его напрямую у вас.',
      go: 'На Витрину', wide: [1052, 269, 205], narrow: [290, 231, 97]
    },
    {
      id: 'shop', name: 'Лавка', file: 'lavka.webp',
      title: 'Лавка', text: 'Магазин ТУЧИ. Выберите товары и оформите заказ с получением на СтаNции.',
      go: 'Перейти в магазин', wide: [838, 420, 204], narrow: [263, 367, 100]
    },
    {
      id: 'delivery', name: 'Телепорт', file: 'teleport.webp',
      title: 'Платная доставка', text: 'Доставим груз по вашему адресу или на склад маркетплейса. Подберём машину под объём партии.',
      go: 'Узнать о доставке', wide: [357, 418, 208], narrow: [97, 366, 110]
    },
    {
      id: 'portal', name: 'Портал', file: 'portal.webp',
      title: 'Самовывоз', text: 'Заберите небольшой заказ из Депо на Нижней Масловке, 5. Дождитесь подтверждения перед поездкой.',
      go: 'Как забрать заказ', wide: [149, 273, 182], narrow: [60, 232, 87]
    },
    {
      id: 'station', name: 'СтаNция', file: 'station.png',
      title: 'СтаNция', text: 'Загляните к нам на Нижнюю Масловку, 5 в Москве. Здесь можно сдать вещи, забрать заказ и отдохнуть.',
      go: 'Как добраться', wide: [597, 287, 155], narrow: [179, 207, 79]
    }
  ];

  const route = 'M5 12h14m-6-6 6 6-6 6';
  const list = 'M3 5h1M3 12h1M3 19h1M9 5h12M9 12h12M9 19h12';
  const icon = path => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  const image = (file, cls) => `<img src="assets/${file}" alt="" class="wm-${cls}" draggable="false">`;
  const branded = text => text.replace('СтаNция', `<span class="wm-brand" aria-label="Станция">Ста<svg
    aria-hidden="true" viewBox="0 0 44 66"><path fill="#f49216" d="M1 0 21 23 32 15 44 66 23 40 12 49Z"/></svg>ция</span>`);
  const seen = new Set([0]);
  let current = 0;

  function position({wide, narrow}) {
    const [x,y,w] = wide;
    const [nx,ny,nw] = narrow;
    return `--wm-x:${x/12}%;--wm-y:${y/5.5}%;--wm-size:${w/12}%;` +
      `--wm-nx:${nx/3.6}%;--wm-ny:${ny/4.4}%;--wm-nsize:${nw/3.6}%`;
  }

  function island(place, i) {
    return `<button type="button" class="wm-island wm-${place.id}" style="${position(place)}"
        data-wm-place="${i}" aria-pressed="${i === current}" data-wm-seen="${seen.has(i)}"
        aria-controls="wm-description">
        <span class="wm-model">
          ${place.id === 'station' ? '' : image('ostrov.webp', 'floor')}
          ${image(place.file, 'house')}
          ${place.id === 'delivery' ? image('yaschik.webp', 'parcel') : ''}
        </span>
        <span class="wm-sign">${icon('m5 12 4 4L19 6')}${branded(place.name)}</span>
      </button>`;
  }

  function roads(narrow) {
    const d = narrow
      ? 'M91 83 Q181 21 264 96 T290 231 Q335 295 263 367 T97 366 Q24 319 60 232 Q16 138 91 83 Z M60 232 Q119 242 179 207 T290 231'
      : 'M350 161 Q568 26 826 154 T1052 269 Q1122 360 838 420 T357 418 Q125 377 149 273 Q124 190 350 161 Z M149 273 C331 267 368 351 597 287 S875 254 1052 269';
    return `<svg class="wm-roads wm-${narrow ? 'narrow' : 'wide'}" aria-hidden="true"
      viewBox="0 0 ${narrow ? '360 440' : '1200 550'}" preserveAspectRatio="none">
      <path d="${d}"/><path d="${d}"/>
    </svg>`;
  }

  function progress() {
    const done = seen.size === places.length;
    return `<span>${done ? 'Карта изучена!' : `Изучено ${seen.size} из ${places.length}`}</span>
      <span class="wm-track" aria-hidden="true">${places.map((_, i) =>
        `<i data-wm-filled="${i < seen.size}"></i>`).join('')}</span>`;
  }

  function description() {
    const place = places[current];
    return `<div class="wm-copy"><h2>${branded(place.title)}</h2><p>${place.text}</p></div>
      <a class="wm-action" href="#${place.id}">${place.go}${icon(route)}</a>`;
  }

  window.worldView = function () {
    return `<section class="wm-world" aria-labelledby="wm-title">
      <div class="wm-intro">
        <div><h1 id="wm-title">Новый мир</h1><p>Выберите здание на карте, чтобы узнать об услуге.</p></div>
        <a class="wm-list" href="#services">${icon(list)}Услуги списком</a>
      </div>
      <div class="wm-sky">
        <div class="wm-clouds" aria-hidden="true">${[1,2,3,4,5].map(i => image('tucha.webp', 'puff wm-puff-' + i)).join('')}</div>
        <div class="wm-progress" aria-live="polite">${progress()}</div>
        <div class="wm-map" role="group" aria-label="Здания на карте">
          ${roads(false)}${roads(true)}
          ${places.map(island).join('')}
        </div>
        <div class="wm-dock">
          <div class="wm-details" id="wm-description" aria-live="polite" aria-atomic="true">${description()}</div>
          <button type="button" class="wm-next" data-wm-next ${seen.size === places.length ? 'hidden' : ''}>
            Дальше${icon('M5 6l6 6-6 6M13 6l6 6-6 6')}</button>
          <a class="wm-build" href="#builder" ${seen.size !== places.length ? 'hidden' : ''}>Собрать услуги${icon(route)}</a>
        </div>
      </div>
    </section>`;
  };

  function select(root, i) {
    if (i === current) return;
    current = i;
    seen.add(i);
    root.querySelectorAll('[data-wm-place]').forEach((btn, j) => {
      btn.setAttribute('aria-pressed', j === i);
      btn.dataset.wmSeen = seen.has(j);
    });
    root.querySelector('.wm-progress').innerHTML = progress();
    root.querySelector('.wm-details').innerHTML = description();
    const next = root.querySelector('[data-wm-next]');
    if (seen.size === places.length && !next.hidden) {
      const builder = root.querySelector('.wm-build');
      builder.hidden = false;
      if (document.activeElement === next) builder.focus({preventScroll: true});
      next.hidden = true;
    }
  }

  document.addEventListener('click', event => {
    const target = event.target.closest('[data-wm-place], [data-wm-next]');
    if (!target) return;
    const root = target.closest('.wm-world');
    if (target.hasAttribute('data-wm-next')) {
      if (seen.size === places.length) return;
      event.preventDefault();
      let next = current;
      do { next = (next + 1) % places.length; } while (seen.has(next));
      select(root, next);
    } else {
      select(root, Number(target.dataset.wmPlace));
    }
  });
})();
