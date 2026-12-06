/* ==========================================================================
   Лескванта — библиотека 94 реальных работ, фильтры, лайтбокс, cookie, Telegram API
   ========================================================================== */

const CATEGORY_META = {
  stairs: { label: 'Лестницы и балюстрады', inquiry: 'Лестница или балюстрада' },
  cabinets: { label: 'Шкафы и гардеробные', inquiry: 'Встроенные шкафы или гардеробная' },
  libraries: { label: 'Библиотеки и кабинеты', inquiry: 'Библиотека, кабинет или кухня' },
  doors: { label: 'Двери, арки и порталы', inquiry: 'Двери, арки и резные порталы' },
  panels: { label: 'Потолки и буазери', inquiry: 'Кессонный потолок или буазери' },
  furniture: { label: 'Мебель, столы и резьба', inquiry: 'Резьба и индивидуальный декор' }
};

const CREST_SHOWCASE = [
  {
    id: 'heraldic-crest-studio',
    category: 'furniture',
    categoryLabel: 'В наличии и на заказ · Ручная резьба',
    title: 'Резной герб РФ из массива дуба в плетёной раме',
    place: 'Доставка по всей России',
    image: 'images/work-heraldic-crest.jpg',
    description:
      'Авторская работа мастеров-резчиков Лескванты. Щит и объёмный барельеф двуглавого орла вырезаны из отборного массива дуба, вручную тонированы и патинированы под старую бронзу, оформлены в резной лавровый багет. Подходит для кабинета руководителя, приёмной или статусного подарка.',
    specs: {
      'Материал': 'Цельный массив дуба и бука камерной сушки',
      'Отделка': 'Ручная резьба, тонировка, бронзовая патина, матовый лак',
      'Рама': 'Резной плетёный лавровый багет',
      'Наличие': 'Есть в наличии / изготовление на заказ от 2–3 недель',
      'Доставка': 'Москва, МО и отправка по всей России'
    },
    inquiryType: 'Резной герб РФ из массива'
  },
  {
    id: 'heraldic-crest-pair-live',
    category: 'furniture',
    categoryLabel: 'Живое фото готовой пары · Ручная резьба',
    title: 'Парные резные гербы с бронзовым патинированием',
    place: 'Цех в д. Соболево, МО',
    image: 'images/work-heraldic-pair.jpg',
    description:
      'Живая фотография двух готовых изделий из нашего цеха. Можно заказать как один герб, так и парный комплект в едином тоне дерева и патины — каждый экземпляр доводится вручную и покрывается защитным лаком.',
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
    category: 'furniture',
    categoryLabel: 'Пример в интерьере · Кабинет',
    title: 'Резной герб в составе классических буазери кабинета',
    place: 'Москва',
    image: 'images/carved-panel.jpg',
    description:
      'Помимо отдельного настенного панно, можем вписать резной герб (государственный, ведомственный или фамильный) прямо в деревянную обшивку кабинета, библиотеку или парадный портал в одном цвете с остальной столяркой.',
    specs: {
      'Материал': 'Массив дуба, художественная резьба',
      'Формат': 'Настенное панно или встроенный элемент буазери',
      'Срок': 'От 2 до 4 недель'
    },
    inquiryType: 'Резной герб РФ из массива'
  }
];

const HERO_PROJECT = {
  id: 'work-classic-staircase',
  category: 'stairs',
  categoryLabel: 'Лестницы и потолки',
  title: 'Маршевая лестница из массива дуба и кессонный потолок',
  place: 'Московская область',
  image: 'images/work-classic-staircase.jpg',
  material: 'Отборный массив дуба',
  description:
    'Комплексная отделка двусветного холла: лестничный марш с точёными балясинами и резными столбами, балюстрада второго этажа, настенные панели буазери, экран радиатора и кессонный потолок вокруг светового фонаря из единой партии дуба.',
  specs: {
    'Порода дерева': 'Отборный массив дуба',
    'Элементы': 'Лестница, балюстрада, буазери, кессонный потолок',
    'Детали': 'Резные навершия-шишки, подступёнки с фрезеровкой',
    'Покрытие': 'Тонировка и износостойкий полуматовый лак'
  },
  inquiryType: 'Лестница или балюстрада'
};

function makeWork(id, category, title, image, material, desc) {
  const meta = CATEGORY_META[category];
  const versionedImage = image.startsWith('images/gallery/') ? `${image}?v=2` : image;
  return {
    id,
    category,
    categoryLabel: meta.label,
    title,
    place: 'Производство Лескванта · д. Соболево',
    image: versionedImage,
    material,
    description:
      desc ||
      `Выполнено по индивидуальному проекту на нашем производстве в д. Соболево. Материал: ${material}. Полный цикл: замер, проектирование, покраска в камере, доставка и монтаж на объекте.`,
    specs: {
      'Категория': meta.label,
      'Материалы': material,
      'Производство': 'Собственный цех, д. Соболево (МО)',
      'География': 'Доставка и монтаж по всей России'
    },
    inquiryType: meta.inquiry
  };
}

// Полная библиотека: сначала отобранные флагманские и отретушированные работы, затем весь отсортированный архив
const PROJECTS = [
  // --- ФЛАГМАНСКИЕ РАБОТЫ (11 отретушированных шоукейсов) ---
  makeWork('work-fireplace-library', 'libraries', 'Симметричная библиотека из дуба с LED-подсветкой у камина', 'images/work-fireplace-library.jpg', 'Шпон и массив дуба, LED-профиль, Blum', 'Две встроенные библиотеки от пола до лепного карниза вокруг каменного камина и ТВ-зоны со скрытой тёплой подсветкой каждой полки и латунной фурнитурой.'),
  makeWork('work-spiral-glass-stairs', 'stairs', 'Винтовая лестница из тёмного ореха с гнутым стеклом', 'images/work-spiral-glass-stairs.jpg', 'Тёмный орех, гнутый триплекс, каннелированный столб', 'Скульптурная винтовая лестница с цельным каннелированным столбом, гнуто-клеёным поручнем и ограждением из закалённого моллированного стекла.'),
  makeWork('work-door-portal', 'doors', 'Филёнчатая дверь в эмали с резным порталом-аркой', 'images/work-door-portal.jpg', 'Массив бука, МДФ, матовая эмаль, латунь', 'Классическое полотно с резным картушем, высоким каннелированным порталом, бусинным молдингом и латунной фурнитурой в едином тоне со встроенным шкафом.'),
  makeWork('work-mansard-ceiling', 'panels', 'Мансардный кессонный потолок, балюстрада и кабинет', 'images/work-mansard-ceiling.jpg', 'Массив и шпон дуба, стекло с раскладкой', 'Облицовка сложной наклонной кровли глубокими дубовыми кессонами, точёная балюстрада с резными шишками и встроенные витрины кабинета.'),
  makeWork('work-bedroom-wardrobes', 'cabinets', 'Встроенные шкафы до потолка в спальне и резной портал', 'images/work-bedroom-wardrobes.jpg', 'Матовая эмаль, массив, латунные ручки, Blum', 'Симметричные шкафы в шелковисто-матовой серо-бежевой эмали с точной подгонкой к лепному карнизу без зазоров и классический дверной портал.'),
  makeWork('work-white-oak-stairs', 'stairs', 'Лестница в белой эмали со ступенями из дуба и хромом', 'images/work-white-oak-stairs.jpg', 'Массив дуба, белая эмаль, полированный металл', 'Двухцветная маршевая лестница с тёплыми дубовыми ступенями, зеркальными вставками в заглавном столбе и хромированными муфтами на балясинах.'),
  makeWork('work-modern-oak-stairs', 'stairs', 'Современная лестница с дубовыми ступенями и подиумом', 'images/work-modern-oak-stairs.jpg', 'Светлый дуб, белая эмаль, масло-воск', 'Минималистичная лестница с плавной подшивкой, забежными ступенями из светлого дуба, вертикальными рейками и встроенным подиумом-нишей у окон.'),
  makeWork('work-library-closeup', 'libraries', 'Деталь дубовой библиотеки: шпон, латунь и поручень', 'images/work-library-closeup.jpg', 'Отборный дуб, латунная фурнитура, LED-подсветка', 'Стыковка вертикального шпона дуба, утопленная тёплая подсветка полок, выдвижные ящики с латунными ручками и лестничный поручень в один тон.'),
  makeWork('work-balustrade-ceiling', 'panels', 'Балюстрада второго этажа, кессонный потолок и буазери', 'images/work-balustrade-ceiling.jpg', 'Массив дуба в глубокой тонировке', 'Ограждение антресоли с точёными балясинами и резным фризом, глубокий кессонный потолок под галереей со встроенным светом и стеновые панели.'),
  makeWork('work-heraldic-crest', 'furniture', 'Резной герб РФ из массива дуба в плетёной раме', 'images/work-heraldic-crest.jpg', 'Цельный массив дуба и бука, бронзовая патина', 'Объёмная ручная резьба по массиву с патинированием под старую бронзу и лавровым багетом. Доступно в наличии и на заказ с доставкой по всей РФ.'),
  makeWork('carved-panel', 'furniture', 'Резное геральдическое панно в составе буазери', 'images/carved-panel.jpg', 'Массив дуба, художественная резьба, патина', 'Интеграция объёмного резного герба в классическую деревянную обшивку парадного кабинета.'),

  // --- ЛЕСТНИЦЫ И БАЛЮСТРАДЫ (архив работ) ---
  makeWork('tg-004', 'stairs', 'Лестница из ореха со стеклянным ограждением и подсветкой', 'images/gallery/tg-004.jpg', 'Массив ореха, закалённое стекло, LED-подсветка ступеней'),
  makeWork('tg-008', 'stairs', 'Дубовая лестница с подсветкой, буазери и двустворчатой дверью', 'images/gallery/tg-008.jpg', 'Массив дуба, стекло, LED-подсветка, стеновые панели'),
  makeWork('tg-036', 'stairs', 'Парадная двухмаршевая лестница из тёмного дуба в холле', 'images/gallery/tg-036.jpg', 'Тонированный дуб, точёные балясины, кессонный потолок'),
  makeWork('tg-088', 'stairs', 'Монолитная лестница в тёмном дубе со стеклянной стеной', 'images/gallery/tg-088.jpg', 'Тёмный массив дуба, высокое закалённое стекло'),
  makeWork('tg-125', 'stairs', 'Лестница в парадном холле с дверным порталом и панелями', 'images/gallery/tg-125.jpg', 'Массив дуба, резной портал, настенные буазери'),
  makeWork('tg-001', 'stairs', 'Двухцветная лестница: белая эмаль, массивный столб и тёмные ступени', 'images/gallery/tg-001.jpg', 'Массив дуба, белая матовая эмаль'),
  makeWork('tg-011', 'stairs', 'Фронтальный вид лестницы с подсветкой каждой ступени', 'images/gallery/tg-011.jpg', 'Массив ореха, скрытая подсветка, безрамное стекло'),
  makeWork('tg-022', 'stairs', 'Светлая маршевая лестница из натурального ясеня', 'images/gallery/tg-022.jpg', 'Светлый массив ясеня под натуральным маслом'),
  makeWork('tg-023', 'stairs', 'Поворотная лестница из светлого ясеня с точёными балясинами', 'images/gallery/tg-023.jpg', 'Массив ясеня, точёный столб и поручень'),
  makeWork('tg-031', 'stairs', 'Классическая лестница из тонированного дуба в деревянном доме', 'images/gallery/tg-031.jpg', 'Тонированный массив дуба, подлестничный шкаф'),
  makeWork('tg-106', 'stairs', 'Поворотная лестница с пригласительными ступенями и шкафом под маршем', 'images/gallery/tg-106.jpg', 'Белая эмаль, ступени и поручень из дуба'),
  makeWork('tg-003', 'stairs', 'Прямой марш: белые подступёнки и тёмные дубовые ступени', 'images/gallery/tg-003.jpg', 'Массив дуба, эмаль Tikkurila'),
  makeWork('tg-111', 'stairs', 'Балюстрада в белой эмали с хромированной фурнитурой', 'images/gallery/tg-111.jpg', 'Массив дуба, белая эмаль, полированный хром'),
  makeWork('tg-112', 'stairs', 'Крупный план столба с зеркальными вставками и дубовых ступеней', 'images/gallery/tg-112.jpg', 'Эмаль, нержавеющая сталь, массив дуба'),
  makeWork('tg-113', 'stairs', 'Вид сверху на двухмаршевую лестницу с белым ограждением', 'images/gallery/tg-113.jpg', 'Массив дуба, эмаль, хром'),

  // --- ШКАФЫ, ГАРДЕРОБНЫЕ И ПРИХОЖИЕ ---
  makeWork('tg-030', 'cabinets', 'Белый встроенный шкаф с зеркалами и резным карнизом', 'images/gallery/tg-030.jpg', 'Белая эмаль, зеркальные полотна с фацетом, резьба'),
  makeWork('tg-032', 'cabinets', 'Гардеробная со складными рифлёными фасадами из тёмного шпона', 'images/gallery/tg-032.jpg', 'Рифлёный шпон дуба, складные механизмы Hettich, LED'),
  makeWork('tg-078', 'cabinets', 'Внутреннее наполнение шкафа со встроенной подсветкой полок', 'images/gallery/tg-078.jpg', 'Шпон тёмного дуба, LED-подсветка, фурнитура Blum'),
  makeWork('tg-026', 'cabinets', 'Классический резной шкаф-витрина из массива дуба со стеклом', 'images/gallery/tg-026.jpg', 'Массив дуба, ручная резьба, патина, стекло'),
  makeWork('tg-027', 'cabinets', 'Деталь резной колонны и патинированных филёнок шкафа', 'images/gallery/tg-027.jpg', 'Массив дуба, резьба, бронзовая патина'),
  makeWork('tg-052', 'cabinets', 'Встроенная гостиная-витрина с тёплой подсветкой из массива', 'images/gallery/tg-052.jpg', 'Тонированный дуб, скрытая LED-подсветка, Blum'),
  makeWork('tg-034', 'cabinets', 'Встроенная стенка с ТВ-нишей и антресолями из тёмного дуба', 'images/gallery/tg-034.jpg', 'Массив и шпон морёного дуба'),
  makeWork('tg-044', 'cabinets', 'Белый классический буфет-витрина с серебряной патиной', 'images/gallery/tg-044.jpg', 'Массив, эмаль с патиной, резной цоколь, стекло'),
  makeWork('tg-050', 'cabinets', 'Прихожая из массива дуба с вешалкой, шкафчиком и банкеткой', 'images/gallery/tg-050.jpg', 'Массив и шпон дуба, резная кромка, мягкая банкетка'),
  makeWork('tg-051', 'cabinets', 'Комплексная прихожая с реечной перегородкой и стеклянной дверью', 'images/gallery/tg-051.jpg', 'Массив дуба, вертикальные рейки, дверь со стеклом'),
  makeWork('tg-070', 'cabinets', 'Встроенный стеллаж из натурального дуба с дверями в один тон', 'images/gallery/tg-070.jpg', 'Светлый дуб под матовым лаком'),
  makeWork('tg-109', 'cabinets', 'Встроенные шкафы с подсветкой и тумба для ванной комнаты', 'images/gallery/tg-109.jpg', 'Влагостойкий шпон дуба, LED-подсветка, камень'),
  makeWork('tg-110', 'cabinets', 'Угловой шкаф-витрина и ТВ-панель в тёмном орехе', 'images/gallery/tg-110.jpg', 'Шпон тёмного ореха, дымчатое стекло'),

  // --- БИБЛИОТЕКИ, КАБИНЕТЫ И ПЕРЕГОВОРНЫЕ ---
  makeWork('tg-007', 'libraries', 'Парадная переговорная-библиотека: стеллажи, панели и большой стол', 'images/gallery/tg-007.jpg', 'Массив и шпон дуба, встроенная подсветка полок'),
  makeWork('tg-006', 'libraries', 'Встроенная домашняя библиотека и панели из светлого дуба', 'images/gallery/tg-006.jpg', 'Светлый брашированный дуб, скрытая подсветка'),
  makeWork('tg-144', 'libraries', 'Парадный классический кабинет с кессонами, библиотекой и дверью', 'images/gallery/tg-144.jpg', 'Массив дуба, кессонный потолок, резные пилястры'),
  makeWork('tg-041', 'libraries', 'Библиотека с круглой центральной секцией и резными пилястрами', 'images/gallery/tg-041.jpg', 'Массив дуба, фигурная столярка, ручная резьба'),
  makeWork('tg-042', 'libraries', 'Библиотека с круглой композицией и дверным блоком в едином стиле', 'images/gallery/tg-042.jpg', 'Массив дуба, резьба, филёнчатая дверь со стеклом'),
  makeWork('tg-071', 'libraries', 'Кабинет руководителя с брифинг-приставкой и буазери', 'images/gallery/tg-071.jpg', 'Массив и шпон ореха, кожаная вставка, панели стен'),
  makeWork('tg-068', 'libraries', 'Навесные книжные шкафы, буазери и рабочий стол в кабинете', 'images/gallery/tg-068.jpg', 'Тонированный дуб, кожа, классический профиль'),
  makeWork('tg-074', 'libraries', 'Классический книжный шкаф с витражным стеклом из красного дерева', 'images/gallery/tg-074.jpg', 'Тонированный массив, резные капители, стекло'),
  makeWork('tg-075', 'libraries', 'Большая домашняя библиотека во всю стену из массива дуба', 'images/gallery/tg-075.jpg', 'Массив и шпон дуба, верхние витрины со стеклом'),
  makeWork('tg-014', 'libraries', 'Высокий книжный шкаф со стеклянными фасадами в тёмном дубе', 'images/gallery/tg-014.jpg', 'Морёный дуб, закалённое стекло, классический карниз'),
  makeWork('tg-009', 'libraries', 'Классическая стенка-библиотека с ТВ-нишей из массива', 'images/gallery/tg-009.jpg', 'Массив дуба, классические пилястры, Blum'),
  makeWork('tg-133', 'libraries', 'Письменный стол руководителя из массива с кожаной вставкой', 'images/gallery/tg-133.jpg', 'Тонированный массив дуба, натуральная кожа'),

  // --- ДВЕРИ, АРКИ И ПОРТАЛЫ ---
  makeWork('tg-094', 'doors', 'Классическая деревянная арка, дверные порталы и комод в холле', 'images/gallery/tg-094.jpg', 'Массив дуба, радиусная арка, порталы и мебель'),
  makeWork('tg-087', 'doors', 'Холл с дубовыми дверями, порталами и мягкой стеновой панелью', 'images/gallery/tg-087.jpg', 'Массив дуба, филёнчатые двери, порталы'),
  makeWork('tg-033', 'doors', 'Классическая белая дверь с золотой патиной и резным порталом', 'images/gallery/tg-033.jpg', 'Массив, кремовая эмаль, золотое патинирование'),
  makeWork('tg-013', 'doors', 'Двустворчатая распашная дверь со стеклом и карнизом из массива', 'images/gallery/tg-013.jpg', 'Тёмный массив дуба, расстекловка, резной карниз'),
  makeWork('tg-060', 'doors', 'Двустворчатая дверь с классической расстекловкой в холле', 'images/gallery/tg-060.jpg', 'Массив дуба, стекло с фацетом, латунные ручки'),
  makeWork('tg-076', 'doors', 'Двустворчатая тёмная дверь со стеклянными медальонами и латунью', 'images/gallery/tg-076.jpg', 'Морёный дуб, фигурная расстекловка, латунь'),
  makeWork('tg-012', 'doors', 'Межкомнатная дверь со стеклом и высоким карнизом из тёмного дуба', 'images/gallery/tg-012.jpg', 'Тёмный массив дуба, наличники с капителью'),
  makeWork('tg-061', 'doors', 'Одностворчатая филёнчатая дверь со стеклом в единой серии', 'images/gallery/tg-061.jpg', 'Массив дуба, фацетное стекло'),
  makeWork('tg-072', 'doors', 'Дубовая дверь с геометрической расстекловкой в глубоком портале', 'images/gallery/tg-072.jpg', 'Натуральный массив дуба, матовое масло'),
  makeWork('tg-083', 'doors', 'Современная поворотная дверь и стеновые панели в красной эмали', 'images/gallery/tg-083.jpg', 'МДФ с фрезеровкой, матовая эмаль по RAL, скрытый короб'),
  makeWork('tg-116', 'doors', 'Дверные блоки из массива дуба в едином тоне с буазери', 'images/gallery/tg-116.jpg', 'Отборный массив дуба, стеновые панели'),
  makeWork('tg-123', 'doors', 'Деталь дубовой филёнчатой двери с карнизом и панелями стен', 'images/gallery/tg-123.jpg', 'Массив дуба, латунная фурнитура'),

  // --- ПОТОЛКИ, БУАЗЕРИ И ОТДЕЛКА ---
  makeWork('tg-038', 'panels', 'Двусветный холл: балюстрада, остеклённые порталы и отделка массивом', 'images/gallery/tg-038.jpg', 'Тонированный массив дуба, витражные двери, балюстрада'),
  makeWork('tg-039', 'panels', 'Комплексная отделка гостиной и переходов второго этажа массивом', 'images/gallery/tg-039.jpg', 'Массив дуба, балюстрада, дверные порталы'),
  makeWork('tg-020', 'panels', 'Отделка гостиной шпоном корня дерева, порталы и ТВ-тумба', 'images/gallery/tg-020.jpg', 'Шпон корня дерева, массив, глянцевый лак'),
  makeWork('tg-021', 'panels', 'Стеновые панели из шпона корня с классическими пилястрами', 'images/gallery/tg-021.jpg', 'Шпон корня, резные молдинги, тумба'),
  makeWork('tg-069', 'panels', 'Галерея-коридор с классическими буазери и серией дубовых дверей', 'images/gallery/tg-069.jpg', 'Массив дуба, непрерывные буазери, порталы'),
  makeWork('tg-085', 'panels', 'Реечная стеновая панель и потолочные балки со встроенным светом', 'images/gallery/tg-085.jpg', 'Шпон дуба, линейные LED-светильники'),
  makeWork('tg-077', 'panels', 'Архитектурная стеновая панель из вертикальных реек тёмного дуба', 'images/gallery/tg-077.jpg', 'Шпонированные рейки, тёмный дуб'),
  makeWork('tg-048', 'panels', 'Вертикальная реечная отделка стен и дверные блоки в холле', 'images/gallery/tg-048.jpg', 'Тонированный дуб, скрытые крепления'),
  makeWork('tg-024', 'panels', 'Классические стеновые панели буазери из массива дуба', 'images/gallery/tg-024.jpg', 'Массив дуба, филёнчатые панели, плинтус'),
  makeWork('tg-139', 'panels', 'Тёмные буазери и дверь из морёного дуба в классическом интерьере', 'images/gallery/tg-139.jpg', 'Морёный дуб, глубокий матовый лак'),
  makeWork('tg-143', 'panels', 'Встроенный подоконник-короб и буазери из тёмного дуба', 'images/gallery/tg-143.jpg', 'Морёный дуб, скрытый короб радиатора'),

  // --- МЕБЕЛЬ, СТОЛЫ, РЕЗЬБА И ГЕРБЫ ---
  makeWork('tg-140', 'furniture', 'Парадная барная стойка с инкрустацией шпоном корня и резьбой', 'images/gallery/tg-140.jpg', 'Шпон корня, массив, золочёная резьба, мрамор'),
  makeWork('tg-141', 'furniture', 'Классический остров-буфет с резными колоннами и золотой патиной', 'images/gallery/tg-141.jpg', 'Шпон корня, массив дуба, резьба с поталью'),
  makeWork('tg-080', 'furniture', 'Радиусная стойка ресепшн в кремовой эмали с золотой патиной', 'images/gallery/tg-080.jpg', 'Гнутые фасады, эмаль, золотая патина, резной декор'),
  makeWork('tg-115', 'furniture', 'Классический резной буфет-сервант ручной работы из массива', 'images/gallery/tg-115.jpg', 'Массив ореха и дуба, ручная резьба, витражное стекло'),
  makeWork('tg-064', 'furniture', 'Круглый обеденный стол из массива дуба на рифлёном основании', 'images/gallery/tg-064.jpg', 'Цельный массив дуба, рифлёное подстолье'),
  makeWork('tg-119', 'furniture', 'Крупный план столешницы круглого стола из массива дуба', 'images/gallery/tg-119.jpg', 'Отборный дуб под матовым износостойким лаком'),
  makeWork('tg-065', 'furniture', 'Стол из шпона корня дерева на резной центральной опоре', 'images/gallery/tg-065.jpg', 'Шпон корня, массив, резная нога и кант'),
  makeWork('tg-066', 'furniture', 'Деталь рисунка столешницы из шпона корня с резным краем', 'images/gallery/tg-066.jpg', 'Шпон корня дерева, глянцевое лакирование'),
  makeWork('tg-045', 'furniture', 'Резная консоль с зеркалом из тёмного дуба в классическом стиле', 'images/gallery/tg-045.jpg', 'Морёный массив дуба, объёмная ручная резьба'),
  makeWork('tg-046', 'furniture', 'Фронтальный вид резного консольного столика и зеркала', 'images/gallery/tg-046.jpg', 'Массив дуба, резное навершие, фацетное зеркало'),
  makeWork('tg-037', 'furniture', 'Резной деревянный киот для иконы с тонкой ручной резьбой', 'images/gallery/tg-037.jpg', 'Массив дуба, многоуровневая церковная резьба'),
  makeWork('tg-091', 'furniture', 'Комплект резных дубовых киотов для храма и иконостаса', 'images/gallery/tg-091.jpg', 'Цельный массив дуба, ручная резьба, патина'),
  makeWork('tg-129', 'furniture', 'Резная тумба из массива дуба с объёмным орнаментом', 'images/gallery/tg-129.jpg', 'Массив дуба, сплошная художественная резьба'),
  makeWork('tg-025', 'furniture', 'Резная тумба ручной работы — боковой ракурс орнамента', 'images/gallery/tg-025.jpg', 'Массив дуба, глубокий резной рельеф'),
  makeWork('tg-029', 'furniture', 'Стойка ресепшн из тёмного дуба с резными накладками и патиной', 'images/gallery/tg-029.jpg', 'Тёмный дуб, объёмный резной декор, бронзовая патина'),
  makeWork('tg-017', 'furniture', 'Длинная парадная стойка и гардеробные секции из дуба', 'images/gallery/tg-017.jpg', 'Массив и шпон дуба, филёнчатые фасады'),
  makeWork('tg-053', 'furniture', 'Гардеробная стойка и секции хранения для общественного холла', 'images/gallery/tg-053.jpg', 'Массив дуба, латунные крючки, износостойкий лак'),
  makeWork('tg-082', 'furniture', 'Угловой классический шкаф-витрина из красного дерева', 'images/gallery/tg-082.jpg', 'Тонированный массив, гнутое/прозрачное стекло'),
  makeWork('tg-107', 'furniture', 'Рабочий письменный стол с цельной дубовой столешницей у окна', 'images/gallery/tg-107.jpg', 'Щит натурального дуба, белая эмаль, выдвижные ящики'),
  makeWork('work-heraldic-pair', 'furniture', 'Парные резные гербы РФ с бронзовым патинированием', 'images/work-heraldic-pair.jpg', 'Массив дуба и бука, бронзовая патина, лавровый багет')
];

const ALL_CATALOG = [HERO_PROJECT, ...PROJECTS];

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
  const libraryMore = document.getElementById('libraryMore');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const showAllBtn = document.getElementById('showAllBtn');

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

  const PAGE_STEP = 18;
  let currentFilter = 'all';
  let visibleLimit = PAGE_STEP;
  let filteredProjects = [...PROJECTS];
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

  /* ---------- Счётчики категорий ---------- */
  function getFilteredList(filter) {
    if (filter === 'all') return [...PROJECTS];
    return ALL_CATALOG.filter((item) => item.category === filter);
  }

  filterTabs.forEach((tab) => {
    const f = tab.dataset.filter;
    const countSpan = tab.querySelector('.tab-count');
    if (countSpan) {
      countSpan.textContent = String(getFilteredList(f).length);
    }
  });

  /* ---------- Рендер библиотеки работ ---------- */
  function renderLibrary() {
    if (!grid) return;
    filteredProjects = getFilteredList(currentFilter);
    const itemsToShow =
      currentFilter === 'all'
        ? filteredProjects.slice(0, visibleLimit)
        : filteredProjects;

    grid.innerHTML = itemsToShow
      .map(
        (project, idx) => `
          <article class="project-card" data-index="${idx}" tabindex="0" role="button" aria-label="Открыть работу: ${escapeHtml(project.title)}">
            <div class="project-media">
              <img src="${project.image}" alt="${escapeHtml(project.title)}" loading="${idx < 6 ? 'eager' : 'lazy'}" decoding="async">
            </div>
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <span class="project-tags">${escapeHtml(project.categoryLabel)} · ${escapeHtml(project.material || '')}</span>
          </article>
        `
      )
      .join('');

    const remaining = filteredProjects.length - itemsToShow.length;
    if (libraryMore) {
      if (currentFilter === 'all' && remaining > 0) {
        libraryMore.hidden = false;
        if (loadMoreBtn) {
          const nextBatch = Math.min(PAGE_STEP, remaining);
          loadMoreBtn.textContent = `Показать ещё ${nextBatch} (осталось ${remaining})`;
        }
      } else {
        libraryMore.hidden = true;
      }
    }
  }

  function setActiveFilter(nextFilter) {
    currentFilter = nextFilter;
    visibleLimit = PAGE_STEP;
    filterTabs.forEach((tab) => {
      const active = tab.dataset.filter === nextFilter;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    renderLibrary();
  }

  renderLibrary();

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const nextFilter = tab.dataset.filter;
      if (nextFilter === currentFilter) return;
      setActiveFilter(nextFilter);
    });
  });

  loadMoreBtn?.addEventListener('click', () => {
    visibleLimit += PAGE_STEP;
    renderLibrary();
  });

  showAllBtn?.addEventListener('click', () => {
    visibleLimit = filteredProjects.length;
    renderLibrary();
  });

  /* Переход в нужную категорию по клику из «Что мы делаем» */
  document.querySelectorAll('[data-jump-filter]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetFilter = link.dataset.jumpFilter;
      if (targetFilter) setActiveFilter(targetFilter);
    });
  });

  /* Главный объект из Hero */
  const heroTrigger = document.getElementById('heroProjectTrigger');
  if (heroTrigger) {
    const openHeroModal = () => openModal(0, ALL_CATALOG);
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
    openModal(Number(card.dataset.index), filteredProjects);
  });

  grid?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const card = event.target.closest('.project-card');
    if (!card) return;
    event.preventDefault();
    openModal(Number(card.dataset.index), filteredProjects);
  });

  /* ---------- Модальное окно (лайтбокс с листанием и свайпом) ---------- */
  function populateModal(index) {
    activeModalIndex = (index + modalList.length) % modalList.length;
    const project = modalList[activeModalIndex];
    if (!project) return;

    modalCounter.textContent = `${activeModalIndex + 1} / ${modalList.length}`;
    modalImage.src = project.image;
    modalImage.alt = project.title;
    modalCategory.textContent = project.categoryLabel;
    modalTitle.textContent = project.title;
    modalLocation.textContent = project.place || '';
    modalDesc.textContent = project.description || '';

    modalSpecs.innerHTML = Object.entries(project.specs || {})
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

  /* Свайп влево/вправо на телефоне в модальном окне */
  let touchStartX = 0;
  modal?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0]?.clientX || 0;
  }, { passive: true });
  modal?.addEventListener('touchend', (e) => {
    const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
    if (Math.abs(dx) > 50) {
      populateModal(dx < 0 ? activeModalIndex + 1 : activeModalIndex - 1);
    }
  }, { passive: true });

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

  /* ---------- Панелька «Резной герб» на главном экране ---------- */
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

  /* ---------- Кнопка блока Дизайнерский проект ---------- */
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
