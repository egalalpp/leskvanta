/* ==========================================================================
   Лескванта — портфолио реальных работ, фильтры, лайтбокс, cookie, Telegram API
   ========================================================================== */

const CREST_SHOWCASE = [
  {
    id: 'heraldic-crest-pair',
    categories: ['ceilings', 'doors'],
    categoryLabel: 'В наличии и на заказ · Ручная резьба',
    ratio: 'landscape',
    title: 'Резной герб РФ из массива дуба в плетёной раме',
    place: 'Доставка по всей России',
    image: 'images/work-heraldic-crest.jpg',
    summary: 'Объёмный резной герб из цельного массива дуба с бронзовым патинированием и резным плетёным багетом.',
    description:
      'Авторская работа мастеров-резчиков Лескванты. Щит и объёмный барельеф двуглавого орла вырезаны из отборного массива дуба, вручную тонированы и патинированы под старую бронзу, оформлены в декоративный плетёный багет. Подходит для кабинета руководителя, приёмной или статусного подарка — есть готовые экземпляры и изготовление под ваш размер и цвет стен.',
    specs: {
      'Материал': 'Цельный массив дуба и бука камерной сушки',
      'Отделка': 'Ручная резьба, тонировка, бронзовая патина, матовый лак',
      'Рама': 'Резной плетёный багет (возможен подбор под интерьер)',
      'Наличие и сроки': 'Есть в наличии / на заказ от 2–3 недель',
      'Доставка': 'Москва, МО и отправка транспортной по всей России'
    },
    inquiryType: 'Резной герб РФ из массива'
  },
  {
    id: 'heraldic-crest-pair-live',
    categories: ['ceilings', 'doors'],
    categoryLabel: 'Живое фото готовой пары · Ручная резьба',
    ratio: 'landscape',
    title: 'Готовые резные гербы перед отправкой заказчикам',
    place: 'Цех в д. Соболево, МО',
    image: 'images/work-heraldic-pair.jpg',
    summary: 'Парные резные гербы с тёплой тонировкой дуба и золотисто-бронзовым патинированием.',
    description:
      'Живая фотография двух готовых изделий из нашего цеха. Можно заказать как один герб, так и парный комплект в едином тоне дерева и патины — каждый экземпляр доводится вручную резчиком и покрывается защитным лаком.',
    specs: {
      'Материал': 'Цельный массив дуба и бука',
      'Патина': 'Старая бронза с деликатным золочением',
      'Упаковка': 'Жёсткий защитный короб для доставки по РФ',
      'Доставка': 'По Москве, МО и всей России'
    },
    inquiryType: 'Резной герб РФ из массива'
  },
  {
    id: 'heraldic-crest-interior',
    categories: ['ceilings', 'doors'],
    categoryLabel: 'Пример в интерьере · Кабинет',
    ratio: 'landscape',
    title: 'Резной герб в составе классических буазери кабинета',
    place: 'Москва',
    image: 'images/carved-panel.jpg',
    summary: 'Интеграция резного герба в стеновые панели буазери в едином оттенке дерева.',
    description:
      'Помимо отдельного настенного панно, можем вписать резной герб (государственный, ведомственный или фамильный) прямо в деревянную обшивку кабинета, библиотеку или парадный портал в одном цвете с остальной столяркой.',
    specs: {
      'Материал': 'Массив дуба, резьба по дереву',
      'Формат': 'Настенное панно или встроенный элемент буазери',
      'Персонализация': 'Любой размер, оттенок патины, фамильный или ведомственный герб',
      'Срок': 'От 2 до 4 недель'
    },
    inquiryType: 'Резной герб РФ из массива'
  }
];

const HERO_PROJECT = {
  id: 'work-classic-staircase',
  categories: ['stairs', 'ceilings'],
  categoryLabel: 'Лестницы и потолки',
  ratio: 'landscape',
  title: 'Маршевая лестница из массива дуба и кессонный потолок',
  place: 'Московская область',
  image: 'images/work-classic-staircase.jpg',
  summary: 'Парадная лестница с точёными балясинами, резными столбами с шишками, стеновыми панелями буазери и кессонами с мансардным светом.',
  description:
    'Комплексная отделка двусветного холла. Лестничный марш, балюстрада второго этажа, настенные панели буазери, экран радиатора и кессонный потолок вокруг светового фонаря выполнены из единой партии отборного дуба и выкрашены в глубокий тёплый коньячный тон.',
  specs: {
    'Порода дерева': 'Отборный массив дуба',
    'Элементы': 'Лестница, балюстрада, буазери, кессонный потолок',
    'Детали': 'Резные навершия-шишки, подступёнки с фрезеровкой',
    'Покрытие': 'Тонировка и износостойкий полуматовый лак'
  },
  inquiryType: 'Лестница или балюстрада'
};

const PROJECTS = [
  {
    id: 'work-mansard-ceiling',
    categories: ['ceilings', 'stairs'],
    categoryLabel: 'Потолки и балюстрада',
    ratio: 'landscape',
    title: 'Мансардный кессонный потолок, балюстрада и кабинет',
    place: 'Московская область',
    image: 'images/work-mansard-ceiling.jpg',
    summary: 'Облицовка сложного скатного потолка кессонами из массива дуба, точёная балюстрада и встроенный буфет со стеклом.',
    description:
      'Точная геометрия наклонной кровли потребовала индивидуального шаблонирования каждого кессона в цеху в д. Соболево. В едином стиле выполнены резные столбы ограждения, встроенные шкафы-витрины с раскладкой и кабинетный стол.',
    specs: {
      'Порода дерева': 'Массив и шпон дуба',
      'Элементы': 'Кессоны скатной кровли, балюстрада, витрины, кабинет',
      'Фурнитура': 'Blum, декоративные петли и раскладка по стеклу',
      'Отделка': 'Тёплая тонировка и защитный лак'
    },
    inquiryType: 'Кессонный потолок или буазери'
  },
  {
    id: 'work-bedroom-wardrobes',
    categories: ['furniture', 'doors'],
    categoryLabel: 'Шкафы и порталы',
    ratio: 'landscape',
    title: 'Встроенные шкафы до потолка и резной дверной портал',
    place: 'Москва',
    image: 'images/work-bedroom-wardrobes.jpg',
    summary: 'Симметричные шкафы в матовой серо-бежевой эмали с латунными ручками, встроенные вплотную к лепному карнизу, и классическая дверь.',
    description:
      'Фасады выполнены в шелковисто-матовой эмали с подбором оттенка под стены и плинтус. Антресольные и основные секции собраны с минимальными зазорами, а дверной блок справа дополнен высоким резным порталом.',
    specs: {
      'Материалы': 'МДФ высокой плотности, массив для портала, эмаль',
      'Фурнитура': 'Скрытые петли Blum, вытянутые ручки из латуни',
      'Особенность': 'Точная подгонка к гипсовой лепнине без щелей',
      'Монтаж': 'Под ключ с регулировкой всех фасадов'
    },
    inquiryType: 'Встроенные шкафы или гардеробная'
  },
  {
    id: 'work-fireplace-library',
    categories: ['furniture'],
    categoryLabel: 'Шкафы и библиотеки',
    ratio: 'portrait',
    title: 'Симметричная библиотека из дуба с подсветкой у камина',
    place: 'Москва',
    image: 'images/work-fireplace-library.jpg',
    summary: 'Две встроенные библиотеки от пола до лепного карниза с тёплой LED-подсветкой полок, глухими антресолями и нижними ящиками.',
    description:
      'Стеллажи плотно обрамляют каменный каминный портал и ТВ-зону. В каждую полку фрезерован алюминиевый профиль с рассеивателем под тёплый свет, а рисунок дубового шпона подобран вертикально по всей высоте фасадов.',
    specs: {
      'Материалы': 'Натуральный шпон и массив дуба',
      'Подсветка': 'Скрытый тёплый LED-профиль в каждой полке',
      'Фурнитура': 'Blum с доводчиками, латунные ручки',
      'Комплектация': 'Две библиотеки, нижние тумбы и антресоли'
    },
    inquiryType: 'Библиотека, кабинет или кухня'
  },
  {
    id: 'work-door-portal',
    categories: ['doors'],
    categoryLabel: 'Двери, арки и порталы',
    ratio: 'portrait',
    title: 'Филёнчатая дверь в эмали с резным порталом-аркой',
    place: 'Москва',
    image: 'images/work-door-portal.jpg',
    summary: 'Классическое полотно с резным картушем, высоким каннелированным порталом, бусинным декором и наличниками.',
    description:
      'Дверной блок и высокий декоративный портал вытягивают пропорции комнаты к потолку и объединяют стиль комнаты со встроенным шкафом. Все профили и резной декор выкрашены в единую шелковисто-матовую эмаль.',
    specs: {
      'Материалы': 'Массив бука и МДФ под эмаль',
      'Декор': 'Каннелюры, резной картуш, бусинный молдинг',
      'Фурнитура': 'Скрытые петли, латунная ручка и замок',
      'Покрытие': 'Многослойная износостойкая эмаль'
    },
    inquiryType: 'Двери, арки и резные порталы'
  },
  {
    id: 'work-spiral-glass-stairs',
    categories: ['stairs'],
    categoryLabel: 'Лестницы и балюстрады',
    ratio: 'portrait',
    title: 'Винтовая лестница из тёмного ореха с гнутым стеклом',
    place: 'Московская область',
    image: 'images/work-spiral-glass-stairs.jpg',
    summary: 'Скульптурная винтовая лестница с каннелированным центральным столбом, гнутым деревянным поручнем и стеклянным ограждением.',
    description:
      'Сложная радиусная геометрия: гнуто-клеёный поручень из массива плавно повторяет траекторию подъёма, а закалённое моллированное стекло делает конструкцию лёгкой и пропускает свет по всему первому этажу.',
    specs: {
      'Порода дерева': 'Тёмный орех / тонированный массив дуба',
      'Ограждение': 'Гнутое закалённое стекло триплекс + дерево',
      'Центральный столб': 'Цельный каннелированный столб из массива',
      'Сборка': 'Контрольная примерка в цеху и монтаж на объекте'
    },
    inquiryType: 'Лестница или балюстрада'
  },
  {
    id: 'work-library-closeup',
    categories: ['furniture'],
    categoryLabel: 'Шкафы и библиотеки',
    ratio: 'portrait',
    title: 'Крупный план: дубовая библиотека, латунь и поручень',
    place: 'Москва',
    image: 'images/work-library-closeup.jpg',
    summary: 'Деталь реализации: стыковка шпона, утопленная подсветка, выдвижные ящики с латунной фурнитурой и дубовый поручень.',
    description:
      'Особое внимание уделено деталям: зазоры по дверцам выведены в миллиметр, тёплый оттенок дуба на поручне лестницы точно совпадает с тоном библиотечных полок, а розетки аккуратно интегрированы в заднюю стенку.',
    specs: {
      'Материалы': 'Отборный дуб, натуральный шпон, латунь',
      'Фурнитура': 'Направляющие полного выдвижения Blum',
      'Электрика': 'Скрытая разводка LED-подсветки и розеток',
      'Отделка': 'Матовое масло-лак с сохранением поры дерева'
    },
    inquiryType: 'Библиотека, кабинет или кухня'
  },
  {
    id: 'work-white-oak-stairs',
    categories: ['stairs'],
    categoryLabel: 'Лестницы и балюстрады',
    ratio: 'portrait',
    title: 'Лестница в белой эмали со ступенями из дуба и хромом',
    place: 'Московская область',
    image: 'images/work-white-oak-stairs.jpg',
    summary: 'Двухцветная маршевая лестница: белые тетивы и подступёнки, тёплые дубовые ступени и балясины со вставками из полированного металла.',
    description:
      'Светлое решение для современного классического дома. Заглавный столб украшен зеркальными металлическими вставками, а квадратные балясины с хромированными муфтами подчёркивают чёткий ритм марша.',
    specs: {
      'Материалы': 'Массив дуба (ступени) + эмаль + полированный металл',
      'Покрытие': 'Белая матовая эмаль и износостойкий паркетный лак',
      'Конструкция': 'Закрытая двухмаршевая лестница с площадкой',
      'Монтаж': 'Без видимого крепежа, с примыканием к плинтусу'
    },
    inquiryType: 'Лестница или балюстрада'
  },
  {
    id: 'work-modern-oak-stairs',
    categories: ['stairs'],
    categoryLabel: 'Лестницы и балюстрады',
    ratio: 'portrait',
    title: 'Современная лестница с дубовыми ступенями и подиумом',
    place: 'Московская область',
    image: 'images/work-modern-oak-stairs.jpg',
    summary: 'Минималистичная белая лестница с плавным изгибом подшивки, забежными ступенями из светлого дуба и встроенным подиумом-нишей.',
    description:
      'Установлена у высоких панорамных окон. Вертикальные реечные балясины не перекрывают свет, а основание лестницы переходит в аккуратный дубовый подиум с утопленной нишей под зимний сад или декор.',
    specs: {
      'Порода дерева': 'Светлый дуб натурального оттенка + белая эмаль',
      'Особенности': 'Забежные ступени, подиум-ниша, подоконники в тон',
      'Стиль': 'Современный минимализм / скандинавская классика',
      'Отделка': 'Матовое масло-воск, не скользящее при ходьбе'
    },
    inquiryType: 'Лестница или балюстрада'
  },
  {
    id: 'work-balustrade-ceiling',
    categories: ['ceilings', 'stairs'],
    categoryLabel: 'Потолки и балюстрада',
    ratio: 'portrait',
    title: 'Балюстрада второго этажа, кессонный потолок и буазери',
    place: 'Московская область',
    image: 'images/work-balustrade-ceiling.jpg',
    summary: 'Ограждение антресоли с точёными балясинами и резным фризом, глубокий кессонный потолок под галереей и настенные панели.',
    description:
      'Единый столярный ансамбль двусветной гостиной: резной карниз по периметру перекрытия, кессонный потолок со встроенными светильниками, дверной портал и настенные панели буазери из массива.',
    specs: {
      'Порода дерева': 'Массив дуба в глубокой тонировке',
      'Элементы': 'Балюстрада, кессоны, буазери, резной фриз',
      'Свет': 'Интегрированные потолочные светильники в кессонах',
      'Работа': 'Полный цикл в цеху д. Соболево'
    },
    inquiryType: 'Кессонный потолок или буазери'
  },
  {
    id: 'work-carved-heraldic',
    categories: ['ceilings', 'doors'],
    categoryLabel: 'Резьба и буазери',
    ratio: 'landscape',
    title: 'Резные геральдические панно и классические буазери',
    place: 'Москва',
    image: 'images/carved-panel.jpg',
    summary: 'Объёмная художественная резьба по массиву дуба с патинированием под старую бронзу и парадная отделка стен.',
    description:
      'Ручная доработка рельефа, плетение декоративного багета и многослойное патинирование дают глубокую игру света. Изготавливаем государственные и фамильные гербы, резные панно, капители и порталы.',
    specs: {
      'Порода дерева': 'Цельный массив дуба и бука',
      'Техника': 'Художественная резьба и ручное патинирование',
      'Отделка': 'Тонировка, бронзовая патина, защитный лак',
      'Срок': '3–4 недели на комплект'
    },
    inquiryType: 'Резьба и индивидуальный декор'
  }
];

const REQUISITES_TEXT = [
  'ООО «ЛЕСКВАНТ» (бренд LESKVANTA / «Лескванта»)',
  'ИНН: 7723422889 | КПП: 772301001 | ОГРН: 5157746158862',
  'На рынке с 2000 года (ООО «ЛЕСКВАНТ» зарегистрировано 09.12.2015)',
  'Генеральный директор: Оберюхтин Алексей Александрович (ИНН 501204399621)',
  'Производство: Московская область, д. Соболево (работаем по всей России)',
  'Салон / офис: г. Москва, ул. Шоссейная, д. 90, корп. 13',
  'Юридический адрес: 109382, г. Москва, ул. Цимлянская, д. 3, корп. 2',
  'Телефоны: +7 (495) 772-07-34, +7 (925) 772-07-34',
  'Email: info@leskvanta.ru | Сайт: leskvanta.ru'
].join('\n');

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('portfolioGrid');
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const modal = document.getElementById('projectModal');
  const modalImage = document.getElementById('modalImage');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalLocation = document.getElementById('modalLocation');
  const modalDesc = document.getElementById('modalDesc');
  const modalSpecs = document.getElementById('modalSpecs');
  const modalCounter = document.getElementById('modalCounter');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');
  const modalInquireBtn = document.getElementById('modalInquireBtn');
  const toastEl = document.getElementById('toast');

  let currentFilter = 'all';
  let visibleProjects = [...PROJECTS];
  let modalList = [...PROJECTS];
  let activeModalIndex = 0;
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.setAttribute('aria-hidden', 'false');
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
      toastEl.setAttribute('aria-hidden', 'true');
    }, 2400);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---------- Портфолио реальных работ ---------- */
  function getFilteredProjects(filter) {
    if (filter === 'all') return [...PROJECTS];
    const allWithHero = [HERO_PROJECT, ...PROJECTS];
    return allWithHero.filter((item) => item.categories.includes(filter));
  }

  function renderProjects(filter) {
    currentFilter = filter;
    visibleProjects = getFilteredProjects(filter);

    if (!grid) return;
    grid.innerHTML = visibleProjects
      .map((project, idx) => {
        const landscapeClass = project.ratio === 'landscape' ? ' is-landscape' : '';
        return `
          <article class="project-card${landscapeClass}" data-index="${idx}" tabindex="0" role="button" aria-label="Открыть работу: ${escapeHtml(project.title)}">
            <div class="project-media">
              <img src="${project.image}" alt="${escapeHtml(project.title)}" loading="${idx < 3 ? 'eager' : 'lazy'}">
            </div>
            <div class="project-meta-top">
              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              <span class="project-place">${escapeHtml(project.place)}</span>
            </div>
            <p class="project-summary">${escapeHtml(project.summary)}</p>
            <span class="project-tags">${escapeHtml(project.categoryLabel)} · ${escapeHtml(project.specs['Порода дерева'] || project.specs['Материалы'])}</span>
          </article>
        `;
      })
      .join('');
  }

  function setActiveFilter(nextFilter) {
    filterTabs.forEach((tab) => {
      const active = tab.dataset.filter === nextFilter;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    renderProjects(nextFilter);
  }

  renderProjects('all');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const nextFilter = tab.dataset.filter;
      if (nextFilter === currentFilter) return;
      setActiveFilter(nextFilter);
    });
  });

  /* Клик по направлению в блоке «Что мы делаем» переключает фильтр портфолио */
  document.querySelectorAll('[data-jump-filter]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetFilter = link.dataset.jumpFilter;
      if (targetFilter) setActiveFilter(targetFilter);
    });
  });

  /* Открытие главного объекта из Hero */
  const heroTrigger = document.getElementById('heroProjectTrigger');
  if (heroTrigger) {
    const openHeroModal = () => openModal(0, [HERO_PROJECT, ...PROJECTS]);
    heroTrigger.addEventListener('click', openHeroModal);
    heroTrigger.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openHeroModal();
      }
    });
  }

  grid?.addEventListener('click', (event) => {
    const card = event.target.closest('.project-card');
    if (!card) return;
    openModal(Number(card.dataset.index), visibleProjects);
  });

  grid?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const card = event.target.closest('.project-card');
    if (!card) return;
    event.preventDefault();
    openModal(Number(card.dataset.index), visibleProjects);
  });

  /* ---------- Модальное окно ---------- */
  function populateModal(index) {
    activeModalIndex = (index + modalList.length) % modalList.length;
    const project = modalList[activeModalIndex];
    if (!project) return;

    modalCounter.textContent = `${activeModalIndex + 1} / ${modalList.length}`;
    modalImage.src = project.image;
    modalImage.alt = project.title;
    modalCategory.textContent = project.categoryLabel;
    modalTitle.textContent = project.title;
    modalLocation.textContent = project.place;
    modalDesc.textContent = project.description;

    modalSpecs.innerHTML = Object.entries(project.specs)
      .map(
        ([label, value]) => `
        <div class="modal-spec-row">
          <dt>${escapeHtml(label)}</dt>
          <dd>${escapeHtml(value)}</dd>
        </div>
      `
      )
      .join('');
  }

  function openModal(index, list) {
    if (list) modalList = [...list];
    populateModal(index);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  modal?.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  modalPrev?.addEventListener('click', () => populateModal(activeModalIndex - 1));
  modalNext?.addEventListener('click', () => populateModal(activeModalIndex + 1));

  modalInquireBtn?.addEventListener('click', () => {
    const project = modalList[activeModalIndex];
    closeModal();
    const select = document.getElementById('projectType');
    const message = document.getElementById('clientMessage');
    if (select && project?.inquiryType) {
      select.value = project.inquiryType;
    }
    if (message && project) {
      message.value = `Интересует похожий проект: «${project.title}».`;
    }
    document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('clientName')?.focus(), 450);
  });

  document.addEventListener('keydown', (event) => {
    if (!modal?.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'ArrowLeft') populateModal(activeModalIndex - 1);
    if (event.key === 'ArrowRight') populateModal(activeModalIndex + 1);
  });

  /* Панелька «Резной герб» на главном экране */
  const openCrestModal = () => openModal(0, CREST_SHOWCASE);
  document.getElementById('crestViewBtn')?.addEventListener('click', openCrestModal);
  const crestMediaTrigger = document.getElementById('crestViewTrigger');
  if (crestMediaTrigger) {
    crestMediaTrigger.addEventListener('click', openCrestModal);
    crestMediaTrigger.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openCrestModal();
      }
    });
  }

  document.getElementById('crestBuyBtn')?.addEventListener('click', () => {
    const select = document.getElementById('projectType');
    const message = document.getElementById('clientMessage');
    if (select) select.value = 'Резной герб РФ из массива';
    if (message) {
      message.value = 'Хочу купить / заказать резной герб РФ из массива дуба. Подскажите наличие, размеры и стоимость.';
    }
    document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('clientName')?.focus(), 450);
  });

  /* Кнопка блока Дизайнерский проект */
  document.getElementById('orderDesignBtn')?.addEventListener('click', () => {
    const select = document.getElementById('projectType');
    const message = document.getElementById('clientMessage');
    if (select) select.value = 'Дизайнерский проект с командой';
    if (message && !message.value.trim()) {
      message.value = 'Хочу разработать индивидуальный дизайн-проект вместе с вашей командой.';
    }
    document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('clientName')?.focus(), 450);
  });

  /* ---------- Копирование реквизитов ---------- */
  async function copyText(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        helper.remove();
      }
      showToast(label || 'Скопировано в буфер обмена');
    } catch {
      showToast('Не удалось скопировать автоматически');
    }
  }

  document.querySelectorAll('.copy-inline').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.copy;
      if (value) copyText(value, `Скопировано: ${value}`);
    });
  });

  document.getElementById('copyRequisitesBtn')?.addEventListener('click', () => {
    copyText(REQUISITES_TEXT, 'Реквизиты ООО «ЛЕСКВАНТ» скопированы');
  });

  /* ---------- Мобильное меню ---------- */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function setDrawerOpen(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('no-scroll', open);
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!expanded);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  /* ---------- Подсветка активного раздела в шапке ---------- */
  const navLinks = Array.from(document.querySelectorAll('.main-nav a[href^="#"]'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('is-current', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-32% 0px -58% 0px' }
    );

    observedSections.forEach((sec) => observer.observe(sec));
  }

  /* ---------- Cookie-уведомление (152-ФЗ) ---------- */
  const cookieBanner = document.getElementById('cookieBanner');
  const COOKIE_KEY = 'leskvanta_cookie_consent_v1';

  if (cookieBanner) {
    let savedChoice = null;
    try {
      savedChoice = localStorage.getItem(COOKIE_KEY);
    } catch {
      savedChoice = null;
    }

    if (!savedChoice) {
      cookieBanner.hidden = false;
    }

    const saveCookieChoice = (choice) => {
      try {
        localStorage.setItem(COOKIE_KEY, choice);
      } catch {
        // ignore storage restrictions
      }
      cookieBanner.hidden = true;
    };

    document.getElementById('cookieAcceptAll')?.addEventListener('click', () => saveCookieChoice('all'));
    document.getElementById('cookieEssential')?.addEventListener('click', () => saveCookieChoice('essential'));
  }

  /* ---------- Форма обратной связи -> POST /api/lead (Telegram-бот) ---------- */
  const form = document.getElementById('inquiryForm');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitLeadBtn');

  if (form && formStatus) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const name = form.elements.name.value.trim();
      const phone = form.elements.phone.value.trim();
      const city = form.elements.city.value.trim();
      const type = form.elements.type.value;
      const message = form.elements.message.value.trim();
      const website = form.elements.website.value;
      const consent = form.elements.consent.checked;
      const marketingConsent = form.elements.marketingConsent.checked;

      if (name.length < 2 || phone.length < 6) {
        formStatus.textContent = 'Пожалуйста, укажите имя и контактный телефон или Telegram.';
        formStatus.classList.add('is-error');
        formStatus.hidden = false;
        return;
      }

      if (!consent) {
        formStatus.textContent = 'Для отправки заявки нужно отметить согласие на обработку персональных данных (152-ФЗ).';
        formStatus.classList.add('is-error');
        formStatus.hidden = false;
        return;
      }

      const origBtnText = submitBtn ? submitBtn.textContent : 'Отправить заявку';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправляем...';
      }
      formStatus.hidden = true;

      try {
        const res = await fetch('/api/lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            phone,
            city,
            type,
            message,
            website,
            consent,
            marketingConsent,
            pageUrl: window.location.href
          })
        });

        const data = await res.json().catch(() => ({}));

        if (!res.ok || !data.ok) {
          throw new Error(data.error || 'Не удалось отправить заявку. Попробуйте ещё раз.');
        }

        const leadNum = data.leadId ? ` (${escapeHtml(data.leadId)})` : '';
        formStatus.classList.remove('is-error');
        formStatus.innerHTML = `
          Спасибо, ${escapeHtml(name)}! Заявка${leadNum} по&nbsp;направлению «${escapeHtml(type)}» принята.
          Мы свяжемся с&nbsp;вами по&nbsp;контакту ${escapeHtml(phone)}.
        `;
        formStatus.hidden = false;
        form.reset();
      } catch (err) {
        const mailSubject = encodeURIComponent(`Заявка с сайта Лескванта: ${type}`);
        const mailBody = encodeURIComponent(
          `Имя: ${name}\nКонтакт: ${phone}\nГород: ${city || '—'}\nНаправление: ${type}\nКомментарий: ${message || '—'}`
        );
        formStatus.classList.add('is-error');
        formStatus.innerHTML = `
          ${escapeHtml(err.message || 'Ошибка при отправке.')}
          Вы можете позвонить нам <a href="tel:+74957720734" style="text-decoration: underline;">+7 (495) 772-07-34</a>
          или отправить заявку на&nbsp;<a href="mailto:info@leskvanta.ru?subject=${mailSubject}&body=${mailBody}" style="text-decoration: underline;">info@leskvanta.ru</a>.
        `;
        formStatus.hidden = false;
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = origBtnText;
        }
      }
    });
  }
});
