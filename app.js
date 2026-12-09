(() => {
  'use strict';

  const TX_KEY = 'monetrit.tx.v1';
  const BILL_KEY = 'monetrit.bills.v1';
  const PROFILE_KEY = 'monetrit.profile.v1';
  const CUR_KEY = 'monetrit.currency.v1';
  const NOTIFIED_KEY = 'monetrit.notified.v1';
  const RATE_KEY = 'monetrit.rates.v1';
  const LOG_KEY = 'monetrit.notifylog.v1';
  const SEEN_KEY = 'monetrit.alerts.seen.v1';
  const TAX_KEY = 'monetrit.tax.v1';
  const TAX_OPTS_KEY = 'monetrit.taxopts.v1';
  const SHEET_KEY = 'monetrit.sheet.v1';
  const ASSET_KEY = 'monetrit.assets.v1';
  const THEME_KEY = 'monetrit.theme.v1';
  const SCHEME_KEY = 'monetrit.scheme.v1';
  const LANG_KEY = 'monetrit.lang.v1';
  const PERIOD_KEY = 'monetrit.period.v2';
  const TOUR_KEY = 'monetrit.tour.v1';
  const TAX_ENTITY_KEY = 'monetrit.taxentity.v1';
  const BACKUP_KEY = 'monetrit.autobackup.v1';
  const VERSION_KEY = 'monetrit.version.v1';
  const STATE_VERSION = 2;
  const PERSIST_KEYS = [
    'monetrit.tx.v1', 'monetrit.bills.v1', 'monetrit.profile.v1', 'monetrit.currency.v1',
    'monetrit.tax.v1', 'monetrit.taxopts.v1', 'monetrit.sheet.v1', 'monetrit.assets.v1',
    'monetrit.theme.v1', 'monetrit.scheme.v1', 'monetrit.lang.v1', 'monetrit.period.v2',
    'monetrit.taxentity.v1'
  ];
  const BASE_CUR = 'RUB';

  const EXPENSE_CATEGORIES = ['Продукты', 'Кафе и рестораны', 'Транспорт', 'Жильё', 'Связь и интернет', 'Здоровье', 'Одежда', 'Развлечения', 'Подписки', 'Образование', 'Подарки', 'Путешествия', 'Другое'];
  const INCOME_CATEGORIES = ['Зарплата', 'Аванс', 'Фриланс', 'Инвестиции', 'Кэшбэк', 'Подарки', 'Переводы', 'Другое'];

  const CURRENCIES = {
    RUB: { code: 'RUB', label: 'Российский рубль', short: '₽' },
    USD: { code: 'USD', label: 'Доллар США', short: '$' },
    EUR: { code: 'EUR', label: 'Евро', short: '€' },
    KZT: { code: 'KZT', label: 'Казахстанский тенге', short: '₸' },
    BYN: { code: 'BYN', label: 'Белорусский рубль', short: 'Br' },
    UAH: { code: 'UAH', label: 'Украинская гривна', short: '₴' },
    GEL: { code: 'GEL', label: 'Грузинский лари', short: '₾' },
    TRY: { code: 'TRY', label: 'Турецкая лира', short: '₺' },
    AED: { code: 'AED', label: 'Дирхам ОАЭ', short: 'AED' },
    CNY: { code: 'CNY', label: 'Китайский юань', short: '¥' }
  };

  const PALETTE = [
    '#34d3b2', '#6aa8ff', '#f3c45c', '#ff8f86', '#b78cff', '#43c7e8', '#ffa94d', '#7ddb6f',
    '#f472b6', '#22c55e', '#0ea5e9', '#a855f7', '#f97316', '#eab308', '#64748b', '#fb7185'
  ];
  const AVATAR_ICON = 'icon';
  const AVATARS = [
    '', '🦊', '🐼', '🦉', '🐱', '🚀', '💎', '🌿', '🎯', '🥑', '⚡', '🌙', '🐝',
    '🦄', '🐳', '🌻', '🎧', '🍀', '🐧', '🪐', '🧩', AVATAR_ICON
  ];
  const TABS = ['overview', 'income', 'ops', 'tables', 'bills', 'topics', 'alerts', 'convert', 'taxes', 'profile'];

  const TAX_ENTITIES = [
    { id: 'person', label: 'Физлицо' },
    { id: 'ip', label: 'ИП' },
    { id: 'company', label: 'ООО' }
  ];
  const TAX_ENTITY_DEFAULT = { person: 'income13', ip: 'usn5', company: 'usn5' };

  const AMORT_METHODS = [
    { id: 'linear', name: 'Равномерный', short: 'равномерно', note: 'Одинаковая сумма каждый месяц: стоимость делится на срок.' },
    { id: 'declining', name: 'Уменьшаемый остаток', short: 'по остатку', note: 'Двойная норма к остаточной стоимости: первые месяцы списывается больше, дальше — меньше.' },
    { id: 'syd', name: 'По сумме лет', short: 'по сумме лет', note: 'Кумулятивный метод: большая часть стоимости списывается в первые месяцы срока.' }
  ];

  const TAX_REGIMES = [
    {
      id: 'none', label: 'Без налога', pct: 0, base: 'income',
      entities: ['person', 'ip', 'company'],
      note: 'Ничего не вычитается: показан весь доход периода.'
    },
    {
      id: 'income13', label: 'Подоходный налог 13%', pct: 13, base: 'income',
      entities: ['person', 'ip'],
      note: 'Базовая ставка подоходного налога с доходов физлиц. Повышенная ставка 25% действует для годового дохода свыше 200 000 BYN.'
    },
    {
      id: 'income25', label: 'Подоходный налог 25%', pct: 25, base: 'income',
      entities: ['person'],
      note: 'Повышенная ставка подоходного налога для годового дохода свыше 200 000 BYN. Применяется к превышению, поэтому расчёт здесь — верхняя оценка.'
    },
    {
      id: 'usn5', label: 'Упрощённая система 5%', pct: 5, base: 'income',
      entities: ['ip', 'company'],
      note: 'Упрощённая система налогообложения без налога на добавленную стоимость. Применяется при соблюдении лимитов и видов деятельности. Для отдельных видов ставка может отличаться.'
    },
    {
      id: 'usn6', label: 'Упрощённая система 6%', pct: 6, base: 'income',
      entities: ['ip', 'company'],
      note: 'Вариант упрощённой системы с налогом на добавленную стоимость. Фактическая ставка может отличаться для отдельных видов деятельности, поэтому сумму стоит сверить в инспекции.'
    },
    {
      id: 'profit20', label: 'Налог на прибыль 20%', pct: 20, base: 'profit',
      entities: ['ip', 'company'],
      note: 'Налог на прибыль для организаций. База — доходы периода минус расходы периода. Убыток налогом не облагается; льготы и ставки уточняйте в Налоговом кодексе.'
    }
  ];

  const THEMES = [
    { id: 'teal', name: 'Бирюза', tone: '#34d3b2', tone2: '#5aa2ff', ink: '#0b7f68', bg: '#080d13' },
    { id: 'ocean', name: 'Океан', tone: '#4cc3ff', tone2: '#7c8bff', ink: '#0d6fa8', bg: '#061626' },
    { id: 'emerald', name: 'Изумруд', tone: '#4ade80', tone2: '#22c1a3', ink: '#0c7a46', bg: '#07150f' },
    { id: 'lime', name: 'Лайм', tone: '#c4f042', tone2: '#63d471', ink: '#5c7d0a', bg: '#101508' },
    { id: 'sunset', name: 'Закат', tone: '#ff9c5b', tone2: '#ff5f8f', ink: '#b4531c', bg: '#1a0c0a' },
    { id: 'coral', name: 'Коралл', tone: '#ff7a7a', tone2: '#ffb36b', ink: '#b23a3a', bg: '#1c0e10' },
    { id: 'rose', name: 'Роза', tone: '#f472b6', tone2: '#c084fc', ink: '#b02563', bg: '#1b0b14' },
    { id: 'grape', name: 'Виноград', tone: '#c084fc', tone2: '#818cf8', ink: '#6f2fb3', bg: '#120a1e' },
    { id: 'indigo', name: 'Индиго', tone: '#818cf8', tone2: '#60a5fa', ink: '#3b4bc0', bg: '#0b1020' },
    { id: 'sky', name: 'Небо', tone: '#7dd3fc', tone2: '#38bdf8', ink: '#0e6f9e', bg: '#071521' },
    { id: 'sand', name: 'Песок', tone: '#e2b066', tone2: '#c98a3f', ink: '#8a5a1c', bg: '#171208' },
    { id: 'mono', name: 'Графит', tone: '#d7dde3', tone2: '#9aa6b2', ink: '#3f4b57', bg: '#0f1113' }
  ];
  const LEGACY_THEME_MAP = {
    night: ['teal', 'dark'], light: ['teal', 'light'], mint: ['emerald', 'light'],
    sunset: ['sunset', 'dark'], rose: ['rose', 'dark'], sand: ['sand', 'dark'],
    mono: ['mono', 'dark'], grape: ['grape', 'dark'], ocean: ['ocean', 'dark']
  };

  const TOUR_STEPS = [
    {
      tab: 'overview', target: '#periodControl', title: 'Период и календарь',
      text: 'Переключайте день, неделю, месяц или год. Стрелки листают период, а по клику на дату открывается календарь — выберите любой день.'
    },
    {
      tab: 'overview', target: '.summary-strip', title: 'Ключевые цифры',
      text: 'Баланс за всё время, доходы, расходы и итог выбранного периода пересчитываются сразу, как только вы вводите операцию.'
    },
    {
      tab: 'overview', target: '.add-actions', title: 'Быстрое добавление',
      text: 'Кнопки «Доход» и «Расход» открывают форму с нужным типом, а заметная «Новая операция» всегда под рукой.'
    },
    {
      tab: 'ops', target: '#addOps', title: 'Операции',
      text: 'Все доходы и расходы с фильтрами по типу, категории и поиску. Нажмите на строку, чтобы изменить запись. «Очистить старые» убирает операции старше 90 дней — с отменой.'
    },
    {
      tab: 'income', target: '#incomePeriod', title: 'Доходы отдельно',
      text: 'Все поступления за период собраны на одной вкладке: итог, источники и список. Отсюда доход можно сразу превратить в таблицу.'
    },
    {
      tab: 'tables', target: '#sheetGrid', title: 'Таблицы для расчётов',
      text: 'Редактируемая таблица как в Excel: вводите числа и формулы, добавляйте строки и столбцы, импортируйте и скачивайте CSV. Данные сохраняются на устройстве.'
    },
    {
      tab: 'bills', target: '#billSummary', title: 'Обязательные платежи',
      text: 'Аренда, подписки, кредиты и другие регулярные списания. Выберите неделю, месяц, квартал или год. Напомним за неделю и за день до оплаты.'
    },
    {
      tab: 'topics', target: '#topicsGrid', title: 'Финансовая грамотность',
      text: 'Подходы 50/30/20, «шесть кувшинов» и другие школы финансов. Проценты можно применить к доходу выбранного периода и увидеть суммы.'
    },
    {
      tab: 'alerts', target: '#alertsAction', title: 'Напоминания',
      text: 'Здесь ближайшие и просроченные платежи, журнал напоминаний и включение уведомлений в браузере.'
    },
    {
      tab: 'convert', target: '#convAmount', title: 'Конвертер валют',
      text: 'Введите сумму, выберите валюты или нажмите на быстрые суммы. Курс НБРБ загружается сам, а кнопка ниже переводит все суммы приложения в выбранную валюту.'
    },
    {
      tab: 'taxes', target: '#taxEntity', title: 'Налоги и расчёты',
      text: 'Выберите, кто платит, и режим. Налог можно посчитать из своих доходов или прибыли, либо ввести сумму вручную. Рядом — амортизация покупок.'
    },
    {
      tab: 'profile', target: '#themeGrid', title: 'Оформление и язык',
      text: '12 цветовых гамм, каждая в светлом и тёмном варианте. Рядом — переключатель языка Рус / Eng / Авто. Выбор сохраняется в браузере.'
    },
    {
      tab: 'profile', target: '#downloadCard', title: 'Приложение и поддержка',
      text: 'Мы определяем устройство и предлагаем подходящую версию: телефону — установку приложения, компьютеру — архив. Вопросы пишите на monetrithelper@gmail.com.'
    }
  ];

  /* ---------- i18n (RU / EN) ---------- */
  const EN_TEXT = {
    'Монетрит — ритм ваших денег': 'Monetrit — the rhythm of your money',
    'К содержимому': 'Skip to content',
    'Монетрит': 'Monetrit',
    'ритм ваших денег': 'the rhythm of your money',
    'Обзор': 'Overview',
    'Мои финансы': 'My finances',
    'Операции': 'Entries',
    'Платежи': 'Bills',
    'Темы': 'Topics',
    'Таблицы': 'Tables',
    'Финансовая грамотность': 'Financial literacy',
    'Уведомления': 'Alerts',
    'Напоминания': 'Reminders',
    'Конвертер': 'Converter',
    'Валюты': 'Currencies',
    'Налоги': 'Taxes',
    'Налоги и расчёты': 'Taxes and calculations',
    'Профиль': 'Profile',
    'Период': 'Period',
    'День': 'Day',
    'Неделя': 'Week',
    'Месяц': 'Month',
    'Год': 'Year',
    'Сегодня': 'Today',
    'Всё время': 'All time',
    'Доход': 'Income',
    'Расход': 'Expense',
    'Новая операция': 'New entry',
    'Платёж': 'Bill',
    'Выберите день — период сдвинется': 'Pick a day — the period follows',
    'Быстрый старт': 'Quick start',
    'Наведите порядок в деньгах за три шага': 'Get your money in order in three steps',
    'Добавьте доход, затем расходы и обязательные платежи. Монетрит посчитает баланс, покажет категории и напомнит о дате оплаты.': 'Add income, then expenses and recurring bills. Monetrit calculates the balance, shows categories and reminds you about due dates.',
    'Добавить доход': 'Add income',
    'Добавить расход': 'Add expense',
    'Как это работает': 'How it works',
    'Баланс за всё время': 'All-time balance',
    'нет операций': 'no entries',
    'Доходы': 'Income',
    'Расходы': 'Expenses',
    'Итог за период': 'Period result',
    'доходы минус расходы': 'income minus expenses',
    'Обязательные платежи': 'Recurring bills',
    'Все': 'All',
    'Последние операции': 'Recent entries',
    'Все операции': 'All entries',
    'Доходы и расходы': 'Income and expenses',
    'Расходы по категориям': 'Expenses by category',
    'Все доходы и расходы за выбранный период': 'All income and expenses for the selected period',
    'Очистить старые': 'Clean old',
    'Добавить операцию': 'Add entry',
    'Тип': 'Type',
    'Все типы': 'All types',
    'Категория': 'Category',
    'Поиск': 'Search',
    'Сбросить': 'Reset',
    'Аренда, подписки и другие регулярные списания': 'Rent, subscriptions and other recurring charges',
    'Убрать прошедшие': 'Remove past',
    'В календарь': 'To calendar',
    'Напоминания': 'Reminders',
    'Включите уведомления, чтобы не пропустить платёж.': 'Enable notifications so you never miss a bill.',
    'Включить': 'Enable',
    'Личная карточка, настройки и резервные копии': 'Personal card, settings and backups',
    'Мой профиль': 'My profile',
    'Аватар': 'Avatar',
    'Имя': 'Name',
    'Цвет аватара': 'Avatar color',
    'Показывать суммы в публичной карточке': 'Show amounts on the public card',
    'В ссылке будут имя, цвет и итоги за выбранный месяц. Список операций не передаётся.': 'The link includes your name, color and the selected month totals. The entries list is never shared.',
    'Поделиться': 'Share',
    'Копировать ссылку': 'Copy link',
    'Настройки': 'Settings',
    'Валюта': 'Currency',
    'Во всех суммах приложения': 'For all amounts in the app',
    'Курсы валют': 'Exchange rates',
    'Курс НБРБ загружается…': 'Loading NBRB rates…',
    'Обновить': 'Refresh',
    'Не включены': 'Off',
    'Резервная копия': 'Backup',
    'JSON со всеми операциями и платежами': 'JSON with all entries and bills',
    'Экспорт': 'Export',
    'Импорт': 'Import',
    'Таблица CSV': 'CSV table',
    'Операции за выбранный период': 'Entries for the selected period',
    'Скачать': 'Download',
    'Данные хранятся в этом браузере и никуда не отправляются. Публичная карточка создаётся только по вашей ссылке.': 'Data stays in this browser and is never sent anywhere. The public card exists only through your link.',
    'Оформление': 'Appearance',
    '12 оттенков': '12 palettes',
    'Выберите цветовую гамму, а переключатель «Светлая / Тёмная» мгновенно меняет режим. Выбор сохраняется в этом браузере.': 'Pick a color family; the Light / Dark switch changes the mode instantly. Your choice is saved in this browser.',
    'Режим': 'Mode',
    'Светлая': 'Light',
    'Тёмная': 'Dark',
    'Приложение': 'App',
    'Установите Монетрит на телефон или компьютер': 'Install Monetrit on your phone or computer',
    'Установить': 'Install',
    'Обучение': 'Tour',
    'Короткий тур по всем возможностям приложения': 'A short tour of every part of the app',
    'Пройти заново': 'Replay',
    'Как распределяют бюджет': 'How budgets are split',
    'Подходы, которые используют состоятельные люди и известные школы личных финансов': 'Approaches used by wealthy people and well-known personal finance schools',
    'Материалы носят образовательный характер и не являются инвестиционной рекомендацией. Проценты — ориентиры, а не жёсткие правила: подстраивайте их под свои доходы и цели.': 'Educational material, not investment advice. Percentages are guides, not strict rules — adapt them to your income and goals.',
    'Напоминания о платежах и журнал событий': 'Bill reminders and event log',
    'Уведомления не включены': 'Notifications are off',
    'Ближайшие платежи': 'Upcoming bills',
    'Журнал уведомлений': 'Notification log',
    'Очистить': 'Clear',
    'Конвертер валют': 'Currency converter',
    'Пересчёт по официальному курсу Национального банка Республики Беларусь': 'Converted at the official rate of the National Bank of Belarus',
    'Обновить курс': 'Refresh rate',
    'Сумма': 'Amount',
    'В валюте «Из»': 'In the “From” currency',
    'Из': 'From',
    'В': 'To',
    'Результат': 'Result',
    'Показывать суммы в этой валюте': 'Show amounts in this currency',
    'Налоги Беларуси': 'Belarus taxes',
    'Оценка налога с дохода за выбранный период и амортизация покупок': 'Estimated income tax for the period and purchase depreciation',
    'Расчёт налога': 'Tax calculation',
    'Кто платит': 'Taxpayer',
    'Налог': 'Tax',
    'На руки': 'Net',
    'Ставка': 'Rate',
    'База': 'Base',
    'Амортизация покупок': 'Purchase depreciation',
    'Название': 'Name',
    'Стоимость': 'Cost',
    'Только цифры и запятая': 'Digits and comma only',
    'Срок, мес': 'Term, months',
    'Метод расчёта': 'Method',
    'Равномерный': 'Straight-line',
    'Уменьшаемый остаток': 'Declining balance',
    'По сумме лет': 'Sum of years',
    'Одинаковая сумма каждый месяц': 'An equal amount every month',
    'Дата покупки': 'Purchase date',
    'Добавить': 'Add',
    'Назад': 'Back',
    'Операция': 'Entry',
    'Операции категории': 'Category entries',
    'Монетрит · личный финансовый трекер': 'Monetrit · personal finance tracker',
    'Данные в этом браузере': 'Data in this browser',
    'Только цифры и запятая — до 2 знаков после запятой': 'Digits and comma only — up to 2 decimal places',
    'Начните вводить — подскажем частые категории; можно вписать свою': 'Start typing — we suggest common categories; you can add your own',
    'Дата': 'Date',
    'Дата определяет период и отчёты': 'The date sets the period and reports',
    'Комментарий': 'Note',
    'Итоги периода пересчитываются сразу после сохранения.': 'Period totals update right after saving.',
    'Операцию можно изменить или удалить в разделе «Операции».': 'An entry can be edited or deleted in the Entries section.',
    'Отмена': 'Cancel',
    'Новый платёж': 'New bill',
    'Начните вводить — подскажем частые платежи: аренда, подписка, кредит': 'Start typing — we suggest frequent bills: rent, subscription, loan',
    'Ближайшая дата': 'Next date',
    'Напомним заранее, если включены уведомления': 'We remind you in advance when notifications are on',
    'Повтор': 'Repeat',
    'Каждый месяц': 'Every month',
    'Один раз': 'One time',
    '«Каждый месяц» переносится на следующую дату после оплаты': '“Every month” moves to the next date after payment',
    'Платёж появится в разделе «Платежи» и в календаре на его дату.': 'The bill appears in Bills and on its date in the calendar.',
    'Отметьте оплату — напоминание снимется, а запись останется в истории.': 'Mark it paid — the reminder is cleared and the record stays in history.',
    'Разовые платежи с прошедшей датой можно убрать кнопкой «Убрать прошедшие».': 'Past one-time bills can be removed with “Remove past”.',
    'Финансовый профиль': 'Financial profile',
    'Итог': 'Result',
    'Открыть Монетрит': 'Open Monetrit',
    'Личная карточка создана в Монетрите. Список операций не передаётся.': 'This card was created in Monetrit. The entries list is never shared.',
    'Шаг 1': 'Step 1',
    'Пропустить': 'Skip',
    'Далее': 'Next',
    'Шаг 2': 'Step 2',
    'Шаг 3': 'Step 3',
    'Шаг 4': 'Step 4',
    'Шаг 5': 'Step 5',
    'Шаг 6': 'Step 6',
    'Шаг 7': 'Step 7',
    'Шаг 8': 'Step 8',
    'Оплачен': 'Paid',
    'Просрочен': 'Overdue',
    'Активен': 'Active',
    'Скоро': 'Soon',
    'один раз': 'one time',
    'каждый месяц': 'every month',
    'оплатить сегодня': 'due today',
    'оплатить завтра': 'due tomorrow',
    'Ещё': 'More',
    'Пока нет операций.': 'No entries yet.',
    'Пока нет операций. Добавьте первый доход или расход.': 'No entries yet. Add your first income or expense.',
    'Нет операций за эти месяцы': 'No entries for these months',
    'По фильтрам ничего не найдено.': 'Nothing matches the filters.',
    'Сбросить фильтры': 'Reset filters',
    'Все расходы за всё время': 'All expenses for all time',
    'В этой категории за период нет операций.': 'No entries in this category for the period.',
    'Добавьте покупку — калькулятор покажет месячную амортизацию и остаточную стоимость.': 'Add a purchase — the calculator shows monthly depreciation and residual value.',
    'Нет связи с НБРБ — резервный курс от 3 декабря 2026': 'NBRB is unreachable — fallback rate as of 3 December 2026',
    'Локальная копия не обновляет курс — откройте опубликованный сайт': 'The local copy cannot refresh rates — open the published site',
    'Операция удалена': 'Entry deleted',
    'Платёж удалён': 'Bill deleted',
    'Изменения сохранены': 'Changes saved',
    'Покупка удалена': 'Purchase deleted',
    'Покупка добавлена в амортизацию': 'Purchase added to depreciation',
    'Журнал очищен': 'Log cleared',
    'Прошедших разовых платежей нет': 'No past one-time bills',
    'Операций старше 90 дней нет': 'No entries older than 90 days',
    'Операции восстановлены': 'Entries restored',
    'Платежи восстановлены': 'Bills restored',
    'Только цифры и запятая': 'Digits and comma only',
    'Пока нет данных': 'No data yet',
    'Доходы и расходы за всё время': 'Income and expenses for all time',
    'Все расходы за выбранный период': 'All expenses for the selected period',
    'Авто': 'Auto',
    'Язык': 'Language',
    'Рус': 'Rus',
    'Вчера': 'Yesterday',
    'В валюте «Из»:': 'In the “From” currency:',
    'Готово': 'Done',
    'Период и календарь': 'Period and calendar',
    'Ключевые цифры': 'Key figures',
    'Быстрое добавление': 'Quick adding',
    'Темы о бюджете': 'Budget topics',
    'Конвертер валют': 'Currency converter',
    'Налоги и амортизация': 'Taxes and depreciation',
    'Оформление и язык': 'Appearance and language',
    'Приложение и поддержка': 'App and support',
    'Переключайте день, неделю, месяц или год. Стрелки листают период, а по клику на дату открывается календарь — выберите любой день.': 'Switch between day, week, month or year. The arrows move the period, and clicking the date opens a calendar — pick any day.',
    'Баланс за всё время, доходы, расходы и итог выбранного периода пересчитываются сразу, как только вы вводите операцию.': 'The all-time balance, income, expenses and the period result recalculate as soon as you enter an entry.',
    'Кнопки «Доход» и «Расход» открывают форму с нужным типом, а заметная «Новая операция» всегда под рукой.': 'The Income and Expense buttons open the form with the right type, and the prominent New entry button is always at hand.',
    'Все доходы и расходы с фильтрами по типу, категории и поиску. Нажмите на строку, чтобы изменить запись. «Очистить старые» убирает операции старше 90 дней — с отменой.': 'All income and expenses with type, category and search filters. Tap a row to edit it. Clean old removes entries older than 90 days — with undo.',
    'Аренда, подписки, кредиты и другие регулярные списания. Отмечайте оплату — статусы и напоминания обновятся. «Убрать прошедшие» чистит разовые платежи с возможностью отмены.': 'Rent, subscriptions, loans and other recurring charges. Mark bills as paid — statuses and reminders update. Remove past cleans up one-time bills with undo.',
    'Подходы 50/30/20, «шесть кувшинов» и другие школы финансов. Проценты можно применить к доходу выбранного периода и увидеть суммы.': 'The 50/30/20 rule, six jars and other finance schools. Apply the percentages to the selected period income and see the amounts.',
    'Здесь ближайшие и просроченные платежи, журнал напоминаний и включение уведомлений в браузере.': 'Upcoming and overdue bills, the reminder log and browser notification setup live here.',
    'Введите сумму, выберите валюты или нажмите на быстрые суммы. Курс НБРБ загружается сам, а кнопка ниже переводит все суммы приложения в выбранную валюту.': 'Enter an amount, choose currencies or tap a quick amount. The NBRB rate loads automatically, and the button below converts all app amounts to the selected currency.',
    'Выберите физлицо, ИП или ООО. Для бизнеса доступны УСН 5%/6% и налог на прибыль 20%, а амортизацию можно считать равномерно, по остатку или по сумме лет.': 'Choose an individual, sole proprietor or company. Businesses get the 5%/6% simplified tax and 20% profit tax, and depreciation can be straight-line, declining balance or sum of years.',
    '12 цветовых гамм, каждая в светлом и тёмном варианте. Рядом — переключатель языка Рус / Eng / Авто. Выбор сохраняется в браузере.': '12 color families, each with light and dark variants. Next to them is the Рус / Eng / Auto language switch. Your choice is saved in this browser.',
    'Установите Монетрит на телефон или компьютер, скачайте ZIP-версию или пройдите обучение заново. Вопросы пишите на monetrithelper@gmail.com.': 'Install Monetrit on your phone or computer, download the ZIP version or replay the tour. Questions: monetrithelper@gmail.com.',
    'Скачать приложение': 'Download the app',
    'Устройство': 'Device',
    'Монетрит работает как обычный сайт — и как приложение с иконкой на телефоне или компьютере. Данные остаются в браузере.': 'Monetrit works as a regular website — and as an app with an icon on your phone or computer. Data stays in your browser.',
    'Монетрит работает как сайт и как приложение с иконкой. На Android установка занимает один клик в Chrome или Edge — иконка появится на главном экране, а приложение откроется без адресной строки. Данные остаются на устройстве.': 'Monetrit works as a website and as an app with an icon. On Android, installing takes one click in Chrome or Edge — the icon appears on your home screen and the app opens without an address bar. Data stays on your device.',
    'Иконка Монетрит': 'Monetrit icon',
    'Ваша тема': 'Your theme',
    'тёмная схема': 'dark scheme',
    'светлая схема': 'light scheme',
    'Трекер доходов и расходов, учёт личных финансов, бюджет на день, неделю, месяц и год, напоминания о платежах, конвертер валют, налоги Беларуси и амортизация — бесплатно и без регистрации.': 'Income and expense tracker, personal finance, daily, weekly, monthly and yearly budget, payment reminders, currency converter, Belarus taxes and depreciation — free and without registration.',
    'Установить приложение': 'Install app',
    'Установить на Android': 'Install on Android',
    'Установить на iPhone': 'Install on iPhone',
    'Chrome установит приложение с иконкой на телефон — в один клик': 'Chrome will install the app with an icon on your phone — in one click',
    'Откройте сайт в Chrome: установка в один клик, без файлов': 'Open the site in Chrome: one-click install, no files needed',
    'Скачать ZIP': 'Download ZIP',
    'Скачать APK': 'Download APK',
    'Проверяем, можно ли установить на это устройство…': 'Checking whether this device can install the app…',
    'Поддержка:': 'Support:',
    'Вопросы и идеи:': 'Questions and ideas:',
    'Настраиваем ваш финансовый ритм…': 'Tuning your financial rhythm…',
    'Тур по всем восьми вкладкам: что где лежит': 'A tour of all eight tabs and what each one does',
    'ПК / ноутбук': 'PC / laptop',
    'Открыто как приложение — установка не нужна': 'Opened as an app — installation not needed',
    'Устройство готово: установка в один клик': 'This device is ready — one-click install',
    'Можно установить вручную по шагам ниже': 'You can install it manually using the steps below',
    'Устанавливаем Монетрит…': 'Installing Monetrit…',
    'Инструкция по установке — ниже': 'Install instructions are below',
    'Монетрит уже открыт как приложение': 'Monetrit is already running as an app',
    'Откройте сайт в Safari (не в мини-браузере мессенджера).': 'Open the site in Safari (not inside a messenger mini-browser).',
    'Нажмите «Поделиться» → «На экран Домой».': 'Tap Share → Add to Home Screen.',
    'Подтвердите «Добавить» — иконка Монетрита появится на рабочем столе.': 'Confirm Add — the Monetrit icon appears on your home screen.',
    'Откройте меню Chrome ⋮ в правом верхнем углу.': 'Open the Chrome menu ⋮ in the top-right corner.',
    'Выберите «Установить приложение» или «Добавить на главный экран».': 'Choose Install app or Add to Home screen.',
    'Подтвердите — Монетрит запустится в отдельном окне.': 'Confirm — Monetrit will run in its own window.',
    'В Chrome или Edge нажмите значок установки в адресной строке (или меню ⋮ → «Установить Монетрит»).': 'In Chrome or Edge click the install icon in the address bar (or menu ⋮ → Install Monetrit).',
    'Подтвердите установку — появится ярлык на рабочем столе.': 'Confirm the installation — a shortcut appears on your desktop.',
    'Открывайте Монетрит с ярлыка: без вкладок браузера и с офлайн-кэшем.': 'Launch Monetrit from the shortcut: no browser tabs and with an offline cache.',
    'ZIP-архив — резервная копия сайта: распакуйте и откройте index.html на компьютере.': 'The ZIP is a backup copy of the site: unzip it and open index.html on your computer.',
    'Нет обязательных платежей.': 'No recurring bills yet.',
    'Добавьте аренду или подписку — напомню о дате.': 'Add rent or a subscription — I will remind you about the date.',
    'Добавить платёж': 'Add bill',
    'Расходов за период пока нет': 'No expenses for this period yet',
    'Доходов за период пока нет': 'No income for this period yet',
    'нет просрочек': 'no overdue',
    'Активных платежей нет.': 'No active bills.',
    'Платежей пока нет. Добавьте аренду, подписку или кредит — я напомню о дате.': 'No bills yet. Add rent, a subscription or a loan — I will remind you about the date.',
    'Данные хранятся в этом браузере': 'Data is stored in this browser',
    'Расчёт справочный и не заменяет консультацию бухгалтера. Для физлиц показан подоходный налог 13% (25% при доходе свыше 200 000 BYN в год). Для ИП и ООО доступны УСН 5%/6% и налог на прибыль 20%; база по прибыли считается как доходы периода минус расходы. Ставки и льготы зависят от вида деятельности и региона — сверяйтесь с Налоговым кодексом и инспекцией по месту учёта.': 'This estimate is for reference and does not replace an accountant’s advice. Individuals see the 13% income tax (25% above 200,000 BYN per year). Sole proprietors and companies can use the 5%/6% simplified tax and the 20% profit tax; the profit base is period income minus expenses. Rates and reliefs depend on the activity and region — check the Tax Code and your local tax office.',
    'Активен': 'Active',
    'Оплачен': 'Paid',
    'каждый месяц': 'monthly',
    'один раз': 'once',
    'оплатить сегодня': 'due today',
    'оплатить завтра': 'due tomorrow',
    'Все категории': 'All categories',
    'К оплате': 'Due',
    'К ОПЛАТЕ': 'DUE',
    'Просрочено': 'Overdue',
    'ПРОСРОЧЕНО': 'OVERDUE',
    'Оплачено': 'Paid',
    'ОПЛАЧЕНО': 'PAID',
    'Оплатить': 'Pay',
    'в месяц': 'per month',
    'Аренда, подписки и другие регулярные списания': 'Rent, subscriptions and other recurring charges',
    'Запрещены в браузере': 'Blocked in browser',
    'Уведомления запрещены в настройках браузера. Можно добавить платежи в календарь.': 'Notifications are blocked in browser settings. You can add bills to the calendar.',
    'Браузер не поддерживает уведомления. Добавьте платежи в календарь.': 'This browser does not support notifications. Add bills to the calendar.',
    'Журнал пуст. Здесь появятся отправленные напоминания.': 'The log is empty. Sent reminders will appear here.',
    'НБРБ': 'NBRB',
    'обновление недоступно': 'update unavailable',
    'Мой профиль': 'My profile',
    'Физлицо': 'Individual',
    'Без налога': 'No tax',
    'Подоходный 13%': 'Income tax 13%',
    'Подоходный 25%': 'Income tax 25%',
    'Ничего не вычитается: показан весь доход периода.': 'Nothing is deducted: the full period income is shown.',
    'Базовая ставка подоходного налога с доходов физлиц. Повышенная ставка 25% действует для годового дохода свыше 200 000 BYN.': 'Base personal income tax rate. The increased 25% rate applies to annual income above 200,000 BYN.',
    'Повышенная ставка подоходного налога для годового дохода свыше 200 000 BYN. Применяется к превышению, поэтому расчёт здесь — верхняя оценка.': 'Increased income tax rate for annual income above 200,000 BYN. It applies to the excess, so this figure is an upper estimate.',
    'Упрощённая система налогообложения без НДС. Применяется при соблюдении лимитов и видов деятельности для УСН. Для отдельных видов деятельности ставка может отличаться.': 'Simplified taxation without VAT. It applies within turnover limits and eligible activities; some activities have a different rate.',
    'Вариант УСН с НДС. Фактическая ставка может отличаться для отдельных видов деятельности, поэтому сумму стоит сверить в инспекции.': 'A VAT variant of the simplified system. The actual rate may differ by activity, so verify the amount with the tax office.',
    'Налог на прибыль для организаций. База — доходы периода минус расходы периода. Убыток налогом не облагается; льготы и ставки уточняйте в Налоговом кодексе.': 'Corporate profit tax. The base is period income minus period expenses. Losses are not taxed; check reliefs and rates in the Tax Code.',
    'Равномерный': 'Straight-line',
    'равномерно': 'straight-line',
    'Одинаковая сумма каждый месяц: стоимость делится на срок.': 'An equal amount every month: cost divided by useful life.',
    'Уменьшаемый остаток': 'Declining balance',
    'по остатку': 'on balance',
    'Двойная норма к остаточной стоимости: первые месяцы списывается больше, дальше — меньше.': 'Double the straight-line rate on the remaining value: more is written off early, less later.',
    'По сумме лет': 'Sum of years',
    'по сумме лет': 'sum of years',
    'Кумулятивный метод: большая часть стоимости списывается в первые месяцы срока.': 'Accelerated method: most of the cost is written off in the first months.'
  };

  const EN_THEMES = {
    'Бирюза': 'Teal', 'Океан': 'Ocean', 'Изумруд': 'Emerald', 'Лайм': 'Lime',
    'Закат': 'Sunset', 'Коралл': 'Coral', 'Роза': 'Rose', 'Виноград': 'Grape',
    'Индиго': 'Indigo', 'Небо': 'Sky', 'Песок': 'Sand', 'Графит': 'Graphite'
  };
  Object.keys(EN_THEMES).forEach((key) => { EN_TEXT[key] = EN_THEMES[key]; });
  EN_TEXT['светлая · тёмная'] = 'light · dark';

  ['Российский рубль', 'Доллар США', 'Евро', 'Казахстанский тенге', 'Белорусский рубль',
    'Украинская гривна', 'Грузинский лари', 'Турецкая лира', 'Дирхам ОАЭ', 'Китайский юань'
  ].forEach((name, index) => {
    const en = ['Russian ruble', 'US dollar', 'Euro', 'Kazakhstani tenge', 'Belarusian ruble',
      'Ukrainian hryvnia', 'Georgian lari', 'Turkish lira', 'UAE dirham', 'Chinese yuan'][index];
    EN_TEXT[name] = en;
  });

  const EN_RULES = [
    [/^шаг (\d+) из (\d+)$/i, (m) => 'Step ' + m[1] + ' of ' + m[2]],
    [/^(\d+) (операция|операции|операций) за всё время$/, (m) => m[1] + ' entries all time'],
    [/^(\d+) (операция|операции|операций)( · .*)?$/, (m) => m[1] + ' entries' + (m[3] ? ' · ' + translateCore(m[3].slice(3), 1) : '')],
    [/^(\d+) (поступление|поступления|поступлений)$/, (m) => m[1] + (m[1] === '1' ? ' income' : ' incomes')],
    [/^(\d+) (списание|списания|списаний)$/, (m) => m[1] + (m[1] === '1' ? ' expense' : ' expenses')],
    [/^(\d+)% от доходов$/, (m) => m[1] + '% of income'],
    [/^Доход (.+?) · расход (.+)$/, (m) => 'Income ' + m[1] + ' · expense ' + m[2]],
    [/^Доход (.+)$/, (m) => 'Income ' + m[1]],
    [/^Расход (.+)$/, (m) => 'Expense ' + m[1]],
    [/^за всё время$/, () => 'all time'],
    [/^за (.+)$/, (m) => 'for ' + m[1]],
    [/^ещё (\d+) (месяц|месяца|месяцев)$/, (m) => m[1] + ' months left'],
    [/^срок истёк$/, () => 'term finished'],
    [/^Списано (.+?) · остаток (.+?) · ещё (\d+) (месяц|месяца|месяцев)$/, (m) => 'Written off ' + m[1] + ' · remaining ' + m[2] + ' · ' + m[3] + ' months left'],
    [/^Списано (.+?) · остаток (.+?) · срок истёк$/, (m) => 'Written off ' + m[1] + ' · remaining ' + m[2] + ' · term finished'],
    [/^Списано (.+)$/, (m) => 'Written off ' + m[1]],
    [/^остаток (.+)$/, (m) => 'remaining ' + m[1]],
    [/^(\d+) активных · (\d+) просрочено$/, (m) => m[1] + ' active · ' + m[2] + ' overdue'],
    [/^(\d+) (платёж|платежа|платежей)$/, (m) => m[1] + ' ' + (m[1] === '1' ? 'bill' : 'bills')],
    [/^(\d+) (платёж требует|платежа требуют|платежей требуют) внимания$/, (m) => m[1] + (m[1] === '1' ? ' bill needs attention' : ' bills need attention')],
    [/^Доходы и расходы (.+)$/, (m) => 'Income and expenses ' + m[1]],
    [/^расход (.+)$/, (m) => 'expense ' + m[1]],
    [/^итог (.+)$/, (m) => 'result ' + m[1]],
    [/^(Просрочен|Скоро|Активен|Оплачен) · (.+)$/, (m) => EN_TEXT[m[1]] + ' · ' + translateCore(m[2], 1)],
    [/^(каждый месяц|один раз) · (.+)$/, (m) => EN_TEXT[m[1]] + ' · ' + translateCore(m[2], 1)],
    [/^просрочен на (\d+) (день|дня|дней)$/, (m) => 'overdue by ' + m[1] + ' ' + (m[1] === '1' ? 'day' : 'days')],
    [/^через (\d+) (день|дня|дней)$/, (m) => 'in ' + m[1] + ' ' + (m[1] === '1' ? 'day' : 'days')],
    [/^до (.+)$/, (m) => 'until ' + m[1]],
    [/^(\d+) мес$/, (m) => m[1] + ' mo'],
    [/^(\d+) (месяц|месяца|месяцев)$/, (m) => m[1] + ' months'],
    [/^За выбранный период операций нет — добавьте поступления, чтобы увидеть расчёт\. (.+)$/, (m) => 'No entries in the selected period — add income to see the calculation. ' + translateCore(m[1], 1)],
    [/^с (.+)$/, (m) => 'from ' + m[1]],
    [/^НБРБ · (.+)$/, (m) => 'NBRB · ' + translateCore(m[1], 1)],
    [/^НБРБ, (.+)$/, (m) => 'NBRB, ' + translateCore(m[1], 1)],
    [/^обновление недоступно(\.)?$/, (m) => 'update unavailable' + (m[1] || '')],
    [/^курс на (.+)$/, (m) => 'rate for ' + m[1]],
    [/^В валюте «Из»: (.+)$/, (m) => 'In the “From” currency: ' + m[1]],
    [/^Основная валюта — (.+)$/, (m) => 'Base currency — ' + m[1]],
    [/^Суммы операций хранятся в рублях и пересчитываются в выбранную валюту по курсу НБРБ\. (.+)$/, (m) => 'Amounts are stored in rubles and converted to the selected currency at the NBRB rate. ' + translateCore(m[1], 1)]
  ];

  const I18N_ATTRS = ['placeholder', 'title', 'aria-label'];
  const i18nTextOriginals = new WeakMap();
  const i18nAttrOriginals = new WeakMap();
  let langObserver = null;
  let LANG = 'ru';

  /* BYN за 1 единицу валюты; резервный снимок курса НБРБ от 03.12.2026 */
  const FALLBACK_RATES = {
    BYN: 1, RUB: 0.036621, USD: 3.0298, EUR: 3.2909, KZT: 0.006653,
    CNY: 0.45483, UAH: 0.066712, TRY: 0.05957, GEL: 1.12, AED: 0.825
  };

  const TOPIC_RULES = [
    {
      id: '503020',
      title: 'Правило 50/30/20',
      who: 'Элизабет Уоррен и Амелия Уоррен Тьяги',
      source: 'книга «Все твои деньги» (2005)',
      icon: 'wallet',
      desc: 'Половина дохода — обязательные нужды, треть — желания, пятая часть — сбережения и досрочное погашение долгов. Простая рамка, по которой легко проверить, не «съедают» ли желания будущее.',
      splits: [
        { label: 'Нужды', pct: 50, note: 'жильё, продукты, транспорт, обязательные платежи' },
        { label: 'Желания', pct: 30, note: 'кафе, развлечения, одежда сверх необходимости' },
        { label: 'Сбережения и долги', pct: 20, note: 'резерв, инвестиции, досрочные платежи' }
      ]
    },
    {
      id: 'jars',
      title: 'Шесть кувшинов',
      who: 'Т. Харв Экер',
      source: 'книга «Думай как миллионер»',
      icon: 'bulb',
      desc: 'Каждый доход раскладывается по шести «кувшинам» сразу при поступлении. Деньги на мечту и развлечения выделены осознанно, поэтому накопления не откладываются «если останется».',
      splits: [
        { label: 'Необходимое', pct: 55, note: 'базовые расходы на жизнь' },
        { label: 'Развлечения', pct: 10, note: 'без чувства вины' },
        { label: 'Финансовая свобода', pct: 10, note: 'инвестиции и пассивный доход' },
        { label: 'Образование', pct: 10, note: 'курсы, книги, навыки' },
        { label: 'Помощь и подарки', pct: 10, note: 'благотворительность, близкие' },
        { label: 'Крупная мечта', pct: 5, note: 'накопительный фонд на цель' }
      ]
    },
    {
      id: 'payself',
      title: 'Сначала заплати себе',
      who: 'принцип из книги «Самый богатый человек в Вавилоне»',
      source: 'Джордж С. Клейсон, 1926',
      icon: 'check',
      desc: 'Откладывайте фиксированную долю дохода сразу при поступлении, а не по остатку в конце месяца. Так сбережения перестают зависеть от дисциплины трат и становятся обязательным «платежом себе».',
      splits: [
        { label: 'Сбережения', pct: 10, note: 'минимум, который растёт с доходом' },
        { label: 'Текущая жизнь', pct: 90, note: 'всё остальное — по плану' }
      ]
    },
    {
      id: 'funds',
      title: 'Три фонда',
      who: 'подход финансовых консультантов',
      source: 'резерв → текущие задачи → капитал',
      icon: 'trend',
      desc: 'Деньги делятся по назначению: подушка безопасности на 3–6 месяцев расходов, фонд текущих целей и долгосрочный инвестиционный капитал. Каждый фонд живёт по своим правилам, поэтому цели не конкурируют за одни и те же деньги.',
      splits: [
        { label: 'Резерв', pct: 20, note: 'подушка на 3–6 месяцев расходов' },
        { label: 'Текущие цели', pct: 60, note: 'жизнь, техника, путешествия' },
        { label: 'Капитал', pct: 20, note: 'долгосрочные инвестиции' }
      ]
    },
    {
      id: 'fire',
      title: 'Высокая норма сбережений (FIRE)',
      who: 'движение FIRE, Mr. Money Mustache',
      source: 'блог «Mr. Money Mustache», сообщество FIRE',
      icon: 'trend',
      desc: 'Сторонники финансовой независимости откладывают половину и больше дохода, чтобы капитал рос быстрее расходов. Чем выше норма сбережений, тем меньше лет до момента, когда доход от активов покрывает жизнь.',
      splits: [
        { label: 'Сбережения и инвестиции', pct: 50, note: 'капитал, который работает на вас' },
        { label: 'Текущая жизнь', pct: 50, note: 'осознанные расходы вместо статусных' }
      ]
    },
    {
      id: 'conscious',
      title: 'Осознанные траты',
      who: 'Рамит Сети',
      source: 'книга «Я буду всегда с тобой» и курс Conscious Spending',
      icon: 'check',
      desc: 'Жёсткий учёт каждой чашки кофе не нужен: фиксированные расходы урезаются один раз, а на любимое дело выделяется заметная доля без чувства вины. Остальное автоматически уходит в инвестиции и накопления.',
      splits: [
        { label: 'Фиксированные расходы', pct: 50, note: 'жильё, счета, транспорт, еда' },
        { label: 'Инвестиции', pct: 10, note: 'регулярные вложения в капитал' },
        { label: 'Сбережения', pct: 10, note: 'цели и подушка безопасности' },
        { label: 'Без чувства вины', pct: 30, note: 'хобби, встречи, впечатления' }
      ]
    },
    {
      id: 'envelopes',
      title: 'Система конвертов',
      who: 'Дэйв Рэмси',
      source: 'курс Financial Peace University',
      icon: 'wallet',
      desc: 'Деньги на месяц раскладываются по конвертам под конкретные статьи, и тратить можно только то, что лежит в нужном конверте. Наглядность помогает остановиться, когда категория закончилась, а не занимать из будущего.',
      splits: [
        { label: 'Жильё и счета', pct: 35, note: 'аренда, коммунальные, связь' },
        { label: 'Еда и быт', pct: 25, note: 'продукты, хозяйственные мелочи' },
        { label: 'Личное', pct: 20, note: 'одежда, досуг, подарки' },
        { label: 'Резерв', pct: 20, note: 'накопления и непредвиденное' }
      ]
    },
    {
      id: '702010',
      title: 'Правило 70/20/10',
      who: 'популярная схема семейного бюджета',
      source: '70% жизнь · 20% сбережения · 10% помощь',
      icon: 'bulb',
      desc: 'Простая пропорция для тех, кому сложно вести подробный учёт: большая часть дохода идёт на жизнь, пятая часть — в накопления, десятая — на помощь близким и благотворительность. Легко запомнить и проверить в конце месяца.',
      splits: [
        { label: 'Жизнь', pct: 70, note: 'все текущие расходы' },
        { label: 'Сбережения', pct: 20, note: 'резерв, цели, инвестиции' },
        { label: 'Помощь', pct: 10, note: 'близкие, донаты, подарки' }
      ]
    }
  ];
  const MONTHS_NOM = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  const MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  const WD_SHORT = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  const MONTHS_NOM_RU = MONTHS_NOM.slice();
  const MONTHS_GEN_RU = MONTHS_GEN.slice();
  const MONTHS_SHORT_RU = MONTHS_SHORT.slice();
  const WD_SHORT_RU = WD_SHORT.slice();
  const MONTHS_NOM_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const MONTHS_GEN_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const MONTHS_SHORT_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const WD_SHORT_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function replaceArray(target, source) {
    target.length = 0;
    source.forEach((item) => target.push(item));
  }

  function setMonthLocale(lang) {
    replaceArray(MONTHS_NOM, lang === 'en' ? MONTHS_NOM_EN : MONTHS_NOM_RU);
    replaceArray(MONTHS_GEN, lang === 'en' ? MONTHS_GEN_EN : MONTHS_GEN_RU);
    replaceArray(MONTHS_SHORT, lang === 'en' ? MONTHS_SHORT_EN : MONTHS_SHORT_RU);
    replaceArray(WD_SHORT, lang === 'en' ? WD_SHORT_EN : WD_SHORT_RU);
  }

  /* ---------- i18n runtime ---------- */
  function detectDeviceLang() {
    const source = (navigator.languages && navigator.languages[0]) || navigator.language || 'ru';
    return /^(ru|be|uk|kk)/i.test(source) ? 'ru' : 'en';
  }

  function resolveLang() {
    return state.langPref === 'auto' ? detectDeviceLang() : (state.langPref === 'en' ? 'en' : 'ru');
  }

  const RU_MONTH_ABBR = {
    'янв.': 'Jan', 'фев.': 'Feb', 'мар.': 'Mar', 'апр.': 'Apr', 'мая': 'May',
    'июн.': 'Jun', 'июл.': 'Jul', 'авг.': 'Aug', 'сен.': 'Sep', 'окт.': 'Oct',
    'ноя.': 'Nov', 'дек.': 'Dec'
  };

  function translateCore(core, depth) {
    if (EN_TEXT[core]) return EN_TEXT[core];
    const decapped = core.charAt(0).toLowerCase() + core.slice(1);
    if (decapped !== core && EN_TEXT[decapped]) {
      const hit = EN_TEXT[decapped];
      return hit.charAt(0).toUpperCase() + hit.slice(1);
    }
    for (let i = 0; i < EN_RULES.length; i += 1) {
      const match = EN_RULES[i][0].exec(core);
      if (match) return EN_RULES[i][1](match);
    }
    const level = depth || 0;
    if (level < 2) {
      const parts = core.split(' · ');
      if (parts.length > 1) {
        let changed = false;
        const mapped = parts.map((part) => {
          const trimmed = part.trim();
          const next = translateCore(trimmed, level + 1);
          if (next !== trimmed) changed = true;
          return next;
        });
        if (changed) return mapped.join(' · ');
      }
    }
    let replaced = core;
    Object.keys(RU_MONTH_ABBR).forEach((abbr) => {
      if (replaced.indexOf(abbr) !== -1) replaced = replaced.split(abbr).join(RU_MONTH_ABBR[abbr]);
    });
    return replaced !== core ? replaced : core;
  }

  function translatePhrase(value) {
    if (!value || !/[А-Яа-яЁё]/.test(value)) return value;
    const lead = /^\s*/.exec(value)[0];
    const trail = /\s*$/.exec(value)[0];
    const core = value.trim();
    const out = translateCore(core, 0);
    return out !== core ? lead + out + trail : value;
  }

  function translateElementAttrs(element) {
    if (!element || element.nodeType !== 1) return;
    const store = i18nAttrOriginals.get(element) || {};
    I18N_ATTRS.forEach((attr) => {
      const current = element.getAttribute(attr);
      if (!current || !/[А-Яа-яЁё]/.test(current)) return;
      if (!(attr in store)) store[attr] = current;
      const next = translatePhrase(current);
      if (next !== current) element.setAttribute(attr, next);
    });
    i18nAttrOriginals.set(element, store);
  }

  function shouldSkipI18n(node) {
    let el = node.nodeType === 1 ? node : node.parentElement;
    if (!el) return true;
    if (el.closest('script, style, svg, [data-no-i18n]')) return true;
    return false;
  }

  function translateTextNodes(root) {
    if (LANG !== 'en' || !root) return;
    if (root.nodeType === 3) {
      if (shouldSkipI18n(root)) return;
      const current = root.nodeValue;
      if (!/[А-Яа-яЁё]/.test(current) || i18nTextOriginals.has(root)) return;
      const next = translatePhrase(current);
      if (next !== current) {
        i18nTextOriginals.set(root, current);
        root.nodeValue = next;
      }
      return;
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !/[А-Яа-яЁё]/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        return shouldSkipI18n(node) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    let node = walker.nextNode();
    while (node) {
      if (!i18nTextOriginals.has(node)) {
        const current = node.nodeValue;
        const next = translatePhrase(current);
        if (next !== current) {
          i18nTextOriginals.set(node, current);
          node.nodeValue = next;
        }
      }
      node = walker.nextNode();
    }
    if (root.nodeType === 1) {
      translateElementAttrs(root);
      root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(translateElementAttrs);
    }
  }

  function restoreTextNodes(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      if (i18nTextOriginals.has(root)) root.nodeValue = i18nTextOriginals.get(root);
      return;
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let node = walker.nextNode();
    while (node) {
      if (i18nTextOriginals.has(node)) node.nodeValue = i18nTextOriginals.get(node);
      node = walker.nextNode();
    }
    if (root.nodeType === 1) {
      const restoreAttrs = (element) => {
        const store = i18nAttrOriginals.get(element);
        if (!store) return;
        Object.keys(store).forEach((attr) => element.setAttribute(attr, store[attr]));
        i18nAttrOriginals.delete(element);
      };
      restoreAttrs(root);
      root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(restoreAttrs);
    }
  }

  function startLangObserver() {
    if (langObserver || !window.MutationObserver || LANG !== 'en') return;
    langObserver = new MutationObserver((records) => {
      if (LANG !== 'en') return;
      records.forEach((record) => {
        if (record.type === 'childList') {
          record.addedNodes.forEach((added) => {
            if (added.nodeType === 1 || added.nodeType === 3) translateTextNodes(added);
          });
        } else if (record.type === 'characterData') {
          const node = record.target;
          if (!/[А-Яа-яЁё]/.test(node.nodeValue || '') || i18nTextOriginals.has(node)) return;
          const current = node.nodeValue;
          const next = translatePhrase(current);
          if (next !== current) {
            i18nTextOriginals.set(node, current);
            node.nodeValue = next;
          }
        } else if (record.type === 'attributes') {
          translateElementAttrs(record.target);
        }
      });
    });
    langObserver.observe(document.body, {
      subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: I18N_ATTRS
    });
  }

  function syncLangToggle() {
    if (!els.langToggle) return;
    Array.from(els.langToggle.querySelectorAll('[data-lang]')).forEach((button) => {
      const active = button.dataset.lang === state.langPref;
      button.classList.toggle('active', active);
      button.setAttribute('aria-checked', active ? 'true' : 'false');
    });
    if (els.langHint) {
      els.langHint.textContent = state.langPref === 'auto'
        ? (LANG === 'en' ? 'Detected from your device: English' : 'Определяется по языку устройства: русский')
        : (LANG === 'en' ? 'Interface language: English' : 'Язык интерфейса: русский');
    }
  }

  function applyLanguage(pref, announce) {
    if (pref) state.langPref = pref === 'en' || pref === 'ru' ? pref : 'auto';
    saveJSON(LANG_KEY, state.langPref);
    const next = resolveLang();
    const changed = next !== LANG;
    LANG = next;
    document.documentElement.lang = LANG;
    if (!document.body.classList.contains('public-mode')) {
      document.title = LANG === 'en'
        ? 'Monetrit'
        : 'Монетрит';
    }
    if (langObserver) {
      langObserver.disconnect();
      langObserver = null;
    }
    if (LANG === 'en') translateTextNodes(document.body);
    else restoreTextNodes(document.body);
    setMonthLocale(LANG);
    renderAll();
    syncInstallUI();
    if (LANG === 'en') {
      translateTextNodes(document.body);
      startLangObserver();
    }
    syncLangToggle();
    if (announce && changed) toast(LANG === 'en' ? 'Language: English' : 'Язык: русский', 'success');
  }

  const state = {
    transactions: [],
    bills: [],
    profile: { name: '', color: '#34d3b2', showSums: true, avatar: '' },
    currency: 'RUB',
    rates: { bynPer: Object.assign({}, FALLBACK_RATES), fetchedAt: 0, date: '', source: 'fallback' },
    allTime: false,
    tab: 'overview',
    filters: { type: 'all', category: 'all', search: '' },
    editingTxId: null,
    editingBillId: null,
    formType: 'expense',
    chartOffset: 0,
    chartMonths: 6,
    categoryFocus: '',
    notifications: [],
    alertsSeenAt: 0,
    topicCalc: '',
    conv: { from: 'USD', to: 'RUB', amount: '100' },
    taxRegime: 'none',
    taxEntity: 'person',
    taxMode: 'auto',
    taxBaseMode: 'auto',
    taxManual: '',
    sheet: { title: 'Мои расчёты', rows: [['Статья', 'Доход', 'Расход', 'Итог'], ['', '', '', ''], ['', '', '', ''], ['', '', '', ''], ['', '', '', ''], ['', '', '', '']] },
    theme: 'teal',
    scheme: 'dark',
    langPref: 'auto',
    period: { unit: 'month', anchor: todayISO() },
    assets: []
  };

  const byId = (id) => document.getElementById(id);
  const elIds = [
    'period', 'allTimeBtn', 'periodCaption', 'globalSearch', 'searchResults', 'searchKbd', 'searchWrap',
    'profileChip', 'chipAvatar', 'addIncome', 'addExpense', 'addBill', 'addOps', 'addBill2', 'brandLink',
    'mBalance', 'mBalanceSub', 'mIncome', 'mIncomeSub', 'mExpense', 'mExpenseSub', 'mResult', 'mResultSub',
    'upcomingBadge', 'overviewBills', 'overviewOps', 'monthChart', 'sixTotal', 'categoryChart', 'catTotal',
    'opsCaption', 'filterType', 'filterCategory', 'filterSearch', 'clearFilters', 'listSummary', 'txList',
    'billsBadge', 'billsCaption', 'allToCalendar', 'notifyText', 'notifyAction', 'billSummary', 'billsList',
    'profileAvatar', 'profileNameDisplay', 'profileName', 'colorSwatches', 'shareSums', 'shareProfile',
    'copyProfile', 'notifyActionProfile', 'notifyStatusSmall', 'currency', 'exportJson', 'importBtn',
    'importFile', 'exportCsv', 'autoBackupStatus', 'restoreAuto', 'txDialog', 'txForm', 'txDialogTitle', 'txAmount', 'txCategory', 'txDate',
    'txNote', 'txError', 'txSubmit', 'expenseCategories', 'incomeCategories', 'billDialog', 'billForm',
    'billDialogTitle', 'billTitle', 'billAmount', 'billDate', 'billRepeat', 'billNote', 'billError',
    'billSubmit', 'publicView', 'pubAvatar', 'pubName', 'pubPeriod', 'pubTagline', 'pubStats', 'pubIncome',
    'pubExpense', 'pubResult', 'pubTop', 'pubOpen', 'toast', 'storageNote',
    'chartPrev', 'chartNext', 'chartRange', 'alertsBadge', 'subTabs', 'chapterTabs', 'chartPeriod', 'chartYAxis', 'alertsCaption', 'alertsCalendar',
    'alertsAction', 'alertsStatus', 'alertsText', 'alertsBills', 'alertsLog', 'alertsClear',
    'topicsGrid', 'convAmount', 'convFrom', 'convTo', 'convSwap', 'convResult', 'convRate',
    'convApply', 'ratesNote', 'ratesRefresh', 'ratesRefreshProfile', 'ratesStatus',
    'avatarPicker', 'catBack', 'catTitle', 'catCaption', 'catAddTx', 'catSummary', 'catList',
    'taxRegime', 'taxIncomeLabel', 'taxAmount', 'taxNet', 'taxRateLabel', 'taxNote',
    'taxMode', 'taxBaseMode', 'taxBaseWrap', 'taxManualWrap', 'taxManual',
    'incomeCaption', 'incomePeriod', 'incomeCount', 'incomeTop', 'incomeList', 'incomeListTotal',
    'incomeChart', 'incomeChartTotal', 'addIncomeTab', 'incomeToTable', 'exportIncome',
    'sheetTitle', 'sheetGrid', 'sheetSummary', 'sheetSummaryTotal', 'sheetAddRow', 'sheetAddCol',
    'sheetFromTx', 'sheetImport', 'sheetExport', 'sheetClear', 'sheetFile',
    'downloadLead', 'billRepeatHint',
    'amortForm', 'amortTitle', 'amortCost', 'amortMonths', 'amortDate', 'amortSubmit',
    'amortError', 'amortList', 'amortTotal', 'amortMethod', 'amortMethodHint',
    'autoCleanOps', 'autoCleanBills',
    'themeQuick', 'helpBtn', 'addQuick', 'fabAdd', 'periodControl', 'periodPrev', 'periodNext',
    'periodLabel', 'periodLabelText', 'todayBtn', 'periodPop', 'calPrev', 'calNext', 'calTitle',
    'calWeekdays', 'calGrid', 'calHint', 'calToday', 'welcomeCard', 'splash',
    'txLive', 'txSuggest', 'txAmountCode', 'billLive', 'billTitles',
    'convQuick', 'convAmountHint', 'taxEntity', 'taxBase', 'convAmounts',
    'themeGrid', 'themePreview', 'installApp', 'installStatus', 'installHint', 'installSteps', 'platformChip',
    'downloadCard', 'downloadZip', 'downloadApk', 'downloadPc', 'replayTour', 'schemeToggle', 'langToggle', 'langHint',
    'tour', 'tourSpot', 'tourCard', 'tourStepLabel', 'tourDots', 'tourTitle', 'tourText',
    'tourSkip', 'tourPrev', 'tourNext'
  ];
  const els = {};
  elIds.forEach((id) => { els[id] = byId(id); });

  const tabButtons = Array.from(document.querySelectorAll('.tab[data-tab]'));
  const chapterButtons = Array.from(document.querySelectorAll('#chapterTabs [data-chapter]'));
  const CHAPTERS = [
    { id: 'money', tabs: ['overview', 'income', 'ops'] },
    { id: 'payments', tabs: ['bills', 'alerts'] },
    { id: 'analytics', tabs: ['tables', 'topics'] },
    { id: 'tools', tabs: ['convert', 'taxes'] },
    { id: 'account', tabs: ['profile'] }
  ];
  const chapterLast = { money: 'overview', payments: 'bills', analytics: 'tables', tools: 'convert', account: 'profile' };

  function chapterOfTab(tab) {
    const chapter = CHAPTERS.find((group) => group.tabs.indexOf(tab) !== -1);
    return chapter ? chapter.id : 'money';
  }

  function visibleTabButtons() {
    return tabButtons.filter((btn) => !btn.hidden);
  }
  const views = {
    overview: byId('view-overview'),
    income: byId('view-income'),
    ops: byId('view-ops'),
    tables: byId('view-tables'),
    bills: byId('view-bills'),
    profile: byId('view-profile'),
    topics: byId('view-topics'),
    alerts: byId('view-alerts'),
    convert: byId('view-convert'),
    taxes: byId('view-taxes'),
    category: byId('view-category')
  };

  let toastTimer = null;
  let storageWarned = false;
  let storageAvailable = true;
  let rateIssue = '';
  let ratesBusy = false;
  let calViewKey = '';
  let tourStepIndex = 0;
  let deferredInstall = null;
  let toastSeq = 0;

  /* ---------- helpers: strings / ids ---------- */
  const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ESC_MAP[ch]);
  }

  function icon(name) {
    return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  }

  function uid() {
    try {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') {
        return window.crypto.randomUUID().replace(/-/g, '').slice(0, 20);
      }
    } catch (err) { /* ignore */ }
    return 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function cleanId(value) {
    return (typeof value === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(value)) ? value : '';
  }

  function cleanText(value, max) {
    return String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max);
  }

  function round2(value) {
    return Math.round(value * 100) / 100;
  }

  function parseAmount(raw) {
    const cleaned = String(raw == null ? '' : raw)
      .replace(/[\s\u00a0]/g, '')
      .replace(/,/g, '.')
      .replace(/[^\d.-]/g, '');
    const num = Number(cleaned);
    return Number.isFinite(num) ? round2(Math.abs(num)) : 0;
  }

  function sanitizeColor(value) {
    return (typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value)) ? value.toLowerCase() : '#34d3b2';
  }

  function textOn(hex) {
    const match = /^#?([0-9a-f]{6})$/i.exec(hex || '');
    if (!match) return '#ffffff';
    const num = parseInt(match[1], 16);
    const rgb = [(num >> 16) & 255, (num >> 8) & 255, num & 255].map((c) => {
      const v = c / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    const lum = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
    return lum > 0.45 ? '#06130f' : '#ffffff';
  }

  function initial(name) {
    const chars = Array.from(String(name || '').trim());
    return chars.length ? chars[0].toUpperCase() : 'М';
  }

  function displayName() {
    return cleanText(state.profile.name, 30) || 'Мой профиль';
  }

  function plural(n, one, few, many) {
    const abs = Math.abs(n) % 100;
    const last = abs % 10;
    if (abs > 10 && abs < 20) return many;
    if (last === 1) return one;
    if (last >= 2 && last <= 4) return few;
    return many;
  }

  /* ---------- helpers: dates ---------- */
  function parseISO(value) {
    if (typeof value !== 'string') return null;
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) return null;
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = new Date(year, month - 1, day);
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
    return date;
  }

  function isoOf(date) {
    return date.getFullYear() + '-' +
      String(date.getMonth() + 1).padStart(2, '0') + '-' +
      String(date.getDate()).padStart(2, '0');
  }

  function todayISO() {
    return isoOf(new Date());
  }

  function currentMonthKey() {
    return todayISO().slice(0, 7);
  }

  function addMonthsISO(iso, delta) {
    const date = parseISO(iso);
    if (!date) return iso;
    const day = date.getDate();
    date.setDate(1);
    date.setMonth(date.getMonth() + delta);
    const dim = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    date.setDate(Math.min(day, dim));
    return isoOf(date);
  }

  function shiftMonth(key, delta) {
    const match = /^(\d{4})-(\d{2})$/.exec(key || '');
    if (!match) return currentMonthKey();
    const date = new Date(Number(match[1]), Number(match[2]) - 1 + delta, 1);
    return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
  }

  function monthTitle(key) {
    const match = /^(\d{4})-(\d{2})$/.exec(key || '');
    if (!match) return '';
    return MONTHS_NOM[Number(match[2]) - 1] + ' ' + match[1];
  }

  function monthGen(key) {
    const match = /^(\d{4})-(\d{2})$/.exec(key || '');
    if (!match) return '';
    return MONTHS_GEN[Number(match[2]) - 1] + ' ' + match[1];
  }

  function dayDiff(fromIso, toIso) {
    const from = parseISO(fromIso);
    const to = parseISO(toIso);
    if (!from || !to) return 0;
    const a = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
    const b = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate());
    return Math.round((b - a) / 86400000);
  }

  function shortDate(iso, withYear) {
    const date = parseISO(iso);
    if (!date) return iso || '';
    let out = date.getDate() + ' ' + MONTHS_GEN[date.getMonth()];
    if (withYear || date.getFullYear() !== new Date().getFullYear()) out += ' ' + date.getFullYear();
    return out;
  }

  function dayLabel(iso) {
    const diff = dayDiff(todayISO(), iso);
    if (diff === 0) return 'Сегодня';
    if (diff === -1) return 'Вчера';
    if (diff === 1) return 'Завтра';
    const date = parseISO(iso);
    if (!date) return iso || '';
    let out = date.getDate() + ' ' + MONTHS_GEN[date.getMonth()];
    if (date.getFullYear() !== new Date().getFullYear()) out += ' ' + date.getFullYear();
    return out + ' · ' + WD_SHORT[date.getDay()];
  }

  /* ---------- helpers: theme ---------- */
  function themeById(id) {
    return THEMES.filter((item) => item.id === id)[0] || THEMES[0];
  }

  function normScheme(value) {
    return value === 'light' ? 'light' : 'dark';
  }

  function mixHex(hex, target, amount) {
    const parse = (h) => {
      const v = h.replace('#', '');
      return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)];
    };
    const a = parse(hex);
    const b = parse(target);
    const out = a.map((c, i) => Math.round(c + (b[i] - c) * amount));
    return '#' + out.map((c) => c.toString(16).padStart(2, '0')).join('');
  }

  function markThemeOptions() {
    if (els.themeGrid) {
      Array.from(els.themeGrid.querySelectorAll('.theme-option')).forEach((button) => {
        const active = button.dataset.theme === state.theme;
        button.classList.toggle('active', active);
        button.setAttribute('aria-checked', active ? 'true' : 'false');
      });
    }
    if (els.schemeToggle) {
      Array.from(els.schemeToggle.querySelectorAll('[data-scheme]')).forEach((button) => {
        const active = button.dataset.scheme === state.scheme;
        button.classList.toggle('active', active);
        button.setAttribute('aria-checked', active ? 'true' : 'false');
      });
    }
  }

  function applyTheme(id, scheme, announce) {
    const theme = themeById(id);
    state.theme = theme.id;
    state.scheme = normScheme(scheme);
    document.body.dataset.theme = theme.id;
    document.body.dataset.scheme = state.scheme;
    document.body.style.setProperty('--theme-art', "url('art/" + theme.id + ".svg')");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', state.scheme === 'dark' ? theme.bg : mixHex(theme.tone, '#ffffff', 0.9));
    const use = els.themeQuick ? els.themeQuick.querySelector('use') : null;
    if (use) use.setAttribute('href', state.scheme === 'dark' ? '#i-sun' : '#i-moon');
    saveJSON(THEME_KEY, theme.id);
    saveJSON(SCHEME_KEY, state.scheme);
    markThemeOptions();
    renderThemePreview();
    if (announce) {
      toast('Тема «' + theme.name + '» · ' + (state.scheme === 'dark' ? 'тёмная' : 'светлая'), 'success');
    }
  }

  function toggleQuickTheme() {
    applyTheme(state.theme, state.scheme === 'dark' ? 'light' : 'dark', true);
  }

  function renderThemePreview() {
    if (!els.themePreview) return;
    const theme = themeById(state.theme);
    els.themePreview.innerHTML =
      '<img class="theme-preview-img" src="art/' + theme.id + '.svg" alt="" width="320" height="200">' +
      '<span class="theme-preview-copy"><span class="micro">Ваша тема</span><strong>' + esc(theme.name) + '</strong>' +
      '<small>' + (state.scheme === 'dark' ? 'тёмная схема' : 'светлая схема') + '</small></span>';
  }

  function renderThemes() {
    if (!els.themeGrid) return;
    els.themeGrid.innerHTML = THEMES.map((theme) =>
      '<button class="theme-option" type="button" role="radio" aria-checked="false" data-theme="' + theme.id + '" ' +
      'style="--tone:' + theme.tone + ';--tone2:' + theme.tone2 + '">' +
      '<span class="theme-swatch" aria-hidden="true"><img class="theme-art" src="art/' + theme.id + '.svg" alt="" loading="lazy" width="320" height="200"><i></i></span>' +
      '<span class="theme-name">' + esc(theme.name) + '<small>светлая · тёмная</small></span></button>'
    ).join('');
    markThemeOptions();
    renderThemePreview();
  }

  /* ---------- helpers: period ---------- */
  const PERIOD_UNITS = [
    { id: 'day', label: 'День', one: 'день', few: 'дня', many: 'дней' },
    { id: 'week', label: 'Неделя', one: 'неделю', few: 'недели', many: 'недель' },
    { id: 'month', label: 'Месяц', one: 'месяц', few: 'месяца', many: 'месяцев' },
    { id: 'year', label: 'Год', one: 'год', few: 'года', many: 'лет' }
  ];

  function periodUnit() {
    return PERIOD_UNITS.some((item) => item.id === state.period.unit) ? state.period.unit : 'month';
  }

  function periodRange() {
    const unit = periodUnit();
    const anchor = parseISO(state.period.anchor) || new Date();
    let start = new Date(anchor);
    let end = new Date(anchor);
    if (unit === 'week') {
      const offset = (anchor.getDay() + 6) % 7;
      start.setDate(anchor.getDate() - offset);
      end = new Date(start);
      end.setDate(start.getDate() + 6);
    } else if (unit === 'month') {
      start = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
      end = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0);
    } else if (unit === 'year') {
      start = new Date(anchor.getFullYear(), 0, 1);
      end = new Date(anchor.getFullYear(), 11, 31);
    }
    return { unit: unit, start: isoOf(start), end: isoOf(end), anchor: isoOf(anchor) };
  }

  function periodLabel() {
    const range = periodRange();
    const start = parseISO(range.start);
    const end = parseISO(range.end);
    if (!start || !end) return '';
    if (range.unit === 'day') {
      return start.getDate() + ' ' + MONTHS_GEN[start.getMonth()] + ' ' + start.getFullYear();
    }
    if (range.unit === 'year') return String(start.getFullYear());
    if (range.unit === 'month') return monthTitle(range.anchor.slice(0, 7));
    const sm = start.getMonth();
    const em = end.getMonth();
    const sy = start.getFullYear();
    const ey = end.getFullYear();
    if (sy === ey && sm === em) return start.getDate() + '–' + end.getDate() + ' ' + MONTHS_GEN[sm] + ' ' + sy;
    if (sy === ey) {
      return start.getDate() + ' ' + MONTHS_GEN[sm] + ' — ' + end.getDate() + ' ' + MONTHS_GEN[em] + ' ' + sy;
    }
    return start.getDate() + ' ' + MONTHS_GEN[sm] + ' ' + sy + ' — ' +
      end.getDate() + ' ' + MONTHS_GEN[em] + ' ' + ey;
  }

  function periodCaptionText() {
    if (state.allTime) return LANG === 'en' ? 'All time' : 'Всё время';
    const range = periodRange();
    if (LANG === 'en') {
      if (range.unit === 'month') return 'for ' + monthTitle(range.anchor.slice(0, 7)).toLowerCase();
      if (range.unit === 'year') return 'year ' + range.anchor.slice(0, 4);
      return 'for ' + periodLabel();
    }
    if (range.unit === 'month') return 'за ' + monthTitle(range.anchor.slice(0, 7)).toLowerCase();
    if (range.unit === 'year') return 'за ' + range.anchor.slice(0, 4) + ' год';
    return 'за ' + periodLabel().toLowerCase();
  }

  function persistPeriod() {
    saveJSON(PERIOD_KEY, state.period);
  }

  function refreshPeriodUI() {
    renderPeriodCaption();
  }

  function periodShift(delta) {
    const date = parseISO(state.period.anchor) || new Date();
    const unit = periodUnit();
    if (unit === 'day') date.setDate(date.getDate() + delta);
    else if (unit === 'week') date.setDate(date.getDate() + delta * 7);
    else if (unit === 'year') date.setFullYear(date.getFullYear() + delta);
    else {
      date.setDate(1);
      date.setMonth(date.getMonth() + delta);
    }
    state.period.anchor = isoOf(date);
    state.allTime = false;
    state.chartOffset = 0;
    persistPeriod();
    renderAll();
  }

  function setPeriodUnit(unit) {
    if (!PERIOD_UNITS.some((item) => item.id === unit)) return;
    state.period.unit = unit;
    state.allTime = false;
    state.chartOffset = 0;
    persistPeriod();
    renderAll();
  }

  function goToday() {
    state.period.anchor = todayISO();
    state.allTime = false;
    state.chartOffset = 0;
    persistPeriod();
    renderAll();
  }

  /* ---------- calendar popover ---------- */
  function positionPeriodPop() {
    if (!els.periodPop || els.periodPop.hidden) return;
    const rect = els.periodLabel.getBoundingClientRect();
    const width = Math.min(308, window.innerWidth - 16);
    els.periodPop.style.width = width + 'px';
    const height = els.periodPop.offsetHeight || 336;
    let left = Math.min(Math.max(8, rect.left), window.innerWidth - width - 8);
    let top = rect.bottom + 8;
    if (top + height > window.innerHeight - 8) top = Math.max(8, rect.top - height - 8);
    els.periodPop.style.left = Math.round(left) + 'px';
    els.periodPop.style.top = Math.round(top) + 'px';
  }

  function renderCalendar() {
    if (!els.calGrid) return;
    const range = periodRange();
    if (!/^\d{4}-\d{2}$/.test(calViewKey)) {
      calViewKey = isoOf(parseISO(range.anchor) || new Date()).slice(0, 7);
    }
    const view = parseISO(calViewKey + '-01') || new Date();
    const year = view.getFullYear();
    const month = view.getMonth();
    els.calTitle.textContent = monthTitle(calViewKey);
    if (!els.calWeekdays.children.length) {
      els.calWeekdays.innerHTML = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
        .map((day) => '<span>' + day + '</span>').join('');
    }
    const first = new Date(year, month, 1);
    const offset = (first.getDay() + 6) % 7;
    const gridStart = new Date(year, month, 1 - offset);
    let html = '';
    for (let i = 0; i < 42; i += 1) {
      const day = new Date(gridStart);
      day.setDate(gridStart.getDate() + i);
      const iso = isoOf(day);
      const classes = ['cal-day'];
      if (day.getMonth() !== month) classes.push('out');
      if (iso === todayISO()) classes.push('today');
      if (iso >= range.start && iso <= range.end) classes.push('in-range');
      if (iso === range.start) classes.push('range-start');
      if (iso === range.end) classes.push('range-end');
      if (iso === range.anchor) classes.push('selected');
      html += '<button type="button" class="' + classes.join(' ') + '" data-date="' + iso + '" ' +
        'aria-label="' + day.getDate() + ' ' + MONTHS_GEN[day.getMonth()] + '">' + day.getDate() + '</button>';
    }
    els.calGrid.innerHTML = html;
    els.calHint.textContent = 'Выберите день — период сдвинется';
  }

  function openPeriodPop() {
    if (!els.periodPop) return;
    calViewKey = periodRange().anchor.slice(0, 7);
    els.periodPop.hidden = false;
    els.periodLabel.setAttribute('aria-expanded', 'true');
    renderCalendar();
    positionPeriodPop();
    const selected = els.calGrid.querySelector('.cal-day.selected') || els.calToday;
    if (selected) selected.focus({ preventScroll: true });
  }

  function closePeriodPop() {
    if (!els.periodPop) return;
    els.periodPop.hidden = true;
    els.periodLabel.setAttribute('aria-expanded', 'false');
  }

  function shiftCalendar(delta) {
    const view = parseISO(calViewKey + '-01') || new Date();
    view.setMonth(view.getMonth() + delta, 1);
    calViewKey = isoOf(view).slice(0, 7);
    renderCalendar();
  }

  function pickCalendarDate(iso) {
    if (!parseISO(iso)) return;
    state.period.anchor = iso;
    state.period.unit = 'day';
    state.allTime = false;
    state.chartOffset = 0;
    persistPeriod();
    closePeriodPop();
    renderAll();
    toast('Период: ' + shortDate(iso), 'info');
  }

  /* ---------- splash / welcome ---------- */
  function hideSplash() {
    const splash = els.splash;
    if (!splash) return;
    document.body.classList.add('is-loaded');
    window.setTimeout(() => {
      splash.setAttribute('aria-hidden', 'true');
      splash.style.display = 'none';
      document.body.classList.remove('splash-open');
    }, 760);
  }

  function scheduleSplash() {
    document.body.classList.add('splash-open');
    const bootAt = typeof window.__monetritBootAt === 'number' ? window.__monetritBootAt : performance.now();
    const showMs = 2600;
    const start = () => {
      const wait = Math.max(0, showMs - (performance.now() - bootAt));
      window.setTimeout(hideSplash, wait);
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
  }

  function renderWelcome() {
    if (!els.welcomeCard) return;
    els.welcomeCard.hidden = state.transactions.length > 0;
  }

  /* ---------- guided tour ---------- */
  function tourTarget(step) {
    return step && step.target ? document.querySelector(step.target) : null;
  }

  function layoutTourStep() {
    const step = TOUR_STEPS[tourStepIndex];
    if (!step || els.tour.hidden) return;
    const target = tourTarget(step);
    const card = els.tourCard;
    if (!target) {
      els.tourSpot.style.display = 'none';
      card.style.left = '50%';
      card.style.top = '50%';
      card.style.transform = 'translate(-50%, -50%)';
      return;
    }
    card.style.transform = 'none';
    const rect = target.getBoundingClientRect();
    const pad = 6;
    els.tourSpot.style.display = 'block';
    els.tourSpot.style.top = Math.max(4, rect.top - pad) + 'px';
    els.tourSpot.style.left = Math.max(4, rect.left - pad) + 'px';
    els.tourSpot.style.width = Math.min(window.innerWidth - 8, rect.width + pad * 2) + 'px';
    els.tourSpot.style.height = Math.min(window.innerHeight - 8, rect.height + pad * 2) + 'px';

    const cardW = card.offsetWidth || 340;
    const cardH = card.offsetHeight || 190;
    let left = rect.left + rect.width / 2 - cardW / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - cardW - 12));
    let top = rect.bottom + 14;
    if (top + cardH > window.innerHeight - 12) top = rect.top - cardH - 14;
    if (top < 12) top = window.innerHeight - cardH - 12;
    card.style.left = Math.round(left) + 'px';
    card.style.top = Math.round(top) + 'px';
  }

  function renderTourStep() {
    const step = TOUR_STEPS[tourStepIndex];
    if (!step) {
      endTour(true);
      return;
    }
    setTab(step.tab || 'overview');
    els.tourStepLabel.textContent = 'Шаг ' + (tourStepIndex + 1) + ' из ' + TOUR_STEPS.length;
    els.tourTitle.textContent = step.title;
    els.tourText.textContent = step.text;
    els.tourDots.innerHTML = TOUR_STEPS.map((item, index) =>
      '<i class="' + (index === tourStepIndex ? 'on' : '') + '"></i>').join('');
    els.tourPrev.disabled = tourStepIndex === 0;
    els.tourNext.textContent = tourStepIndex === TOUR_STEPS.length - 1 ? 'Готово' : 'Далее';
    const target = tourTarget(step);
    if (target) {
      try { target.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (err) { target.scrollIntoView(); }
    }
    window.setTimeout(layoutTourStep, 260);
    window.setTimeout(layoutTourStep, 520);
  }

  function startTour() {
    closePeriodPop();
    tourStepIndex = 0;
    els.tour.hidden = false;
    document.body.classList.add('tour-open');
    renderTourStep();
  }

  function endTour(completed) {
    els.tour.hidden = true;
    document.body.classList.remove('tour-open');
    saveJSON(TOUR_KEY, 'done');
    if (completed) toast('Обучение завершено — вы всё видели', 'success');
    const focusTarget = completed ? els.helpBtn : els.helpBtn;
    if (focusTarget && typeof focusTarget.focus === 'function') focusTarget.focus({ preventScroll: true });
  }

  function tourNext() {
    if (tourStepIndex >= TOUR_STEPS.length - 1) {
      endTour(true);
      return;
    }
    tourStepIndex += 1;
    renderTourStep();
  }

  function tourPrev() {
    if (tourStepIndex === 0) return;
    tourStepIndex -= 1;
    renderTourStep();
  }

  /* ---------- helpers: rates / money ---------- */
  function rateByn(code) {
    const rate = Number(state.rates.bynPer[code]);
    return Number.isFinite(rate) && rate > 0 ? rate : (FALLBACK_RATES[code] || 1);
  }

  function convertValue(value, from, to) {
    const num = Number(value);
    if (!Number.isFinite(num)) return 0;
    const toRate = rateByn(to);
    if (!toRate) return 0;
    return num * rateByn(from) / toRate;
  }

  function toBase(displayValue) {
    return round2(convertValue(displayValue, state.currency, BASE_CUR));
  }

  function fromBase(baseValue) {
    return convertValue(baseValue, BASE_CUR, state.currency);
  }

  function fmtRawIn(value, code) {
    const cfg = CURRENCIES[code] || CURRENCIES[BASE_CUR];
    const num = Number(value);
    const safe = Number.isFinite(num) ? Math.round(num * 100) / 100 : 0;
    const isInt = Number.isInteger(safe);
    try {
      const out = new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: cfg.code,
        minimumFractionDigits: isInt ? 0 : 2,
        maximumFractionDigits: 2
      }).format(safe);
      return out.replace(/^-/, '−');
    } catch (err) {
      return (safe.toFixed(isInt ? 0 : 2) + ' ' + cfg.short).replace('-', '−');
    }
  }

  function fmtMoneyInBase(value, code) {
    return fmtRawIn(convertValue(value, BASE_CUR, code), code);
  }

  function fmtMoney(value) {
    return fmtMoneyInBase(value, state.currency);
  }

  function fmtRate(value, code) {
    const num = Number(value);
    if (!Number.isFinite(num)) return '—';
    const digits = num >= 100 ? 2 : num >= 1 ? 4 : 6;
    return new Intl.NumberFormat('ru-RU', {
      minimumFractionDigits: 2, maximumFractionDigits: digits
    }).format(num) + ' ' + (CURRENCIES[code] ? CURRENCIES[code].short : code);
  }

  function fmtStamp(ts) {
    if (!ts) return '';
    try {
      return new Intl.DateTimeFormat('ru-RU', {
        day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
      }).format(new Date(ts));
    } catch (err) {
      return '';
    }
  }

  function signedMoney(amount, type) {
    return (type === 'income' ? '+' : '−') + fmtMoney(Math.abs(Number(amount) || 0));
  }

  function signedByValue(value) {
    if (value > 0) return '+' + fmtMoney(value);
    if (value < 0) return '−' + fmtMoney(Math.abs(value));
    return fmtMoney(0);
  }

  /* ---------- helpers: storage ---------- */
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (err) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      onStorageFail();
      return false;
    }
  }

  function onStorageFail() {
    storageAvailable = false;
    if (els.storageNote) els.storageNote.textContent = 'Хранилище недоступно — данные не сохранятся';
    if (!storageWarned) {
      storageWarned = true;
      toast('Браузер не разрешает сохранять данные', 'error');
    }
  }

  function renderAutoBackupStatus() {
    if (!els.autoBackupStatus) return;
    const backup = autoBackupInfo();
    if (!backup) {
      els.autoBackupStatus.textContent = LANG === 'en'
        ? 'Turns on after the first change'
        : 'Включится после первого изменения';
    } else {
      const stamp = new Date(backup.at).toLocaleString(LANG === 'en' ? 'en-GB' : 'ru-RU', {
        day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
      });
      els.autoBackupStatus.textContent = LANG === 'en'
        ? 'Saved ' + stamp + ' · survives updates'
        : 'Сохранено ' + stamp + ' · переживёт обновление';
    }
    if (els.restoreAuto) els.restoreAuto.disabled = !backup;
  }

  function autoBackupInfo() {
    const backup = loadJSON(BACKUP_KEY, null);
    return backup && backup.data && typeof backup.data === 'object' && Number(backup.at) > 0 ? backup : null;
  }

  function writeAutoBackup() {
    try {
      const data = {};
      PERSIST_KEYS.forEach((key) => {
        const raw = localStorage.getItem(key);
        if (raw != null) data[key] = raw;
      });
      if (!Object.keys(data).length) return;
      localStorage.setItem(BACKUP_KEY, JSON.stringify({ at: Date.now(), version: STATE_VERSION, data: data }));
    } catch (err) { /* ignore */ }
  }

  function applyAutoBackup(backup) {
    try {
      Object.keys(backup.data).forEach((key) => {
        if (PERSIST_KEYS.indexOf(key) !== -1) localStorage.setItem(key, backup.data[key]);
      });
      return true;
    } catch (err) {
      return false;
    }
  }

  function restoreAutoBackup(force) {
    const backup = autoBackupInfo();
    if (!backup) return false;
    let damaged = false;
    PERSIST_KEYS.forEach((key) => {
      const raw = localStorage.getItem(key);
      if (!raw) return;
      try { JSON.parse(raw); } catch (err) { damaged = true; }
    });
    const noCore = localStorage.getItem(TX_KEY) == null && localStorage.getItem(BILL_KEY) == null;
    if (!force && !damaged && !noCore) return false;
    return applyAutoBackup(backup);
  }

  function persistAll() {
    const results = [
      saveJSON(TX_KEY, state.transactions),
      saveJSON(BILL_KEY, state.bills),
      saveJSON(PROFILE_KEY, state.profile),
      saveJSON(CUR_KEY, state.currency),
      saveJSON(TAX_KEY, state.taxRegime),
      saveJSON(TAX_OPTS_KEY, { mode: state.taxMode, baseMode: state.taxBaseMode, manual: state.taxManual }),
      saveJSON(SHEET_KEY, state.sheet),
      saveJSON(ASSET_KEY, state.assets)
    ];
    const ok = results.every(Boolean);
    if (ok) {
      writeAutoBackup();
      try { localStorage.setItem(VERSION_KEY, String(STATE_VERSION)); } catch (err) { /* ignore */ }
    }
    return ok;
  }

  function persistProfile() {
    return saveJSON(PROFILE_KEY, state.profile);
  }

  /* ---------- helpers: normalize / load ---------- */
  function asArray(value) {
    return Array.isArray(value) ? value : [];
  }

  function normalizeProfile(raw) {
    const source = raw && typeof raw === 'object' ? raw : {};
    return {
      name: cleanText(source.name, 30),
      color: sanitizeColor(source.color),
      showSums: source.showSums !== false,
      avatar: AVATARS.indexOf(source.avatar) !== -1 ? source.avatar : ''
    };
  }

  function normalizeTx(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const type = raw.type === 'income' ? 'income' : raw.type === 'expense' ? 'expense' : '';
    const amount = typeof raw.amount === 'number' ? raw.amount : parseAmount(raw.amount);
    const date = parseISO(raw.date) ? raw.date : '';
    if (!type || !date || !Number.isFinite(amount) || amount <= 0) return null;
    return {
      id: cleanId(raw.id) || uid(),
      type: type,
      amount: round2(amount),
      category: cleanText(raw.category, 40) || 'Другое',
      date: date,
      note: cleanText(raw.note, 120),
      createdAt: Number(raw.createdAt) > 0 ? Number(raw.createdAt) : parseISO(date).getTime(),
      billId: cleanId(raw.billId)
    };
  }

  function normalizeBill(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const title = cleanText(raw.title, 40);
    const amount = typeof raw.amount === 'number' ? raw.amount : parseAmount(raw.amount);
    const dueDate = parseISO(raw.dueDate) ? raw.dueDate : '';
    if (!title || !dueDate || !Number.isFinite(amount) || amount <= 0) return null;
    const paid = raw.status === 'paid';
    return {
      id: cleanId(raw.id) || uid(),
      title: title,
      amount: round2(amount),
      dueDate: dueDate,
      repeat: REPEAT_LABELS[raw.repeat] ? raw.repeat : 'monthly',
      note: cleanText(raw.note, 120),
      createdAt: Number(raw.createdAt) > 0 ? Number(raw.createdAt) : parseISO(dueDate).getTime(),
      status: paid ? 'paid' : 'active',
      paidAt: paid ? (Number(raw.paidAt) > 0 ? Number(raw.paidAt) : Date.now()) : null,
      paidDate: paid && parseISO(raw.paidDate) ? raw.paidDate : null,
      paidTxId: paid ? cleanId(raw.paidTxId) : '',
      nextBillId: cleanId(raw.nextBillId)
    };
  }

  function normalizeAsset(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const title = cleanText(raw.title, 40);
    const cost = typeof raw.cost === 'number' ? raw.cost : parseAmount(raw.cost);
    const months = Math.round(Number(raw.months));
    if (!title || !Number.isFinite(cost) || cost <= 0 || !Number.isFinite(months) || months < 1 || months > 600) return null;
    return {
      id: cleanId(raw.id) || uid(),
      title: title,
      cost: round2(cost),
      months: months,
      method: AMORT_METHODS.some((item) => item.id === raw.method) ? raw.method : 'linear',
      start: parseISO(raw.start) ? raw.start : todayISO(),
      createdAt: Number(raw.createdAt) > 0 ? Number(raw.createdAt) : Date.now()
    };
  }

  function loadState() {
    state.transactions = asArray(loadJSON(TX_KEY, [])).map(normalizeTx).filter(Boolean);
    state.bills = asArray(loadJSON(BILL_KEY, [])).map(normalizeBill).filter(Boolean);
    const profile = loadJSON(PROFILE_KEY, null);
    if (profile && typeof profile === 'object') state.profile = normalizeProfile(profile);
    const currency = loadJSON(CUR_KEY, 'RUB');
    if (typeof currency === 'string' && CURRENCIES[currency]) state.currency = currency;

    const cached = loadJSON(RATE_KEY, null);
    if (cached && cached.bynPer && typeof cached.bynPer === 'object') {
      const bynPer = {};
      Object.keys(CURRENCIES).forEach((code) => {
        const value = Number(cached.bynPer[code]);
        if (Number.isFinite(value) && value > 0) bynPer[code] = value;
      });
      bynPer.BYN = 1;
      if (Object.keys(bynPer).length > 1) {
        state.rates = {
          bynPer: bynPer,
          fetchedAt: Number(cached.fetchedAt) > 0 ? Number(cached.fetchedAt) : 0,
          date: typeof cached.date === 'string' ? cached.date : '',
          source: 'nbrb'
        };
      }
    }

    state.notifications = asArray(loadJSON(LOG_KEY, [])).map((entry) => {
      if (!entry || typeof entry !== 'object') return null;
      return {
        id: cleanId(entry.id) || uid(),
        at: Number(entry.at) > 0 ? Number(entry.at) : 0,
        title: cleanText(entry.title, 120),
        body: cleanText(entry.body, 240),
        kind: entry.kind === 'reminder' ? 'reminder' : 'info'
      };
    }).filter(Boolean).slice(0, 50);

    const seen = Number(loadJSON(SEEN_KEY, 0));
    state.alertsSeenAt = Number.isFinite(seen) && seen > 0 ? seen : 0;

    const regime = loadJSON(TAX_KEY, 'none');
    if (typeof regime === 'string' && TAX_REGIMES.some((item) => item.id === regime)) state.taxRegime = regime;

    const taxOpts = loadJSON(TAX_OPTS_KEY, null);
    if (taxOpts && typeof taxOpts === 'object') {
      state.taxMode = taxOpts.mode === 'manual' ? 'manual' : 'auto';
      state.taxBaseMode = ['auto', 'income', 'profit'].indexOf(taxOpts.baseMode) !== -1 ? taxOpts.baseMode : 'auto';
      const manual = typeof taxOpts.manual === 'number' ? String(taxOpts.manual) : taxOpts.manual;
      state.taxManual = cleanText(manual, 30);
    }

    state.sheet = normalizeSheet(loadJSON(SHEET_KEY, null));

    state.assets = asArray(loadJSON(ASSET_KEY, [])).map(normalizeAsset).filter(Boolean);

    const storedTheme = loadJSON(THEME_KEY, 'teal');
    let family = THEMES.some((item) => item.id === storedTheme) ? storedTheme : 'teal';
    let scheme = normScheme(loadJSON(SCHEME_KEY, 'dark'));
    if (LEGACY_THEME_MAP[storedTheme]) {
      family = LEGACY_THEME_MAP[storedTheme][0];
      scheme = LEGACY_THEME_MAP[storedTheme][1];
    }
    state.theme = family;
    state.scheme = scheme;

    const langPref = loadJSON(LANG_KEY, 'auto');
    state.langPref = langPref === 'ru' || langPref === 'en' ? langPref : 'auto';

    const period = loadJSON(PERIOD_KEY, null);
    if (period && typeof period === 'object') {
      if (PERIOD_UNITS.some((item) => item.id === period.unit)) state.period.unit = period.unit;
      if (parseISO(period.anchor)) state.period.anchor = period.anchor;
    }

    const entity = loadJSON(TAX_ENTITY_KEY, 'person');
    state.taxEntity = TAX_ENTITIES.some((item) => item.id === entity) ? entity : 'person';
    const allowed = TAX_REGIMES.filter((item) => item.entities.indexOf(state.taxEntity) !== -1);
    if (!allowed.some((item) => item.id === state.taxRegime) ||
      (state.taxEntity !== 'person' && state.taxRegime === 'none')) {
      state.taxRegime = TAX_ENTITY_DEFAULT[state.taxEntity] || (allowed[0] ? allowed[0].id : 'none');
    }
  }

  /* ---------- rates sync ---------- */
  function setRatesBusy(busy) {
    ratesBusy = busy;
    [els.ratesRefresh, els.ratesRefreshProfile].forEach((button) => {
      if (!button) return;
      button.disabled = busy;
      button.setAttribute('aria-busy', busy ? 'true' : 'false');
    });
  }

  async function requestRates() {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 9000);
    try {
      const response = await fetch('/functions/v1/app/api/rates', {
        headers: { accept: 'application/json' },
        cache: 'no-store',
        signal: controller.signal
      });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      if (!data || data.ok !== true || !data.rates || typeof data.rates !== 'object') {
        throw new Error('invalid payload');
      }
      const bynPer = {};
      Object.keys(CURRENCIES).forEach((code) => {
        const value = Number(data.rates[code]);
        if (Number.isFinite(value) && value > 0) bynPer[code] = value;
      });
      bynPer.BYN = 1;
      if (Object.keys(bynPer).length < 2) throw new Error('empty rates');
      return { bynPer: bynPer, date: typeof data.date === 'string' ? data.date : '' };
    } finally {
      window.clearTimeout(timer);
    }
  }

  async function fetchRates(manual) {
    if (ratesBusy) return;
    if (location.protocol === 'file:') {
      rateIssue = 'offline';
      renderRatesStatus();
      renderConvert();
      if (manual) toast('Локальная копия не запрашивает курс — откройте опубликованный сайт', 'error');
      return;
    }
    setRatesBusy(true);
    try {
      for (let attempt = 0; attempt < 2; attempt += 1) {
        try {
          const result = await requestRates();
          state.rates = {
            bynPer: result.bynPer,
            fetchedAt: Date.now(),
            date: result.date,
            source: 'nbrb'
          };
          rateIssue = '';
          saveJSON(RATE_KEY, state.rates);
          renderAll();
          if (manual) toast('Курс НБРБ обновлён');
          return;
        } catch (err) {
          if (attempt === 0) await new Promise((resolve) => window.setTimeout(resolve, 800));
        }
      }
      rateIssue = 'network';
      if (manual) {
        toast(state.rates.source === 'nbrb'
          ? 'Нет связи с НБРБ — остаётся сохранённый курс'
          : 'Нет связи с НБРБ — используются резервные курсы', 'error');
      }
      renderRatesStatus();
      renderConvert();
    } finally {
      setRatesBusy(false);
    }
  }

  const RATES_AUTO_MS = 10 * 60 * 1000;
  const RATES_RESUME_MS = 5 * 60 * 1000;

  function startRatesAutoRefresh() {
    window.setInterval(() => {
      if (document.visibilityState === 'visible') fetchRates(false);
    }, RATES_AUTO_MS);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible' || ratesBusy) return;
      const stamp = state.rates && state.rates.fetchedAt ? state.rates.fetchedAt : 0;
      if (!stamp || Date.now() - stamp > RATES_RESUME_MS) fetchRates(false);
    });
    window.addEventListener('online', () => fetchRates(false));
    window.addEventListener('focus', () => {
      const stamp = state.rates && state.rates.fetchedAt ? state.rates.fetchedAt : 0;
      if (!ratesBusy && (!stamp || Date.now() - stamp > RATES_RESUME_MS)) fetchRates(false);
    });
  }

  function txSort(a, b) {
    return b.date.localeCompare(a.date) || (b.createdAt || 0) - (a.createdAt || 0);
  }

  function activeBills() {
    return state.bills
      .filter((bill) => bill.status === 'active')
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }

  /* ---------- toast ---------- */
  const TOAST_ICONS = {
    income: 'plus', expense: 'minus', reminder: 'bell',
    error: 'alert', success: 'check', info: 'bulb'
  };

  function toast(message, type, options) {
    if (!els.toast) return;
    const opts = options || {};
    const allowed = ['income', 'expense', 'reminder', 'error', 'info', 'success'];
    const kind = allowed.indexOf(type) !== -1 ? type : 'success';
    const item = document.createElement('div');
    item.className = 'toast-item ' + kind;
    const iconSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    iconSvg.setAttribute('class', 'icon');
    iconSvg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#i-' + (TOAST_ICONS[kind] || 'check'));
    iconSvg.appendChild(use);
    const text = document.createElement('span');
    text.className = 'toast-text';
    text.textContent = String(message == null ? '' : message);
    item.appendChild(iconSvg);
    item.appendChild(text);
    if (opts.actionLabel && typeof opts.onAction === 'function') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'toast-action';
      action.textContent = opts.actionLabel;
      action.addEventListener('click', () => {
        if (item.dataset.done) return;
        item.dataset.done = '1';
        opts.onAction();
        item.classList.add('leaving');
        window.setTimeout(() => item.remove(), 200);
      });
      item.appendChild(action);
    }
    els.toast.appendChild(item);
    while (els.toast.children.length > 4) els.toast.removeChild(els.toast.firstElementChild);
    const ttl = opts.duration || (kind === 'error' ? 6000 : 4200);
    window.setTimeout(() => {
      if (!item.isConnected || item.dataset.done) return;
      item.classList.add('leaving');
      window.setTimeout(() => item.remove(), 220);
    }, ttl);
  }

  /* ---------- bill helpers ---------- */
  function billStatus(bill) {
    if (bill.status === 'paid') return 'paid';
    const diff = dayDiff(todayISO(), bill.dueDate);
    if (diff < 0) return 'overdue';
    if (diff === 0) return 'today';
    if (diff <= 7) return 'soon';
    return 'upcoming';
  }

  function billStatusLabel(status) {
    if (status === 'paid') return 'Оплачен';
    if (status === 'overdue') return 'Просрочен';
    if (status === 'today') return 'Сегодня';
    if (status === 'soon') return 'Скоро';
    return 'Активен';
  }

  const REPEAT_LABELS = {
    weekly: 'каждую неделю',
    monthly: 'каждый месяц',
    quarterly: 'раз в три месяца',
    yearly: 'раз в год',
    once: 'один раз'
  };

  function repeatLabel(bill) {
    return REPEAT_LABELS[bill.repeat] || REPEAT_LABELS.monthly;
  }

  function nextRepeatDate(date, repeat) {
    if (repeat === 'weekly') {
      const next = parseISO(date);
      next.setDate(next.getDate() + 7);
      return isoOf(next);
    }
    if (repeat === 'quarterly') return addMonthsISO(date, 3);
    if (repeat === 'yearly') return addMonthsISO(date, 12);
    return addMonthsISO(date, 1);
  }

  function dueLabel(bill) {
    const diff = dayDiff(todayISO(), bill.dueDate);
    const days = plural(Math.abs(diff), 'день', 'дня', 'дней');
    if (diff < 0) return 'просрочен на ' + Math.abs(diff) + ' ' + days;
    if (diff === 0) return 'оплатить сегодня';
    if (diff === 1) return 'оплатить завтра';
    if (diff <= 6) return 'через ' + diff + ' ' + days;
    return 'до ' + shortDate(bill.dueDate);
  }

  function billInfoLine(bill) {
    const status = billStatus(bill);
    if (status === 'paid') {
      return 'Оплачен' + (bill.paidDate ? ' ' + shortDate(bill.paidDate) : '') + ' · ' + repeatLabel(bill);
    }
    return repeatLabel(bill) + ' · ' + dueLabel(bill);
  }

  /* ---------- period helpers ---------- */
  function selectedMonthKey() {
    return periodRange().anchor.slice(0, 7);
  }

  function periodTransactions() {
    if (state.allTime) return state.transactions.slice();
    const range = periodRange();
    return state.transactions.filter((tx) => tx.date >= range.start && tx.date <= range.end);
  }

  function matchesQuery(text, query) {
    const hay = String(text == null ? '' : text).toLowerCase();
    const needle = String(query || '').toLowerCase();
    if (!needle) return true;
    if (hay.indexOf(needle) !== -1) return true;
    let index = 0;
    for (const ch of hay) {
      if (ch === needle[index]) {
        index += 1;
        if (index === needle.length) return true;
      }
    }
    return false;
  }

  /* ---------- render: root ---------- */
  function renderAll() {
    renderPeriodCaption();
    renderWelcome();
    renderOverview();
    renderIncome();
    renderOps();
    renderTables();
    renderBills();
    renderProfile();
    renderTopics();
    renderAlerts();
    renderConvert();
    renderRatesStatus();
    renderTaxes();
    renderCategoryView();
    renderBadges();
    updateNotifyUI();
    updateFooter();
    markThemeOptions();
    renderAmountMeta();
    refreshBillTitles();
    renderAutoBackupStatus();
  }

  function renderPeriodCaption() {
    if (!els.periodCaption) return;
    els.periodCaption.textContent = periodCaptionText();
    const range = periodRange();
    if (els.period) els.period.value = range.anchor.slice(0, 7);
    if (els.periodLabelText) els.periodLabelText.textContent = periodLabel();
    if (els.allTimeBtn) {
      els.allTimeBtn.classList.toggle('active', state.allTime);
      els.allTimeBtn.setAttribute('aria-pressed', state.allTime ? 'true' : 'false');
    }
    document.querySelectorAll('.period-units button').forEach((button) => {
      const active = button.dataset.unit === range.unit;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    const unitInfo = PERIOD_UNITS.filter((item) => item.id === range.unit)[0];
    if (els.periodPrev && unitInfo) els.periodPrev.setAttribute('aria-label', 'Предыдущий ' + unitInfo.one);
    if (els.periodNext && unitInfo) els.periodNext.setAttribute('aria-label', 'Следующий ' + unitInfo.one);
    if (els.periodPop && !els.periodPop.hidden) renderCalendar();
  }

  /* ---------- render: overview ---------- */
  function renderOverview() {
    const all = state.transactions;
    let balance = 0;
    let totalIncome = 0;
    let totalExpense = 0;
    all.forEach((tx) => {
      if (tx.type === 'income') {
        totalIncome += tx.amount;
        balance += tx.amount;
      } else {
        totalExpense += tx.amount;
        balance -= tx.amount;
      }
    });

    const period = periodTransactions();
    let income = 0;
    let expense = 0;
    period.forEach((tx) => {
      if (tx.type === 'income') income += tx.amount;
      else expense += tx.amount;
    });
    const result = income - expense;

    els.mBalance.textContent = fmtMoney(balance);
    els.mBalance.classList.toggle('negative', balance < 0);
    els.mBalanceSub.textContent = all.length
      ? all.length + ' ' + plural(all.length, 'операция', 'операции', 'операций') + ' за всё время'
      : 'нет операций';

    els.mIncome.textContent = fmtMoney(income);
    els.mIncomeSub.textContent = period.filter((tx) => tx.type === 'income').length + ' ' +
      plural(period.filter((tx) => tx.type === 'income').length, 'поступление', 'поступления', 'поступлений');

    els.mExpense.textContent = fmtMoney(expense);
    els.mExpenseSub.textContent = period.filter((tx) => tx.type === 'expense').length + ' ' +
      plural(period.filter((tx) => tx.type === 'expense').length, 'списание', 'списания', 'списаний');

    els.mResult.textContent = fmtMoney(result);
    els.mResult.classList.toggle('positive', result > 0);
    els.mResult.classList.toggle('negative', result < 0);
    if (income > 0) {
      els.mResultSub.textContent = Math.round((result / income) * 100) + '% от доходов';
    } else if (expense > 0) {
      els.mResultSub.textContent = 'только расходы за период';
    } else {
      els.mResultSub.textContent = state.allTime ? 'за всё время' : periodCaptionText();
    }

    renderOverviewBills();
    renderOverviewOps();
    renderMonthChart();
    renderCategoryChart(period);
  }

  function renderOverviewBills() {
    const bills = activeBills();
    if (!bills.length) {
      els.overviewBills.innerHTML =
        '<div class="empty small">Нет обязательных платежей.<br>Добавьте аренду или подписку — напомню о дате.' +
        '<button class="btn btn-ghost btn-sm" type="button" data-action="add-bill">Добавить платёж</button></div>';
      return;
    }
    els.overviewBills.innerHTML = bills.slice(0, 4).map((bill) => {
      const status = billStatus(bill);
      return '<button class="bill-mini ' + status + '" type="button" data-action="bill-open" data-id="' + bill.id + '">' +
        '<span class="status-dot ' + status + '"></span>' +
        '<span class="bill-mini-main"><strong>' + esc(bill.title) + '</strong><small>' + esc(dueLabel(bill)) + '</small></span>' +
        '<span class="bill-mini-amount">' + fmtMoney(bill.amount) + '</span>' +
        '</button>';
    }).join('');
  }

  function renderOverviewOps() {
    const recent = state.transactions.slice().sort(txSort).slice(0, 5);
    if (!recent.length) {
      els.overviewOps.innerHTML =
        '<div class="empty small">Пока нет операций. Добавьте первый доход или расход.' +
        '<button class="btn btn-ghost btn-sm" type="button" data-action="add-tx">Добавить операцию</button></div>';
      return;
    }
    els.overviewOps.innerHTML = recent.map((tx) => {
      return '<button class="op-mini" type="button" data-action="tx-edit" data-id="' + tx.id + '">' +
        '<span class="avatar avatar-sm tint-' + tx.type + '">' + esc(initial(tx.category)) + '</span>' +
        '<span class="op-mini-main"><strong>' + esc(tx.category) + '</strong><small>' +
        esc(tx.note || (tx.type === 'income' ? 'Доход' : 'Расход')) + ' · ' + esc(shortDate(tx.date)) + '</small></span>' +
        '<span class="amount ' + tx.type + '">' + signedMoney(tx.amount, tx.type) + '</span>' +
        '</button>';
    }).join('');
  }

  function monthRangeLabel(firstKey, lastKey) {
    const firstYear = firstKey.slice(0, 4);
    const lastYear = lastKey.slice(0, 4);
    const first = MONTHS_SHORT[Number(firstKey.slice(5, 7)) - 1];
    const last = MONTHS_SHORT[Number(lastKey.slice(5, 7)) - 1];
    return firstYear === lastYear
      ? first + ' — ' + last + ' ' + lastYear
      : first + ' ' + firstYear + ' — ' + last + ' ' + lastYear;
  }

  function compactMoney(value) {
    const num = Math.abs(Number(value) || 0);
    const symbol = (CURRENCIES[state.currency] || {}).short || '';
    const trim = (n) => {
      const rounded = Math.round(n * 10) / 10;
      return String(rounded).replace('.', ',');
    };
    const sign = value < 0 ? '−' : '';
    if (num >= 1000000) return sign + trim(num / 1000000) + ' млн ' + symbol;
    if (num >= 1000) return sign + trim(num / 1000) + ' тыс ' + symbol;
    return sign + Math.round(num) + ' ' + symbol;
  }

  function niceAxisMax(value) {
    if (!(value > 0)) return 0;
    const magnitude = Math.pow(10, Math.floor(Math.log10(value)));
    const steps = [1, 1.5, 2, 2.5, 3, 4, 5, 7.5, 10];
    for (let i = 0; i < steps.length; i += 1) {
      if (value <= steps[i] * magnitude) return steps[i] * magnitude;
    }
    return 10 * magnitude;
  }

  function renderMonthChart() {
    const months = state.chartMonths || 6;
    const anchor = shiftMonth(selectedMonthKey(), -state.chartOffset * months);
    const keys = [];
    for (let i = months - 1; i >= 0; i -= 1) keys.push(shiftMonth(anchor, -i));
    const totals = {};
    keys.forEach((key) => { totals[key] = { income: 0, expense: 0 }; });
    state.transactions.forEach((tx) => {
      const key = tx.date.slice(0, 7);
      if (!totals[key]) return;
      if (tx.type === 'income') totals[key].income += tx.amount;
      else totals[key].expense += tx.amount;
    });

    if (els.chartRange) els.chartRange.textContent = monthRangeLabel(keys[0], keys[keys.length - 1]);
    if (els.chartNext) els.chartNext.disabled = state.chartOffset === 0;
    if (els.chartPeriod) {
      Array.from(els.chartPeriod.querySelectorAll('[data-months]')).forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.months) === months);
      });
    }

    const dataMax = Math.max(0, ...keys.map((key) => Math.max(totals[key].income, totals[key].expense)));
    const scaleMax = niceAxisMax(dataMax);
    let periodExpense = 0;
    keys.forEach((key) => { periodExpense += totals[key].expense; });
    els.sixTotal.textContent = periodExpense > 0
      ? '−' + fmtMoney(periodExpense) + ' · ' + months + ' мес'
      : months + ' месяцев';

    if (dataMax <= 0) {
      els.monthChart.classList.add('is-empty');
      if (els.chartYAxis) els.chartYAxis.innerHTML = '';
      els.monthChart.innerHTML = '<div class="empty small">Нет операций за эти месяцы</div>';
      return;
    }
    els.monthChart.classList.remove('is-empty');

    if (els.chartYAxis) {
      const ticks = [scaleMax, scaleMax / 2, 0];
      els.chartYAxis.innerHTML = ticks.map((tick) => '<span>' + esc(compactMoney(tick)) + '</span>').join('');
    }

    els.monthChart.innerHTML = keys.map((key) => {
      const item = totals[key];
      const month = Number(key.slice(5, 7));
      const incHeight = item.income > 0 ? Math.max(2, Math.round((item.income / scaleMax) * 100)) : 0;
      const expHeight = item.expense > 0 ? Math.max(2, Math.round((item.expense / scaleMax) * 100)) : 0;
      const title = monthTitle(key) + ': доходы ' + fmtMoney(item.income) + ', расходы ' + fmtMoney(item.expense);
      return '<div class="mgroup" title="' + esc(title) + '">' +
        '<div class="mbars">' +
        '<div class="mbar income" style="height:' + incHeight + '%"></div>' +
        '<div class="mbar expense" style="height:' + expHeight + '%"></div>' +
        '</div>' +
        '<span class="mlabel">' + MONTHS_SHORT[month - 1] + '</span>' +
        '</div>';
    }).join('');
  }

  function renderCategoryChart(period) {
    const totals = new Map();
    const counts = new Map();
    let total = 0;
    period.forEach((tx) => {
      if (tx.type !== 'expense') return;
      totals.set(tx.category, (totals.get(tx.category) || 0) + tx.amount);
      counts.set(tx.category, (counts.get(tx.category) || 0) + 1);
      total += tx.amount;
    });

    els.catTotal.textContent = total > 0 ? '−' + fmtMoney(total) : '';
    if (!totals.size) {
      els.categoryChart.innerHTML = '<div class="empty small">Расходов за период пока нет</div>';
      return;
    }

    const rows = Array.from(totals.entries()).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const max = rows.length ? rows[0][1] : 1;
    els.categoryChart.innerHTML = rows.map((row) => {
      const count = counts.get(row[0]) || 0;
      const share = total > 0 ? Math.round((row[1] / total) * 100) : 0;
      const title = row[0] + ': ' + fmtMoney(row[1]) + ' · ' + share + '% · ' +
        count + ' ' + plural(count, 'операция', 'операции', 'операций');
      return '<button class="cat-row" type="button" data-action="cat-open" data-cat="' + esc(row[0]) + '" title="' + esc(title) + '">' +
        '<div class="cat-top"><span class="cat-name">' + esc(row[0]) + '</span>' +
        '<span class="cat-value">' + fmtMoney(row[1]) +
        '<span class="cat-count">' + count + '</span></span></div>' +
        '<div class="cat-track"><div class="cat-fill" style="width:' + Math.max(3, Math.round((row[1] / max) * 100)) + '%"></div></div>' +
        '</button>';
    }).join('');
  }

  /* ---------- render: operations ---------- */
  function renderOps() {
    const categories = Array.from(new Set(
      state.transactions.map((tx) => tx.category).filter(Boolean)
    )).sort((a, b) => a.localeCompare(b, 'ru'));

    if (state.filters.category !== 'all' && categories.indexOf(state.filters.category) === -1) {
      state.filters.category = 'all';
    }

    const options = ['<option value="all">Все категории</option>'].concat(
      categories.map((cat) => '<option value="' + esc(cat) + '">' + esc(cat) + '</option>')
    ).join('');
    if (els.filterCategory.innerHTML !== options) els.filterCategory.innerHTML = options;
    if (els.filterCategory.value !== state.filters.category) els.filterCategory.value = state.filters.category;
    if (els.filterType.value !== state.filters.type) els.filterType.value = state.filters.type;
    if (els.filterSearch.value !== state.filters.search) els.filterSearch.value = state.filters.search;

    els.opsCaption.textContent = state.allTime
      ? 'Все доходы и расходы за всё время'
      : 'Доходы и расходы ' + periodCaptionText();

    const query = state.filters.search.trim();
    const period = periodTransactions();
    const filtered = period.filter((tx) => {
      if (state.filters.type !== 'all' && tx.type !== state.filters.type) return false;
      if (state.filters.category !== 'all' && tx.category !== state.filters.category) return false;
      if (query) {
        const haystack = [tx.category, tx.note, String(tx.amount), fmtMoney(tx.amount), shortDate(tx.date), dayLabel(tx.date)];
        if (!haystack.some((part) => matchesQuery(part, query))) return false;
      }
      return true;
    }).sort(txSort);

    let income = 0;
    let expense = 0;
    filtered.forEach((tx) => {
      if (tx.type === 'income') income += tx.amount;
      else expense += tx.amount;
    });
    els.listSummary.textContent = filtered.length
      ? filtered.length + ' ' + plural(filtered.length, 'операция', 'операции', 'операций') + ' · итог ' + signedByValue(income - expense)
      : '';

    if (!filtered.length) {
      const hasAny = state.transactions.length > 0;
      els.txList.innerHTML = '<div class="empty">' +
        (hasAny ? 'По фильтрам ничего не найдено.' : 'Пока нет операций.') +
        '<button class="btn btn-ghost btn-sm" type="button" data-action="' + (hasAny ? 'reset-filters' : 'add-tx') + '">' +
        (hasAny ? 'Сбросить фильтры' : 'Добавить операцию') + '</button></div>';
      return;
    }

    els.txList.innerHTML = dayGroupsHtml(filtered);
  }

  /* ---------- render: income ---------- */
  function renderIncome() {
    if (!els.incomePeriod) return;
    const items = periodTransactions().filter((tx) => tx.type === 'income').sort(txSort);
    const total = items.reduce((sum, tx) => sum + tx.amount, 0);
    const totals = new Map();
    items.forEach((tx) => {
      totals.set(tx.category, (totals.get(tx.category) || 0) + tx.amount);
    });
    const top = Array.from(totals.entries()).sort((a, b) => b[1] - a[1])[0];

    els.incomeCaption.textContent = state.allTime
      ? 'Все поступления за всё время'
      : 'Поступления ' + periodCaptionText();
    els.incomePeriod.textContent = fmtMoney(total);
    els.incomeCount.textContent = String(items.length);
    els.incomeTop.textContent = top ? top[0] : '—';
    els.incomeTop.title = top ? top[0] + ' · ' + fmtMoney(top[1]) : '';
    els.incomeListTotal.textContent = items.length
      ? items.length + ' ' + plural(items.length, 'поступление', 'поступления', 'поступлений')
      : '';
    els.incomeList.innerHTML = items.length
      ? dayGroupsHtml(items)
      : '<div class="empty">За выбранный период доходов нет.' +
        '<button class="btn btn-ghost btn-sm" type="button" data-action="add-income">Добавить доход</button></div>';
    els.incomeChartTotal.textContent = total > 0 ? '+' + fmtMoney(total) : '';
    if (!totals.size) {
      els.incomeChart.innerHTML = '<div class="empty small">Источники появятся после первого дохода</div>';
      return;
    }
    const rows = Array.from(totals.entries()).sort((a, b) => b[1] - a[1]).slice(0, 7);
    const max = rows[0][1] || 1;
    els.incomeChart.innerHTML = rows.map((row) => {
      const share = total > 0 ? Math.round((row[1] / total) * 100) : 0;
      return '<div class="cat-row income-row" title="' + esc(row[0] + ': ' + fmtMoney(row[1]) + ' · ' + share + '%') + '">' +
        '<div class="cat-top"><span class="cat-name">' + esc(row[0]) + '</span>' +
        '<span class="cat-value">' + fmtMoney(row[1]) + '<span class="cat-count">' + share + '%</span></span></div>' +
        '<div class="cat-track"><div class="cat-fill income-fill" style="width:' + Math.max(3, Math.round((row[1] / max) * 100)) + '%"></div></div>' +
        '</div>';
    }).join('');
  }

  /* ---------- spreadsheet ---------- */
  const SHEET_MAX_ROWS = 300;
  const SHEET_MAX_COLS = 12;

  function sheetColName(index) {
    let name = '';
    let n = index + 1;
    while (n > 0) {
      const rem = (n - 1) % 26;
      name = String.fromCharCode(65 + rem) + name;
      n = Math.floor((n - 1) / 26);
    }
    return name;
  }

  function sheetRefToCell(ref) {
    const match = /^\$?([A-Z]{1,2})\$?([0-9]{1,4})$/i.exec(String(ref || '').trim());
    if (!match) return null;
    let col = 0;
    const letters = match[1].toUpperCase();
    for (let i = 0; i < letters.length; i += 1) col = col * 26 + letters.charCodeAt(i) - 64;
    return { r: Number(match[2]) - 1, c: col - 1 };
  }

  function normalizeSheet(raw) {
    const source = raw && typeof raw === 'object' ? raw : {};
    const title = cleanText(source.title, 60) || 'Мои расчёты';
    const rows = [];
    asArray(source.rows).slice(0, SHEET_MAX_ROWS).forEach((row) => {
      const cells = asArray(row).slice(0, SHEET_MAX_COLS).map((cell) => cleanText(cell, 200));
      while (cells.length < 2) cells.push('');
      rows.push(cells);
    });
    while (rows.length < 2) rows.push(['', '']);
    return { title: title, rows: rows };
  }

  function sheetRaw(r, c) {
    const row = state.sheet.rows[r];
    return row && row[c] != null ? String(row[c]) : '';
  }

  function sheetSet(r, c, value) {
    while (state.sheet.rows.length <= r) state.sheet.rows.push([]);
    const row = state.sheet.rows[r];
    while (row.length <= c) row.push('');
    row[c] = cleanText(value, 200);
  }

  function sheetParseNumber(raw) {
    const text = String(raw == null ? '' : raw).replace(/[\s\u00a0]/g, '').replace(',', '.');
    if (!text || !/^-?\d*\.?\d+$/.test(text)) return null;
    const value = Number(text);
    return Number.isFinite(value) ? value : null;
  }

  function sheetNumberAt(r, c, seen) {
    if (r < 0 || c < 0 || r >= state.sheet.rows.length) return null;
    const raw = sheetRaw(r, c).trim();
    if (!raw) return null;
    if (raw.charAt(0) === '=') {
      const key = r + ',' + c;
      if (seen && seen[key]) return null;
      const nextSeen = seen || {};
      nextSeen[key] = true;
      const value = evalSheetFormula(raw.slice(1), nextSeen);
      delete nextSeen[key];
      return Number.isFinite(value) ? value : null;
    }
    return sheetParseNumber(raw);
  }

  function evalSheetFormula(source, seen) {
    const src = String(source || '');
    let pos = 0;
    function fail() { throw new Error('formula'); }
    function skip() { while (pos < src.length && /\s/.test(src.charAt(pos))) pos += 1; }
    function expect(ch) {
      skip();
      if (src.charAt(pos) !== ch) fail();
      pos += 1;
    }
    function readRef() {
      skip();
      const match = /^\$?[A-Z]{1,2}\$?[0-9]{1,4}/i.exec(src.slice(pos));
      if (!match) return null;
      const cell = sheetRefToCell(match[0]);
      if (!cell) return null;
      pos += match[0].length;
      return cell;
    }
    function readRange() {
      const save = pos;
      const first = readRef();
      if (!first) { pos = save; return null; }
      skip();
      if (src.charAt(pos) !== ':') { pos = save; return null; }
      pos += 1;
      const second = readRef();
      if (!second) fail();
      const values = [];
      const r1 = Math.min(first.r, second.r);
      const r2 = Math.max(first.r, second.r);
      const c1 = Math.min(first.c, second.c);
      const c2 = Math.max(first.c, second.c);
      for (let r = r1; r <= r2 && r < SHEET_MAX_ROWS; r += 1) {
        for (let c = c1; c <= c2 && c < SHEET_MAX_COLS; c += 1) {
          const value = sheetNumberAt(r, c, seen);
          if (value != null) values.push(value);
        }
      }
      return values;
    }
    function readFunction(name) {
      expect('(');
      const values = [];
      skip();
      if (src.charAt(pos) !== ')') {
        for (;;) {
          const range = readRange();
          if (range) {
            values.push.apply(values, range);
          } else {
            values.push(parseExpression());
          }
          skip();
          if (src.charAt(pos) === ',') { pos += 1; continue; }
          break;
        }
      }
      expect(')');
      const fn = name.toUpperCase();
      if (!values.length) return 0;
      if (fn === 'SUM') return values.reduce((a, b) => a + b, 0);
      if (fn === 'AVG' || fn === 'AVERAGE') return values.reduce((a, b) => a + b, 0) / values.length;
      if (fn === 'MIN') return Math.min.apply(null, values);
      if (fn === 'MAX') return Math.max.apply(null, values);
      if (fn === 'COUNT') return values.length;
      fail();
      return 0;
    }
    function parsePrimary() {
      skip();
      const ch = src.charAt(pos);
      if (ch === '(') {
        pos += 1;
        const value = parseExpression();
        expect(')');
        return value;
      }
      const fnMatch = /^[A-Z]+(?=\s*\()/i.exec(src.slice(pos));
      if (fnMatch) {
        pos += fnMatch[0].length;
        return readFunction(fnMatch[0]);
      }
      const numMatch = /^\d+(?:[.,]\d+)?/.exec(src.slice(pos));
      if (numMatch) {
        pos += numMatch[0].length;
        return Number(numMatch[0].replace(',', '.'));
      }
      const cell = readRef();
      if (cell) {
        const value = sheetNumberAt(cell.r, cell.c, seen);
        return value == null ? 0 : value;
      }
      fail();
      return 0;
    }
    function parsePower() {
      let value = parsePrimary();
      skip();
      while (src.charAt(pos) === '^') {
        pos += 1;
        value = Math.pow(value, parsePrimary());
        skip();
      }
      return value;
    }
    function parseUnary() {
      skip();
      if (src.charAt(pos) === '-') { pos += 1; return -parseUnary(); }
      if (src.charAt(pos) === '+') { pos += 1; return parseUnary(); }
      return parsePower();
    }
    function parseTerm() {
      let value = parseUnary();
      skip();
      while (src.charAt(pos) === '*' || src.charAt(pos) === '/') {
        const op = src.charAt(pos);
        pos += 1;
        const right = parseUnary();
        value = op === '*' ? value * right : (right === 0 ? 0 : value / right);
        skip();
      }
      return value;
    }
    function parseExpression() {
      let value = parseTerm();
      skip();
      while (src.charAt(pos) === '+' || src.charAt(pos) === '-') {
        const op = src.charAt(pos);
        pos += 1;
        const right = parseTerm();
        value = op === '+' ? value + right : value - right;
        skip();
      }
      return value;
    }
    const result = parseExpression();
    skip();
    if (pos < src.length) fail();
    return result;
  }

  function sheetDisplay(raw) {
    const text = String(raw == null ? '' : raw).trim();
    if (text.charAt(0) !== '=') return text;
    try {
      const value = evalSheetFormula(text.slice(1), {});
      if (!Number.isFinite(value)) return '#ОШИБКА';
      const rounded = Math.round(value * 100) / 100;
      return String(rounded).replace('.', ',');
    } catch (err) {
      return '#ОШИБКА';
    }
  }

  function persistSheet() {
    return saveJSON(SHEET_KEY, state.sheet);
  }

  function renderTables() {
    renderSheet();
  }

  function renderSheet() {
    if (!els.sheetGrid) return;
    const rows = state.sheet.rows;
    const cols = Math.max(2, rows.reduce((max, row) => Math.max(max, row.length), 0));
    if (els.sheetTitle && document.activeElement !== els.sheetTitle) els.sheetTitle.value = state.sheet.title;
    let html = '<thead><tr><th class="sheet-corner" aria-hidden="true"></th>';
    for (let c = 0; c < cols; c += 1) html += '<th scope="col">' + sheetColName(c) + '</th>';
    html += '</tr></thead><tbody>';
    rows.forEach((row, r) => {
      html += '<tr><th scope="row">' + (r + 1) + '</th>';
      for (let c = 0; c < cols; c += 1) {
        const raw = row[c] == null ? '' : row[c];
        const isFormula = String(raw).trim().charAt(0) === '=';
        html += '<td contenteditable="true" spellcheck="false" data-r="' + r + '" data-c="' + c + '"' +
          (isFormula ? ' class="is-formula" title="' + esc(raw) + '"' : '') + '>' +
          esc(sheetDisplay(raw)) + '</td>';
      }
      html += '</tr>';
    });
    html += '</tbody>';
    els.sheetGrid.innerHTML = html;
    renderSheetSummary();
  }

  function renderSheetSummary() {
    if (!els.sheetSummary) return;
    const rows = state.sheet.rows;
    const cols = Math.max(2, rows.reduce((max, row) => Math.max(max, row.length), 0));
    const totals = [];
    const isTotalRow = (row) => {
      const label = String((row && row[0]) || '').trim().toLowerCase();
      return label.indexOf('итог') === 0 || label.indexOf('total') === 0;
    };
    for (let c = 0; c < cols; c += 1) {
      let sum = 0;
      let count = 0;
      for (let r = 0; r < rows.length; r += 1) {
        if (isTotalRow(rows[r])) continue;
        const value = sheetNumberAt(r, c, {});
        if (value != null) { sum += value; count += 1; }
      }
      if (count) totals.push({ col: c, sum: sum, count: count });
    }
    let formulas = 0;
    rows.forEach((row) => row.forEach((cell) => {
      if (String(cell || '').trim().charAt(0) === '=') formulas += 1;
    }));
    if (els.sheetSummaryTotal) {
      els.sheetSummaryTotal.textContent = rows.length + ' ' + plural(rows.length, 'строка', 'строки', 'строк') +
        ' · ' + cols + ' ' + plural(cols, 'столбец', 'столбца', 'столбцов') +
        (formulas ? ' · ' + formulas + ' ' + plural(formulas, 'формула', 'формулы', 'формул') : '');
    }
    if (!totals.length) {
      els.sheetSummary.innerHTML = '<div class="empty small">Добавьте числа или формулы — здесь появятся итоги по столбцам.</div>';
      return;
    }
    els.sheetSummary.innerHTML = totals.map((item) =>
      '<div class="sheet-sum-item"><span>Столбец ' + sheetColName(item.col) + ' · ' + item.count + ' ' +
      plural(item.count, 'число', 'числа', 'чисел') + '</span><strong>' +
      esc(String(Math.round(item.sum * 100) / 100).replace('.', ',')) + '</strong></div>').join('');
  }

  function refreshSheetCells() {
    if (!els.sheetGrid) return;
    const active = document.activeElement;
    Array.prototype.forEach.call(els.sheetGrid.querySelectorAll('td[contenteditable]'), (cell) => {
      if (cell === active && cell.isContentEditable) return;
      const raw = sheetRaw(Number(cell.dataset.r), Number(cell.dataset.c));
      cell.textContent = sheetDisplay(raw);
      const isFormula = raw.trim().charAt(0) === '=';
      cell.classList.toggle('is-formula', isFormula);
      if (isFormula) cell.title = raw;
      else cell.removeAttribute('title');
    });
    renderSheetSummary();
  }

  function commitSheetCell(cell) {
    if (!cell || !cell.dataset) return;
    const r = Number(cell.dataset.r);
    const c = Number(cell.dataset.c);
    const raw = String(cell.textContent || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
    sheetSet(r, c, raw);
    persistSheet();
    refreshSheetCells();
  }

  function focusSheetCell(r, c) {
    const cell = els.sheetGrid && els.sheetGrid.querySelector('td[data-r="' + r + '"][data-c="' + c + '"]');
    if (!cell) return;
    cell.focus();
    const range = document.createRange();
    range.selectNodeContents(cell);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }

  function addSheetRow() {
    const cols = Math.max(2, state.sheet.rows.reduce((max, row) => Math.max(max, row.length), 0));
    if (state.sheet.rows.length >= SHEET_MAX_ROWS) {
      toast('Достигнут предел строк', 'error');
      return;
    }
    state.sheet.rows.push(new Array(cols).fill(''));
    persistSheet();
    renderSheet();
    focusSheetCell(state.sheet.rows.length - 1, 0);
  }

  function addSheetCol() {
    const cols = Math.max(2, state.sheet.rows.reduce((max, row) => Math.max(max, row.length), 0));
    if (cols >= SHEET_MAX_COLS) {
      toast('Достигнут предел столбцов', 'error');
      return;
    }
    state.sheet.rows.forEach((row) => {
      while (row.length < cols) row.push('');
      row.push('');
    });
    persistSheet();
    renderSheet();
    toast('Добавлен столбец ' + sheetColName(cols));
  }

  function clearSheet() {
    if (!window.confirm('Очистить таблицу? Все строки и формулы будут удалены.')) return;
    state.sheet.rows = [['', '', '', ''], ['', '', '', '']];
    state.sheet.title = 'Мои расчёты';
    persistSheet();
    renderSheet();
    toast('Таблица очищена');
  }

  function sheetFromIncome() {
    const items = periodTransactions().filter((tx) => tx.type === 'income').sort(txSort);
    if (!items.length) {
      toast('За выбранный период доходов нет', 'error');
      return;
    }
    const rows = [['Дата', 'Источник', 'Сумма']];
    items.forEach((tx) => rows.push([tx.date, tx.category, String(tx.amount).replace('.', ',')]));
    const last = rows.length;
    rows.push(['Итого', '', '=SUM(C2:C' + last + ')']);
    state.sheet = normalizeSheet({ title: 'Доходы · ' + (state.allTime ? 'всё время' : periodCaptionText()), rows: rows });
    persistSheet();
    setTab('tables');
    renderSheet();
    toast('Таблица доходов собрана');
  }

  function sheetFromTransactions() {
    const items = periodTransactions().sort(txSort);
    if (!items.length) {
      toast('За выбранный период операций нет', 'error');
      return;
    }
    if (state.sheet.rows.some((row) => row.some((cell) => String(cell || '').trim())) &&
      !window.confirm('Заменить текущую таблицу операциями за период?')) return;
    const rows = [['Дата', 'Статья', 'Доход', 'Расход', 'Сальдо']];
    items.forEach((tx) => {
      rows.push([tx.date, tx.category, tx.type === 'income' ? String(tx.amount).replace('.', ',') : '', tx.type === 'expense' ? String(tx.amount).replace('.', ',') : '']);
    });
    const bodyLast = rows.length;
    rows.forEach((row, index) => {
      if (index === 0) return;
      row.push('=C' + (index + 1) + '-D' + (index + 1));
    });
    rows.push(['Итого', '', '=SUM(C2:C' + bodyLast + ')', '=SUM(D2:D' + bodyLast + ')', '=C' + (bodyLast + 1) + '-D' + (bodyLast + 1)]);
    state.sheet = normalizeSheet({ title: 'Операции · ' + (state.allTime ? 'всё время' : periodCaptionText()), rows: rows });
    persistSheet();
    setTab('tables');
    renderSheet();
    toast('Таблица собрана из ' + items.length + ' ' + plural(items.length, 'операция', 'операции', 'операций'));
  }

  function exportIncomeCsv() {
    const items = periodTransactions().filter((tx) => tx.type === 'income').sort(txSort);
    if (!items.length) {
      toast('За выбранный период доходов нет', 'error');
      return;
    }
    const lines = [['Дата', 'Источник', 'Сумма', 'Валюта', 'Комментарий']];
    items.forEach((tx) => {
      lines.push([tx.date, tx.category, String(tx.amount).replace('.', ','), state.currency, tx.note]);
    });
    const csv = lines.map((cols) => cols.map(csvCell).join(';')).join('\r\n');
    downloadBlob(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }), 'monetrit-income-' + todayISO() + '.csv');
    toast('Доходы скачаны');
  }

  function parseCsvText(text) {
    const rows = [];
    let row = [];
    let cell = '';
    let quoted = false;
    const src = String(text || '').replace(/^\ufeff/, '');
    for (let i = 0; i < src.length; i += 1) {
      const ch = src.charAt(i);
      if (quoted) {
        if (ch === '"' && src.charAt(i + 1) === '"') { cell += '"'; i += 1; }
        else if (ch === '"') quoted = false;
        else cell += ch;
      } else if (ch === '"') quoted = true;
      else if (ch === ';' || ch === ',' || ch === '\t') { row.push(cell); cell = ''; }
      else if (ch === '\n') { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; }
      else cell += ch;
    }
    if (cell || row.length) { row.push(cell.replace(/\r$/, '')); rows.push(row); }
    return rows.filter((item) => item.some((value) => String(value).trim() !== '')).slice(0, SHEET_MAX_ROWS);
  }

  function importSheetCsv(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const rows = parseCsvText(reader.result);
      if (!rows.length) {
        toast('В файле не найдено строк', 'error');
        return;
      }
      state.sheet = normalizeSheet({ title: file.name.replace(/\.csv$/i, ''), rows: rows });
      persistSheet();
      renderSheet();
      toast('Загружено строк: ' + rows.length);
    };
    reader.onerror = () => toast('Не удалось прочитать файл', 'error');
    reader.readAsText(file, 'utf-8');
  }

  function rawCsvCell(value) {
    const text = String(value == null ? '' : value);
    return /[";\r\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
  }

  function exportSheetCsv() {
    const rows = state.sheet.rows;
    const csv = rows.map((row) => row.map((cell) => rawCsvCell(cell)).join(';')).join('\r\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    downloadBlob(blob, (state.sheet.title || 'monetrit-table').replace(/[^\wа-яА-ЯёЁ -]+/g, '').trim().replace(/\s+/g, '-') + '.csv');
    toast('Таблица скачана');
  }

  function dayGroupsHtml(items) {
    const groups = new Map();
    items.forEach((tx) => {
      if (!groups.has(tx.date)) groups.set(tx.date, []);
      groups.get(tx.date).push(tx);
    });
    let html = '';
    groups.forEach((dayItems, date) => {
      let dayNet = 0;
      dayItems.forEach((tx) => { dayNet += tx.type === 'income' ? tx.amount : -tx.amount; });
      html += '<section class="day-group"><div class="day-head"><span>' + esc(dayLabel(date)) + '</span>' +
        '<span class="amount ' + (dayNet >= 0 ? 'income' : 'expense') + '">' + signedByValue(dayNet) + '</span></div>' +
        dayItems.map(txRowHtml).join('') +
        '</section>';
    });
    return html;
  }

  /* ---------- drill-down: category ---------- */
  function openCategory(category) {
    state.categoryFocus = category;
    setTab('category');
  }

  function renderCategoryView() {
    if (!els.catList) return;
    const category = state.categoryFocus;
    if (!category) {
      els.catTitle.textContent = 'Категория';
      els.catCaption.textContent = '';
      els.catSummary.textContent = '';
      els.catList.innerHTML = '<div class="empty">Выберите категорию на вкладке «Мои финансы».</div>';
      return;
    }
    const period = periodTransactions();
    const items = period.filter((tx) => tx.type === 'expense' && tx.category === category).sort(txSort);
    const total = items.reduce((sum, tx) => sum + tx.amount, 0);
    els.catTitle.textContent = '«' + category + '»';
    els.catCaption.textContent = (state.allTime ? 'Все расходы за всё время' : 'Расходы ' + periodCaptionText()) +
      ' · нажмите на строку, чтобы изменить';
    els.catSummary.textContent = items.length
      ? items.length + ' ' + plural(items.length, 'операция', 'операции', 'операций') + ' · −' + fmtMoney(total)
      : '';
    els.catList.innerHTML = items.length
      ? dayGroupsHtml(items)
      : '<div class="empty">В этой категории за период нет операций.' +
        '<button class="btn btn-ghost btn-sm" type="button" data-action="add-tx">Добавить операцию</button></div>';
  }

  function txRowHtml(tx) {
    return '<div class="tx-row" data-id="' + tx.id + '" tabindex="0">' +
      '<span class="avatar avatar-sm tint-' + tx.type + '">' + esc(initial(tx.category)) + '</span>' +
      '<div class="tx-main"><strong>' + esc(tx.category) + '</strong><small>' +
      esc(tx.note || (tx.type === 'income' ? 'Доход' : 'Расход')) + '</small></div>' +
      '<span class="amount ' + tx.type + '">' + signedMoney(tx.amount, tx.type) + '</span>' +
      '<div class="tx-actions">' +
      '<button class="icon-btn" type="button" data-action="tx-edit" data-id="' + tx.id + '" aria-label="Изменить операцию" title="Изменить">' + icon('edit') + '</button>' +
      '<button class="icon-btn danger" type="button" data-action="tx-delete" data-id="' + tx.id + '" aria-label="Удалить операцию" title="Удалить">' + icon('trash') + '</button>' +
      '</div></div>';
  }

  /* ---------- render: bills ---------- */
  function renderBills() {
    const active = activeBills();
    const paid = state.bills.filter((bill) => bill.status === 'paid').sort((a, b) => (b.paidAt || 0) - (a.paidAt || 0));
    const overdue = active.filter((bill) => billStatus(bill) === 'overdue');

    if (!state.bills.length) {
      els.billsCaption.textContent = 'Аренда, подписки и другие регулярные списания';
    } else {
      els.billsCaption.textContent = active.length + ' активных · ' + overdue.length + ' просрочено';
    }

    const activeSum = active.reduce((sum, bill) => sum + bill.amount, 0);
    const paidSum = paid.reduce((sum, bill) => sum + bill.amount, 0);
    const overdueSum = overdue.reduce((sum, bill) => sum + bill.amount, 0);
    els.billSummary.innerHTML =
      '<div class="summary-chip"><span>К оплате</span><strong>' + fmtMoney(activeSum) + '</strong><small>' +
      active.length + ' ' + plural(active.length, 'платёж', 'платежа', 'платежей') + '</small></div>' +
      '<div class="summary-chip' + (overdue.length ? ' warn' : '') + '"><span>Просрочено</span><strong>' +
      overdue.length + '</strong><small>' + (overdue.length ? fmtMoney(overdueSum) : 'нет просрочек') + '</small></div>' +
      '<div class="summary-chip"><span>Оплачено</span><strong>' + fmtMoney(paidSum) + '</strong><small>' +
      paid.length + ' ' + plural(paid.length, 'платёж', 'платежа', 'платежей') + '</small></div>';

    const list = active.concat(paid);
    if (!list.length) {
      els.billsList.innerHTML = '<div class="empty">Платежей пока нет. Добавьте аренду, подписку или кредит — я напомню о дате.' +
        '<button class="btn btn-ghost btn-sm" type="button" data-action="add-bill">Добавить платёж</button></div>';
      return;
    }

    els.billsList.innerHTML = list.map((bill) => {
      const status = billStatus(bill);
      const date = parseISO(bill.dueDate);
      const day = date ? date.getDate() : '—';
      const month = date ? MONTHS_SHORT[date.getMonth()] : '';
      const inactive = status === 'paid' ? ' inactive' : '';
      const actions = status === 'paid'
        ? '<span class="paid-mark">' + icon('check') + 'Оплачен</span>' +
          '<button class="btn btn-ghost btn-sm" type="button" data-action="bill-unpay" data-id="' + bill.id + '">Вернуть</button>' +
          '<button class="icon-btn danger" type="button" data-action="bill-delete" data-id="' + bill.id + '" aria-label="Удалить платёж" title="Удалить">' + icon('trash') + '</button>'
        : '<button class="btn btn-pay" type="button" data-action="bill-pay" data-id="' + bill.id + '">' + icon('check') + 'Оплатить</button>' +
          '<button class="icon-btn" type="button" data-action="bill-edit" data-id="' + bill.id + '" aria-label="Изменить платёж" title="Изменить">' + icon('edit') + '</button>' +
          '<button class="icon-btn danger" type="button" data-action="bill-delete" data-id="' + bill.id + '" aria-label="Удалить платёж" title="Удалить">' + icon('trash') + '</button>';

      return '<article class="bill-card ' + status + inactive + '">' +
        '<div class="bill-date-box"><strong>' + day + '</strong><span>' + month + '</span></div>' +
        '<div class="bill-info"><div class="bill-title-row"><h3>' + esc(bill.title) + '</h3>' +
        '<span class="status-pill ' + status + '">' + billStatusLabel(status) + '</span></div>' +
        '<p>' + esc(billInfoLine(bill)) + '</p></div>' +
        '<div class="bill-money"><strong>' + fmtMoney(bill.amount) + '</strong><small>' +
        (status === 'paid' ? 'оплачен' : bill.repeat === 'once' ? 'разово' : bill.repeat === 'weekly' ? 'в неделю' : bill.repeat === 'quarterly' ? 'в квартал' : bill.repeat === 'yearly' ? 'в год' : 'в месяц') + '</small></div>' +
        '<div class="bill-actions">' + actions + '</div>' +
        '</article>';
    }).join('');
  }

  /* ---------- render: profile ---------- */
  function setAvatar(element, name, color, avatar) {
    if (!element) return;
    const glyph = AVATARS.indexOf(avatar) !== -1 ? avatar : '';
    const isIcon = glyph === AVATAR_ICON;
    if (isIcon) {
      element.innerHTML = '<img class="avatar-img" src="favicon.svg" alt="">';
    } else {
      element.textContent = glyph || initial(name);
    }
    element.classList.toggle('avatar-glyph', glyph !== '' && !isIcon);
    element.classList.toggle('avatar-icon', isIcon);
    element.style.background = color;
    element.style.color = textOn(color);
  }

  function renderAvatars() {
    if (!els.avatarPicker) return;
    els.avatarPicker.innerHTML = AVATARS.map((glyph) => {
      const active = glyph === state.profile.avatar;
      const label = glyph === AVATAR_ICON ? 'Иконка Монетрит' : glyph ? 'Аватар ' + glyph : 'Инициал имени';
      const body = glyph === AVATAR_ICON ? '<img class="avatar-img" src="favicon.svg" alt="">' : (glyph || 'Аа');
      return '<button class="avatar-option' + (active ? ' active' : '') + (glyph ? '' : ' avatar-reset') + '" type="button" ' +
        'data-avatar="' + esc(glyph) + '" aria-label="' + esc(label) + '" aria-pressed="' + (active ? 'true' : 'false') + '" ' +
        'title="' + esc(label) + '">' + body + '</button>';
    }).join('');
  }

  function setProfileAvatar(avatar) {
    state.profile.avatar = AVATARS.indexOf(avatar) !== -1 ? avatar : '';
    persistProfile();
    renderProfile();
  }

  function renderSwatches() {
    if (!els.colorSwatches) return;
    els.colorSwatches.innerHTML = PALETTE.map((color) => {
      const active = color.toLowerCase() === state.profile.color;
      return '<button class="swatch' + (active ? ' active' : '') + '" type="button" data-color="' + color + '" ' +
        'aria-label="Цвет ' + color + '" aria-pressed="' + (active ? 'true' : 'false') + '" ' +
        'title="Цвет ' + color + '" style="background:' + color + '"></button>';
    }).join('');
  }

  function renderProfile() {
    const name = displayName();
    setAvatar(els.profileAvatar, name, state.profile.color, state.profile.avatar);
    setAvatar(els.chipAvatar, name, state.profile.color, state.profile.avatar);
    els.profileNameDisplay.textContent = name;
    if (document.activeElement !== els.profileName) {
      els.profileName.value = state.profile.name;
    }
    els.shareSums.checked = state.profile.showSums !== false;
    renderSwatches();
    renderAvatars();
  }

  /* ---------- render: topics ---------- */
  function renderTopics() {
    if (!els.topicsGrid) return;
    const incomeBase = periodTransactions().reduce((sum, tx) => sum + (tx.type === 'income' ? tx.amount : 0), 0);
    els.topicsGrid.innerHTML = TOPIC_RULES.map((rule) => {
      const open = state.topicCalc === rule.id;
      const splits = rule.splits.map((part) => {
        const amountHtml = open && incomeBase > 0
          ? '<strong class="split-sum">' + fmtMoney(incomeBase * part.pct / 100) + '</strong>'
          : '<span class="split-pct">' + part.pct + '%</span>';
        return '<div class="split-row">' +
          '<div class="split-head"><span>' + esc(part.label) + '</span>' + amountHtml + '</div>' +
          '<div class="split-track"><div class="split-fill" style="width:' + part.pct + '%"></div></div>' +
          '<small class="split-note">' + esc(part.note) + '</small>' +
          '</div>';
      }).join('');
      return '<article class="card topic-card">' +
        '<span class="topic-icon">' + icon(rule.icon) + '</span>' +
        '<h2>' + esc(rule.title) + '</h2>' +
        '<p class="topic-who">' + esc(rule.who) + '<span>' + esc(rule.source) + '</span></p>' +
        '<p class="topic-desc">' + esc(rule.desc) + '</p>' +
        '<div class="split-list">' + splits + '</div>' +
        '<button class="btn btn-ghost btn-sm topic-calc" type="button" data-action="topic-calc" data-topic="' + rule.id + '" aria-expanded="' + (open ? 'true' : 'false') + '">' +
        icon('wallet') + (open ? 'Скрыть расчёт' : 'Посчитать от дохода периода') + '</button>' +
        (open
          ? '<p class="topic-basis">' + (incomeBase > 0
            ? 'Доход за период: ' + fmtMoney(incomeBase) + '. Суммы справа — сколько приходится на каждую долю.'
            : 'За выбранный период дохода нет. Добавьте доход — и здесь появятся суммы.') + '</p>'
          : '') +
        '</article>';
    }).join('');
  }

  /* ---------- render: alerts ---------- */
  function renderAlerts() {
    if (!els.alertsBills) return;
    const upcoming = activeBills().slice(0, 6);
    els.alertsBills.innerHTML = upcoming.length
      ? upcoming.map((bill) => {
        const status = billStatus(bill);
        return '<button class="bill-mini ' + status + '" type="button" data-action="bill-open" data-id="' + bill.id + '">' +
          '<span class="status-dot ' + status + '"></span>' +
          '<span class="bill-mini-main"><strong>' + esc(bill.title) + '</strong><small>' +
          esc(billStatusLabel(status) + ' · ' + dueLabel(bill)) + '</small></span>' +
          '<span class="bill-mini-amount">' + fmtMoney(bill.amount) + '</span></button>';
      }).join('')
      : '<div class="empty small">Активных платежей нет.' +
        '<button class="btn btn-ghost btn-sm" type="button" data-action="add-bill">Добавить платёж</button></div>';

    els.alertsLog.innerHTML = state.notifications.length
      ? state.notifications.map((entry) => {
        return '<div class="alert-entry">' +
          '<span class="alert-dot ' + entry.kind + '"></span>' +
          '<div class="alert-entry-main"><strong>' + esc(entry.title) + '</strong>' +
          (entry.body ? '<small>' + esc(entry.body) + '</small>' : '') + '</div>' +
          '<span class="alert-time">' + esc(fmtStamp(entry.at)) + '</span></div>';
      }).join('')
      : '<div class="empty small">Журнал пуст. Здесь появятся отправленные напоминания.</div>';
    els.alertsClear.disabled = !state.notifications.length;

    const dueCount = remindableBills().length;
    els.alertsCaption.textContent = dueCount
      ? dueCount + ' ' + plural(dueCount, 'платёж требует', 'платежа требуют', 'платежей требуют') + ' внимания'
      : 'Напоминания о платежах и журнал событий';
  }

  function logAlert(title, body, kind) {
    state.notifications.unshift({
      id: uid(),
      at: Date.now(),
      title: cleanText(title, 120),
      body: cleanText(body, 240),
      kind: kind === 'reminder' ? 'reminder' : 'info'
    });
    state.notifications = state.notifications.slice(0, 50);
    saveJSON(LOG_KEY, state.notifications);
    renderAlerts();
    renderBadges();
  }

  /* ---------- render: converter ---------- */
  function rateOptions() {
    return Object.keys(CURRENCIES).map((code) =>
      '<option value="' + code + '">' + esc(CURRENCIES[code].label) + ' · ' + esc(CURRENCIES[code].short) + '</option>'
    ).join('');
  }

  function ratesShort() {
    if (state.rates.source === 'nbrb' && state.rates.fetchedAt) return 'НБРБ, ' + fmtStamp(state.rates.fetchedAt);
    return 'резервный курс';
  }

  function renderRatesStatus() {
    let text;
    if (rateIssue === 'offline') {
      text = 'Локальная копия не обновляет курс — откройте опубликованный сайт';
    } else if (state.rates.source === 'nbrb' && state.rates.fetchedAt) {
      text = 'НБРБ · ' + fmtStamp(state.rates.fetchedAt) +
        (state.rates.date ? ' · курс на ' + shortDate(state.rates.date, true) : '') +
        (rateIssue === 'network' ? ' · обновление недоступно' : (LANG === 'en' ? ' · auto-refresh' : ' · автообновление'));
    } else {
      text = 'Нет связи с НБРБ — резервный курс от 3 декабря 2026';
    }
    if (els.ratesStatus) els.ratesStatus.textContent = text;
    if (els.ratesNote) {
      els.ratesNote.textContent = 'Суммы операций хранятся в рублях и пересчитываются в выбранную валюту по курсу НБРБ. ' + text + '.';
    }
  }

  function renderConvert() {
    if (!els.convAmount) return;
    if (!els.convFrom.options.length) {
      els.convFrom.innerHTML = rateOptions();
      els.convTo.innerHTML = rateOptions();
    }
    els.convFrom.value = state.conv.from;
    els.convTo.value = state.conv.to;
    if (document.activeElement !== els.convAmount) els.convAmount.value = state.conv.amount;

    const amount = parseAmount(state.conv.amount);
    const result = convertValue(amount, state.conv.from, state.conv.to);
    const unit = convertValue(1, state.conv.from, state.conv.to);
    const inverse = convertValue(1, state.conv.to, state.conv.from);
    els.convResult.textContent = fmtRawIn(result, state.conv.to);
    els.convRate.innerHTML = '<span class="conv-pair">1 ' + esc(state.conv.from) + ' = <strong>' +
      esc(fmtRate(unit, state.conv.to)) + '</strong> · 1 ' + esc(state.conv.to) + ' = <strong>' +
      esc(fmtRate(inverse, state.conv.from)) + '</strong></span>' +
      '<span class="conv-src">' + esc(ratesShort()) + '</span>';
    if (els.convAmountHint) {
      const cfg = CURRENCIES[state.conv.from] || CURRENCIES[BASE_CUR];
      els.convAmountHint.innerHTML = 'В валюте «Из»: <strong>' + esc(cfg.short + ' ' + state.conv.from) + '</strong>';
    }
    if (els.convAmounts) {
      Array.from(els.convAmounts.querySelectorAll('[data-conv-amount]')).forEach((button) => {
        button.classList.toggle('active', parseAmount(button.dataset.convAmount) === amount);
      });
    }
    const target = CURRENCIES[state.conv.to];
    els.convApply.textContent = 'Основная валюта — ' +
      (target ? target.short + ' (' + state.conv.to + ')' : state.conv.to);
    renderConvQuick();
  }

  function flashConv() {
    if (!els.convResult) return;
    els.convResult.classList.remove('flash');
    void els.convResult.offsetWidth;
    els.convResult.classList.add('flash');
  }

  function renderConvQuick() {
    if (!els.convQuick) return;
    const pairs = [['USD', 'BYN'], ['EUR', 'BYN'], ['RUB', 'BYN'], ['BYN', 'USD']];
    els.convQuick.innerHTML = pairs.map((pair) => {
      const from = pair[0];
      const to = pair[1];
      if (!CURRENCIES[from] || !CURRENCIES[to]) return '';
      const rate = convertValue(1, from, to);
      return '<button type="button" data-qfrom="' + from + '" data-qto="' + to + '" title="1 ' + from + ' в ' + to + '">' +
        '1 ' + esc(CURRENCIES[from].short) + ' → ' + esc(fmtRate(rate, to)) +
        ' <small>' + to + '</small></button>';
    }).join('');
  }

  function renderAmountMeta() {
    if (!els.txAmountCode) return;
    const cfg = CURRENCIES[state.currency] || CURRENCIES[BASE_CUR];
    els.txAmountCode.textContent = cfg.short + ' · ' + state.currency;
  }

  /* ---------- render: taxes / amortization ---------- */
  function taxRegimesForEntity() {
    return TAX_REGIMES.filter((item) => item.entities.indexOf(state.taxEntity) !== -1);
  }

  function activeTaxRegime() {
    const allowed = taxRegimesForEntity();
    return allowed.filter((item) => item.id === state.taxRegime)[0] || allowed[0] || TAX_REGIMES[0];
  }

  function amortInfo(asset) {
    const start = parseISO(asset.start);
    const now = new Date();
    let elapsed = start
      ? (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth())
      : 0;
    if (start && now.getDate() < start.getDate()) elapsed -= 1;
    elapsed = Math.max(0, Math.min(asset.months, elapsed));
    const method = AMORT_METHODS.some((item) => item.id === asset.method) ? asset.method : 'linear';
    const done = elapsed >= asset.months;
    let monthly = 0;
    let accumulated = 0;
    if (method === 'declining') {
      const rate = Math.min(1, 2 / asset.months);
      monthly = done ? 0 : asset.cost * Math.pow(1 - rate, elapsed) * rate;
      accumulated = done ? asset.cost : asset.cost * (1 - Math.pow(1 - rate, elapsed));
    } else if (method === 'syd') {
      const total = asset.months * (asset.months + 1) / 2;
      monthly = done ? 0 : asset.cost * (asset.months - elapsed) / total;
      accumulated = asset.cost * (elapsed * (2 * asset.months - elapsed + 1) / 2) / total;
    } else {
      monthly = asset.cost / asset.months;
      accumulated = monthly * elapsed;
    }
    accumulated = Math.min(asset.cost, Math.max(0, accumulated));
    return {
      elapsed: elapsed,
      method: method,
      monthly: monthly,
      accumulated: accumulated,
      remaining: Math.max(0, asset.cost - accumulated),
      pct: asset.months ? elapsed / asset.months * 100 : 0
    };
  }

  function amortMethodLabel(id) {
    const found = AMORT_METHODS.filter((item) => item.id === id)[0];
    return found ? found.name : AMORT_METHODS[0].name;
  }

  function syncAmortHint() {
    if (!els.amortMethodHint || !els.amortMethod) return;
    const found = AMORT_METHODS.filter((item) => item.id === els.amortMethod.value)[0];
    els.amortMethodHint.textContent = found ? found.note : '';
  }

  function setTaxEntity(id) {
    if (!TAX_ENTITIES.some((item) => item.id === id)) return;
    state.taxEntity = id;
    saveJSON(TAX_ENTITY_KEY, id);
    const allowed = taxRegimesForEntity();
    if (state.taxRegime === 'none' || !allowed.some((item) => item.id === state.taxRegime)) {
      state.taxRegime = TAX_ENTITY_DEFAULT[id] || (allowed[0] ? allowed[0].id : 'none');
      saveJSON(TAX_KEY, state.taxRegime);
    }
    renderTaxes();
  }

  function setTaxRegime(id) {
    if (!taxRegimesForEntity().some((item) => item.id === id)) return;
    state.taxRegime = id;
    saveJSON(TAX_KEY, id);
    renderTaxes();
  }

  function renderTaxes() {
    if (!els.taxRegime) return;
    if (els.taxEntity) {
      els.taxEntity.innerHTML = TAX_ENTITIES.map((item) => {
        const active = item.id === state.taxEntity;
        return '<button type="button" data-entity="' + item.id + '" class="' + (active ? 'active' : '') + '" ' +
          'aria-pressed="' + (active ? 'true' : 'false') + '">' + esc(item.label) + '</button>';
      }).join('');
    }
    els.taxRegime.innerHTML = taxRegimesForEntity().map((item) => {
      const active = item.id === state.taxRegime;
      return '<button type="button" data-regime="' + item.id + '" class="' + (active ? 'active' : '') + '" ' +
        'aria-pressed="' + (active ? 'true' : 'false') + '">' + esc(item.label) + '</button>';
    }).join('');

    const period = periodTransactions();
    const income = period.reduce((sum, tx) => sum + (tx.type === 'income' ? tx.amount : 0), 0);
    const expense = period.reduce((sum, tx) => sum + (tx.type === 'expense' ? tx.amount : 0), 0);
    const regime = activeTaxRegime();
    const baseKind = state.taxBaseMode === 'auto' ? regime.base : state.taxBaseMode;
    const base = baseKind === 'profit' ? Math.max(0, income - expense) : income;
    const manual = state.taxMode === 'manual';
    const manualAmount = Math.max(0, parseAmount(state.taxManual) || 0);
    const tax = manual ? round2(manualAmount) : round2(base * regime.pct / 100);
    let prefix = '';
    if (manual) prefix = 'Сумма налога введена вручную. ';
    else if (income <= 0 && expense <= 0) prefix = 'За выбранный период операций нет — добавьте поступления, чтобы увидеть расчёт. ';
    else if (income <= 0) prefix = 'За выбранный период дохода нет. ';
    else if (baseKind === 'profit' && income - expense < 0) prefix = 'Расходы превышают доходы — налог на прибыль не начисляется. ';
    else if (baseKind === 'profit' && expense <= 0) prefix = 'Расходов за период нет — база по прибыли равна доходу. ';

    if (els.taxMode) {
      Array.prototype.forEach.call(els.taxMode.querySelectorAll('[data-mode]'), (button) => {
        const active = button.dataset.mode === state.taxMode;
        button.classList.toggle('active', active);
        button.setAttribute('aria-checked', active ? 'true' : 'false');
      });
    }
    if (els.taxBaseMode) els.taxBaseMode.value = state.taxBaseMode;
    if (els.taxBaseWrap) els.taxBaseWrap.hidden = manual;
    if (els.taxManualWrap) els.taxManualWrap.hidden = !manual;
    if (els.taxManual && document.activeElement !== els.taxManual) els.taxManual.value = state.taxManual;

    els.taxIncomeLabel.textContent = 'Доход ' + fmtMoney(income) + (expense > 0 ? ' · расход ' + fmtMoney(expense) : '');
    els.taxAmount.textContent = fmtMoney(tax);
    els.taxNet.textContent = fmtMoney(round2(income - tax));
    els.taxRateLabel.textContent = manual ? 'вручную' : regime.pct + '%';
    if (els.taxBase) els.taxBase.textContent = manual ? 'своя сумма' : fmtMoney(base);
    els.taxNote.textContent = manual
      ? 'Сумма налога введена вручную и не зависит от выбранного режима. База и доход по-прежнему берутся из выбранного периода.'
      : prefix + regime.note;

    const totalMonthly = state.assets.reduce((sum, asset) => {
      const info = amortInfo(asset);
      return sum + (info.elapsed < asset.months ? info.monthly : 0);
    }, 0);
    if (els.amortTotal) {
      els.amortTotal.textContent = state.assets.length ? '≈ ' + fmtMoney(totalMonthly) + '/мес' : '';
    }
    if (!els.amortList) return;
    els.amortList.innerHTML = state.assets.length
      ? state.assets.map((asset) => {
        const info = amortInfo(asset);
        const left = Math.max(0, asset.months - info.elapsed);
        return '<div class="amort-item">' +
          '<div class="amort-head"><strong>' + esc(asset.title) + '</strong>' +
          '<button class="icon-btn" type="button" data-action="asset-del" data-id="' + asset.id + '" aria-label="Удалить ' + esc(asset.title) + '">' +
          icon('trash') + '</button></div>' +
          '<div class="amort-meta"><span>' + fmtMoney(asset.cost) + ' · ' + asset.months + ' мес · ' +
          esc(amortMethodLabel(info.method)) + ' · с ' + shortDate(asset.start) + '</span>' +
          '<span>' + fmtMoney(info.monthly) + '/мес</span></div>' +
          '<div class="split-track"><div class="split-fill" style="width:' + Math.round(info.pct) + '%"></div></div>' +
          '<small class="amort-remaining">Списано ' + fmtMoney(info.accumulated) +
          ' · остаток ' + fmtMoney(info.remaining) +
          (left > 0 ? ' · ещё ' + left + ' ' + plural(left, 'месяц', 'месяца', 'месяцев') : ' · срок истёк') + '</small>' +
          '</div>';
      }).join('')
      : '<div class="empty small">Добавьте покупку — калькулятор покажет месячную амортизацию и остаточную стоимость.</div>';
  }

  function submitAssetForm(event) {
    event.preventDefault();
    const title = cleanText(els.amortTitle.value, 40);
    const costDisplay = parseAmount(els.amortCost.value);
    const months = Math.round(Number(String(els.amortMonths.value).replace(',', '.')));
    const method = els.amortMethod && AMORT_METHODS.some((item) => item.id === els.amortMethod.value)
      ? els.amortMethod.value : 'linear';
    let error = '';
    if (!title) error = 'Укажите название покупки';
    else if (!(costDisplay > 0) || costDisplay > 1e12) error = 'Введите стоимость больше нуля';
    else if (!Number.isFinite(months) || months < 1 || months > 600) error = 'Срок — от 1 до 600 месяцев';
    if (error) {
      els.amortError.textContent = error;
      els.amortError.hidden = false;
      return;
    }
    els.amortError.hidden = true;
    state.assets.unshift({
      id: uid(),
      title: title,
      cost: toBase(costDisplay),
      months: months,
      method: method,
      start: parseISO(els.amortDate.value) ? els.amortDate.value : todayISO(),
      createdAt: Date.now()
    });
    saveJSON(ASSET_KEY, state.assets);
    els.amortForm.reset();
    els.amortMonths.value = '12';
    if (els.amortMethod) els.amortMethod.value = 'linear';
    syncAmortHint();
    els.amortDate.value = todayISO();
    renderTaxes();
    toast('Покупка добавлена в амортизацию');
  }

  function deleteAssetById(id) {
    const asset = state.assets.filter((item) => item.id === id)[0];
    if (!asset) return;
    if (!window.confirm('Удалить «' + asset.title + '» из амортизации?')) return;
    state.assets = state.assets.filter((item) => item.id !== id);
    saveJSON(ASSET_KEY, state.assets);
    renderTaxes();
    toast('Покупка удалена');
  }


  /* ---------- render: badges / footer ---------- */
  function renderBadges() {
    const active = activeBills();
    const attention = active.filter((bill) => {
      const status = billStatus(bill);
      return status === 'overdue' || status === 'today';
    });
    const overdue = active.filter((bill) => billStatus(bill) === 'overdue');

    els.billsBadge.hidden = attention.length === 0;
    els.billsBadge.textContent = String(attention.length);
    els.upcomingBadge.hidden = overdue.length === 0;
    els.upcomingBadge.textContent = String(overdue.length);
    els.upcomingBadge.title = 'Просрочено: ' + overdue.length;
    const billsTab = byId('tab-bills');
    if (billsTab) {
      billsTab.setAttribute('aria-label', attention.length ? 'Обязательные платежи, к оплате: ' + attention.length : 'Обязательные платежи');
    }

    const unread = state.notifications.filter((entry) => entry.at > state.alertsSeenAt).length;
    if (els.alertsBadge) {
      els.alertsBadge.hidden = unread === 0;
      els.alertsBadge.textContent = String(unread);
    }
  }

  function markAlertsSeen() {
    state.alertsSeenAt = Date.now();
    saveJSON(SEEN_KEY, state.alertsSeenAt);
    renderBadges();
  }

  function updateFooter() {
    if (!storageAvailable) {
      els.storageNote.textContent = 'Хранилище недоступно — данные не сохранятся';
      return;
    }
    const txCount = state.transactions.length;
    const billCount = state.bills.length;
    if (!txCount && !billCount) {
      els.storageNote.textContent = 'Данные хранятся в этом браузере';
      return;
    }
    els.storageNote.textContent = 'Локально · ' + txCount + ' ' +
      plural(txCount, 'операция', 'операции', 'операций') + ' · ' + billCount + ' ' +
      plural(billCount, 'платёж', 'платежа', 'платежей');
  }

  /* ---------- tabs ---------- */
  function setTab(tab, options) {
    const opts = options || {};
    if (TABS.indexOf(tab) === -1 && tab !== 'category') tab = 'overview';
    state.tab = tab;
    document.body.dataset.tab = tab;
    if (TABS.indexOf(tab) !== -1) chapterLast[chapterOfTab(tab)] = tab;
    const activeChapter = chapterOfTab(tab);
    chapterButtons.forEach((btn) => {
      const on = btn.dataset.chapter === activeChapter;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    tabButtons.forEach((btn) => {
      btn.hidden = chapterOfTab(btn.dataset.tab) !== activeChapter;
      const active = btn.dataset.tab === tab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.tabIndex = active ? 0 : -1;
    });
    if (els.subTabs) els.subTabs.hidden = visibleTabButtons().length < 2;
    Object.keys(views).forEach((name) => {
      views[name].hidden = name !== tab;
    });
    if (tab === 'overview') renderOverview();
    if (tab === 'income') renderIncome();
    if (tab === 'ops') renderOps();
    if (tab === 'tables') renderTables();
    if (tab === 'bills') renderBills();
    if (tab === 'profile') renderProfile();
    if (tab === 'topics') renderTopics();
    if (tab === 'alerts') {
      renderAlerts();
      markAlertsSeen();
    }
    if (tab === 'convert') renderConvert();
    if (tab === 'taxes') renderTaxes();
    if (tab === 'category') renderCategoryView();
    if (opts.focusTab) {
      const activeBtn = tabButtons.filter((btn) => btn.dataset.tab === tab)[0];
      if (activeBtn && !activeBtn.hidden) activeBtn.focus();
    }
  }

  /* ---------- dialogs ---------- */
  function showDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  function showFormError(element, message) {
    if (!element) return;
    element.textContent = message;
    element.hidden = false;
  }

  function hideFormError(element) {
    if (!element) return;
    element.hidden = true;
    element.textContent = '';
  }

  function formatAmountValue(amount) {
    return String(round2(Number(amount) || 0)).replace('.', ',');
  }

  function sanitizeDecimal(raw) {
    const text = String(raw == null ? '' : raw).replace(/[^\d.,]/g, '').replace(/\./g, ',');
    const comma = text.indexOf(',');
    let intPart = comma === -1 ? text : text.slice(0, comma);
    let decPart = comma === -1 ? '' : text.slice(comma + 1).replace(/,/g, '');
    intPart = intPart.replace(/^0+(?=\d)/, '').slice(0, 12);
    decPart = decPart.slice(0, 2);
    if (comma !== -1) return (intPart || '0') + ',' + decPart;
    return intPart;
  }

  function sanitizeWhole(raw, max) {
    return String(raw == null ? '' : raw).replace(/\D/g, '').slice(0, max || 3);
  }

  function bindDecimalField(input, onChange) {
    if (!input) return;
    input.addEventListener('input', () => {
      const clean = sanitizeDecimal(input.value);
      if (input.value !== clean) input.value = clean;
      if (onChange) onChange();
    });
  }

  function updateTxLive() {
    if (!els.txLive) return;
    const amount = parseAmount(els.txAmount.value);
    if (!(amount > 0)) {
      els.txLive.hidden = true;
      return;
    }
    const date = parseISO(els.txDate.value) ? els.txDate.value : todayISO();
    const category = cleanText(els.txCategory.value, 40) || 'Без категории';
    const baseValue = toBase(amount);
    const cls = state.formType === 'income' ? 'income' : 'expense';
    const sign = state.formType === 'income' ? '+' : '−';
    const parts = [
      '<strong class="' + cls + '">' + sign + esc(fmtMoney(baseValue)) + '</strong>',
      '<span>' + esc(category) + '</span>',
      '<span>' + esc(shortDate(date)) + '</span>'
    ];
    if (state.currency !== BASE_CUR) {
      parts.push('<span>≈ ' + esc(fmtMoneyInBase(baseValue, BASE_CUR)) + ' в базе</span>');
    }
    els.txLive.innerHTML = parts.join(' · ');
    els.txLive.hidden = false;
  }

  function updateBillLive() {
    if (!els.billLive) return;
    const amount = parseAmount(els.billAmount.value);
    if (!(amount > 0)) {
      els.billLive.hidden = true;
      return;
    }
    const date = parseISO(els.billDate.value) ? els.billDate.value : todayISO();
    const title = cleanText(els.billTitle.value, 40) || 'Платёж';
    const repeat = REPEAT_LABELS[els.billRepeat.value] || REPEAT_LABELS.monthly;
    const next = els.billRepeat.value === 'once' ? '' : ' · дальше ' + shortDate(nextRepeatDate(date, els.billRepeat.value));
    els.billLive.innerHTML = '<strong>' + esc(fmtMoney(toBase(amount))) + '</strong> · <span>' +
      esc(title) + '</span> · <span>' + repeat + next + '</span> · <span>' + esc(shortDate(date)) + '</span>';
    els.billLive.hidden = false;
    if (els.billRepeatHint) {
      els.billRepeatHint.textContent = els.billRepeat.value === 'once'
        ? 'Разовый платёж: после оплаты запись останется в истории'
        : 'После оплаты следующая дата: ' + shortDate(nextRepeatDate(date, els.billRepeat.value));
    }
  }

  function renderSuggest() {
    if (!els.txSuggest) return;
    const list = state.formType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    const query = cleanText(els.txCategory.value, 40).toLowerCase();
    const items = list.filter((cat) => !query || cat.toLowerCase().indexOf(query) !== -1).slice(0, 8);
    els.txSuggest.innerHTML = items.map((cat) =>
      '<button type="button" class="suggest-chip' + (cat.toLowerCase() === query ? ' is-match' : '') + '" ' +
      'data-suggest="' + esc(cat) + '">' + esc(cat) + '</button>'
    ).join('');
  }

  /* ---------- transactions form ---------- */
  function setFormType(type) {
    state.formType = type === 'income' ? 'income' : 'expense';
    Array.from(els.txDialog.querySelectorAll('.type-toggle button')).forEach((btn) => {
      const active = btn.dataset.type === state.formType;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    els.txCategory.setAttribute('list', state.formType === 'expense' ? 'expenseCategories' : 'incomeCategories');
    els.txCategory.placeholder = state.formType === 'expense' ? 'Например, Продукты' : 'Например, Зарплата';
    renderSuggest();
    updateTxLive();
  }

  function openTxForm(type, tx) {
    state.editingTxId = tx ? tx.id : null;
    const kind = tx ? tx.type : (type === 'expense' ? 'expense' : 'income');
    setFormType(kind);
    els.txDialogTitle.textContent = tx ? 'Изменить операцию' : 'Новая операция';
    els.txSubmit.textContent = tx ? 'Сохранить' : 'Добавить';
    els.txAmount.value = tx ? formatAmountValue(fromBase(tx.amount)) : '';
    els.txCategory.value = tx ? tx.category : '';
    const defaultDate = !state.allTime && parseISO(state.period.anchor) ? state.period.anchor : todayISO();
    els.txDate.value = tx ? tx.date : defaultDate;
    els.txNote.value = tx ? tx.note : '';
    hideFormError(els.txError);
    renderSuggest();
    updateTxLive();
    showDialog(els.txDialog);
    window.setTimeout(() => els.txAmount.focus(), 40);
  }

  function submitTxForm(event) {
    event.preventDefault();
    const displayAmount = parseAmount(els.txAmount.value);
    const amount = toBase(displayAmount);
    const date = els.txDate.value;
    if (!(displayAmount > 0) || !(amount > 0)) {
      showFormError(els.txError, 'Укажите сумму больше нуля.');
      els.txAmount.focus();
      return;
    }
    if (displayAmount > 1000000000000) {
      showFormError(els.txError, 'Слишком большая сумма.');
      return;
    }
    if (!parseISO(date)) {
      showFormError(els.txError, 'Выберите корректную дату.');
      els.txDate.focus();
      return;
    }
    const category = cleanText(els.txCategory.value, 40) || 'Другое';
    const note = cleanText(els.txNote.value, 120);

    if (state.editingTxId) {
      const tx = state.transactions.filter((item) => item.id === state.editingTxId)[0];
      if (!tx) {
        els.txDialog.close();
        return;
      }
      tx.type = state.formType;
      tx.amount = amount;
      tx.category = category;
      tx.date = date;
      tx.note = note;
      toast('Изменения сохранены', 'success');
    } else {
      state.transactions.push({
        id: uid(),
        type: state.formType,
        amount: amount,
        category: category,
        date: date,
        note: note,
        createdAt: Date.now(),
        billId: ''
      });
      toast((state.formType === 'income' ? 'Доход' : 'Расход') + ' · ' + category + ' · ' + fmtMoney(amount), state.formType);
    }
    persistAll();
    els.txDialog.close();
    renderAll();
  }

  function openTxById(id) {
    const tx = state.transactions.filter((item) => item.id === id)[0];
    if (!tx) return;
    if (state.tab !== 'ops' && state.tab !== 'category') setTab('ops');
    openTxForm(tx.type, tx);
  }

  function deleteTxById(id) {
    const tx = state.transactions.filter((item) => item.id === id)[0];
    if (!tx) return;
    const question = 'Удалить операцию «' + tx.category + '» на ' + fmtMoney(tx.amount) + '?';
    if (!window.confirm(question)) return;
    state.transactions = state.transactions.filter((item) => item.id !== id);
    persistAll();
    renderAll();
    toast('Операция удалена');
  }

  /* ---------- bills form ---------- */
  function openBillForm(bill) {
    state.editingBillId = bill ? bill.id : null;
    els.billDialogTitle.textContent = bill ? 'Изменить платёж' : 'Новый платёж';
    els.billSubmit.textContent = bill ? 'Сохранить' : 'Добавить';
    els.billTitle.value = bill ? bill.title : '';
    els.billAmount.value = bill ? formatAmountValue(fromBase(bill.amount)) : '';
    els.billDate.value = bill ? bill.dueDate : todayISO();
    els.billRepeat.value = bill ? bill.repeat : 'monthly';
    els.billNote.value = bill ? bill.note : '';
    hideFormError(els.billError);
    updateBillLive();
    showDialog(els.billDialog);
    window.setTimeout(() => els.billTitle.focus(), 40);
  }

  function submitBillForm(event) {
    event.preventDefault();
    const title = cleanText(els.billTitle.value, 40);
    const displayAmount = parseAmount(els.billAmount.value);
    const amount = toBase(displayAmount);
    const dueDate = els.billDate.value;
    if (!title) {
      showFormError(els.billError, 'Введите название платежа.');
      els.billTitle.focus();
      return;
    }
    if (!(displayAmount > 0) || !(amount > 0)) {
      showFormError(els.billError, 'Укажите сумму больше нуля.');
      els.billAmount.focus();
      return;
    }
    if (displayAmount > 1000000000000) {
      showFormError(els.billError, 'Слишком большая сумма.');
      return;
    }
    if (!parseISO(dueDate)) {
      showFormError(els.billError, 'Выберите дату платежа.');
      els.billDate.focus();
      return;
    }
    const repeat = REPEAT_LABELS[els.billRepeat.value] ? els.billRepeat.value : 'monthly';
    const note = cleanText(els.billNote.value, 120);

    if (state.editingBillId) {
      const bill = state.bills.filter((item) => item.id === state.editingBillId)[0];
      if (!bill) {
        els.billDialog.close();
        return;
      }
      bill.title = title;
      bill.amount = amount;
      bill.dueDate = dueDate;
      bill.repeat = repeat;
      bill.note = note;
      toast('Платёж изменён');
    } else {
      state.bills.push({
        id: uid(),
        title: title,
        amount: amount,
        dueDate: dueDate,
        repeat: repeat,
        note: note,
        createdAt: Date.now(),
        status: 'active',
        paidAt: null,
        paidDate: null,
        paidTxId: '',
        nextBillId: ''
      });
      toast('Платёж «' + title + '» · ' + fmtMoney(amount), 'reminder');
    }
    persistAll();
    els.billDialog.close();
    renderAll();
  }

  function openBillById(id) {
    const bill = state.bills.filter((item) => item.id === id)[0];
    if (!bill) return;
    if (state.tab !== 'bills') setTab('bills');
    openBillForm(bill);
  }

  function deleteBillById(id) {
    const bill = state.bills.filter((item) => item.id === id)[0];
    if (!bill) return;
    const suffix = bill.paidTxId ? ' Связанная операция останется в истории расходов.' : '';
    if (!window.confirm('Удалить платёж «' + bill.title + '»?' + suffix)) return;
    state.bills = state.bills.filter((item) => item.id !== id);
    persistAll();
    renderAll();
    toast('Платёж удалён');
  }

  /* ---------- auto cleanup with undo ---------- */
  function autoCleanOps() {
    const cutoffDate = parseISO(todayISO());
    cutoffDate.setDate(cutoffDate.getDate() - 90);
    const cutoff = isoOf(cutoffDate);
    const removed = state.transactions.filter((tx) => tx.date < cutoff);
    if (!removed.length) {
      toast('Операций старше 90 дней нет', 'info');
      return;
    }
    state.transactions = state.transactions.filter((tx) => tx.date >= cutoff);
    persistAll();
    renderAll();
    toast('Удалено ' + removed.length + ' ' + plural(removed.length, 'операция', 'операции', 'операций') + ' старше 90 дней', 'expense', {
      actionLabel: 'Отмена',
      duration: 10000,
      onAction: () => {
        state.transactions = state.transactions.concat(removed);
        persistAll();
        renderAll();
        toast('Операции восстановлены', 'success');
      }
    });
  }

  function autoCleanBills() {
    const today = todayISO();
    const removed = state.bills.filter((bill) => bill.repeat === 'once' && bill.dueDate < today);
    if (!removed.length) {
      toast('Прошедших разовых платежей нет', 'info');
      return;
    }
    const ids = removed.map((bill) => bill.id);
    state.bills = state.bills.filter((bill) => ids.indexOf(bill.id) === -1);
    persistAll();
    renderAll();
    toast('Убрано ' + removed.length + ' ' + plural(removed.length, 'прошедший платёж', 'прошедших платежа', 'прошедших платежей'), 'expense', {
      actionLabel: 'Отмена',
      duration: 10000,
      onAction: () => {
        state.bills = state.bills.concat(removed);
        persistAll();
        renderAll();
        toast('Платежи восстановлены', 'success');
      }
    });
  }

  /* ---------- pay / unpay ---------- */
  function payBillById(id) {
    const bill = state.bills.filter((item) => item.id === id && item.status === 'active')[0];
    if (!bill) return;
    const today = todayISO();
    const tx = {
      id: uid(),
      type: 'expense',
      amount: bill.amount,
      category: bill.title,
      date: today,
      note: bill.note || 'Обязательный платёж',
      createdAt: Date.now(),
      billId: bill.id
    };
    state.transactions.push(tx);

    bill.status = 'paid';
    bill.paidAt = Date.now();
    bill.paidDate = today;
    bill.paidTxId = tx.id;
    bill.nextBillId = '';

    let nextDate = '';
    if (bill.repeat !== 'once') {
      let candidate = nextRepeatDate(bill.dueDate, bill.repeat);
      let guard = 0;
      while (candidate < today && guard < 500) {
        candidate = nextRepeatDate(candidate, bill.repeat);
        guard += 1;
      }
      const duplicate = state.bills.some((item) =>
        item.status === 'active' && item.id !== bill.id && item.title === bill.title && item.dueDate === candidate
      );
      if (!duplicate) {
        const next = {
          id: uid(),
          title: bill.title,
          amount: bill.amount,
          dueDate: candidate,
          repeat: bill.repeat,
          note: bill.note,
          createdAt: Date.now(),
          status: 'active',
          paidAt: null,
          paidDate: null,
          paidTxId: '',
          nextBillId: ''
        };
        state.bills.push(next);
        bill.nextBillId = next.id;
        nextDate = candidate;
      }
    }

    persistAll();
    renderAll();
    toast('Платёж оплачен: −' + fmtMoney(bill.amount) + (nextDate ? ' · следующий ' + shortDate(nextDate) : ''), 'expense');
  }

  function unpayBillById(id) {
    const bill = state.bills.filter((item) => item.id === id && item.status === 'paid')[0];
    if (!bill) return;
    if (!window.confirm('Вернуть платёж в активные и удалить связанную операцию из расходов?')) return;
    if (bill.paidTxId) {
      state.transactions = state.transactions.filter((tx) => tx.id !== bill.paidTxId);
    }
    if (bill.nextBillId) {
      state.bills = state.bills.filter((item) => !(item.id === bill.nextBillId && item.status === 'active'));
    }
    bill.status = 'active';
    bill.paidAt = null;
    bill.paidDate = null;
    bill.paidTxId = '';
    bill.nextBillId = '';
    persistAll();
    renderAll();
    toast('Платёж снова активен');
  }

  function resetFilters() {
    state.filters = { type: 'all', category: 'all', search: '' };
    els.filterType.value = 'all';
    els.filterCategory.value = 'all';
    els.filterSearch.value = '';
    renderOps();
  }

  /* ---------- global search ---------- */
  function highlight(text, query) {
    const source = String(text == null ? '' : text);
    const needle = String(query || '');
    if (!needle) return esc(source);
    const index = source.toLowerCase().indexOf(needle.toLowerCase());
    if (index === -1) return esc(source);
    return esc(source.slice(0, index)) +
      '<mark>' + esc(source.slice(index, index + needle.length)) + '</mark>' +
      esc(source.slice(index + needle.length));
  }

  function closeSearchPanel() {
    if (!els.searchResults) return;
    els.searchResults.hidden = true;
    els.globalSearch.setAttribute('aria-expanded', 'false');
  }

  function renderSearch() {
    const query = (els.globalSearch.value || '').trim();
    if (!query) {
      closeSearchPanel();
      return;
    }

    const txItems = state.transactions.filter((tx) => {
      return matchesQuery(tx.category, query) ||
        matchesQuery(tx.note, query) ||
        matchesQuery(tx.amount, query) ||
        matchesQuery(fmtMoney(tx.amount), query) ||
        matchesQuery(tx.date, query) ||
        matchesQuery(shortDate(tx.date), query);
    }).sort(txSort).slice(0, 6);

    const billItems = state.bills.filter((bill) => {
      return matchesQuery(bill.title, query) ||
        matchesQuery(bill.note, query) ||
        matchesQuery(bill.amount, query) ||
        matchesQuery(fmtMoney(bill.amount), query) ||
        matchesQuery(bill.dueDate, query) ||
        matchesQuery(shortDate(bill.dueDate), query) ||
        matchesQuery(billStatusLabel(billStatus(bill)), query);
    }).sort((a, b) => {
      if (a.status !== b.status) return a.status === 'active' ? -1 : 1;
      return a.dueDate.localeCompare(b.dueDate);
    }).slice(0, 4);

    const categoryPool = Array.from(new Set(
      EXPENSE_CATEGORIES.concat(INCOME_CATEGORIES).concat(state.transactions.map((tx) => tx.category))
    )).filter((cat) => matchesQuery(cat, query)).slice(0, 3);

    let html = '';
    if (txItems.length) {
      html += '<span class="search-group-label">Операции</span>';
      html += txItems.map((tx) => {
        return '<button class="search-item" type="button" data-action="search-tx" data-id="' + tx.id + '">' +
          '<span class="avatar avatar-sm tint-' + tx.type + '">' + esc(initial(tx.category)) + '</span>' +
          '<span class="search-item-main"><strong>' + highlight(tx.category, query) + '</strong><small>' +
          esc((tx.note ? tx.note + ' · ' : '') + shortDate(tx.date)) + '</small></span>' +
          '<span class="search-item-amount ' + tx.type + '">' + signedMoney(tx.amount, tx.type) + '</span>' +
          '</button>';
      }).join('');
    }
    if (billItems.length) {
      html += '<span class="search-group-label">Платежи</span>';
      html += billItems.map((bill) => {
        return '<button class="search-item" type="button" data-action="search-bill" data-id="' + bill.id + '">' +
          '<span class="search-cal">' + icon('calendar') + '</span>' +
          '<span class="search-item-main"><strong>' + highlight(bill.title, query) + '</strong><small>' +
          esc(billStatusLabel(billStatus(bill)) + ' · ' + dueLabel(bill)) + '</small></span>' +
          '<span class="search-item-amount">' + fmtMoney(bill.amount) + '</span>' +
          '</button>';
      }).join('');
    }
    if (categoryPool.length) {
      html += '<span class="search-group-label">Категории</span>';
      html += categoryPool.map((cat) => {
        return '<button class="search-item" type="button" data-action="search-cat" data-cat="' + esc(cat) + '">' +
          '<span class="avatar avatar-sm tint-expense">' + esc(initial(cat)) + '</span>' +
          '<span class="search-item-main"><strong>' + highlight(cat, query) + '</strong><small>Показать операции</small></span>' +
          '</button>';
      }).join('');
    }

    if (!html) {
      html = '<div class="search-empty">Ничего не найдено</div>';
    } else {
      html += '<button class="search-all" type="button" data-action="search-all">Показать все в операциях</button>';
    }

    els.searchResults.innerHTML = html;
    els.searchResults.hidden = false;
    els.globalSearch.setAttribute('aria-expanded', 'true');
  }

  function goSearchTransaction(id) {
    els.globalSearch.value = '';
    closeSearchPanel();
    openTxById(id);
  }

  function goSearchBill(id) {
    els.globalSearch.value = '';
    closeSearchPanel();
    openBillById(id);
  }

  function goSearchCategory(category) {
    els.globalSearch.value = '';
    closeSearchPanel();
    state.filters = { type: 'all', category: category, search: '' };
    setTab('ops');
    renderOps();
  }

  function goSearchAll() {
    const query = (els.globalSearch.value || '').trim();
    if (!query) return;
    els.globalSearch.value = '';
    closeSearchPanel();
    state.filters = { type: 'all', category: 'all', search: query };
    setTab('ops');
    renderOps();
  }

  /* ---------- profile edits ---------- */
  function updateProfileName(raw) {
    state.profile.name = String(raw == null ? '' : raw).slice(0, 30);
    persistProfile();
    const name = displayName();
    els.profileNameDisplay.textContent = name;
    setAvatar(els.profileAvatar, name, state.profile.color);
    setAvatar(els.chipAvatar, name, state.profile.color);
  }

  function setProfileColor(color) {
    state.profile.color = sanitizeColor(color);
    persistProfile();
    renderProfile();
  }

  function setShareSums(checked) {
    state.profile.showSums = Boolean(checked);
    persistProfile();
  }

  function setCurrency(code) {
    if (!CURRENCIES[code]) return;
    const previous = state.currency;
    state.currency = code;
    if (state.conv.from === previous) state.conv.from = code;
    if (state.conv.to === previous) state.conv.to = code;
    persistAll();
    renderAll();
    toast('Валюта: ' + CURRENCIES[code].label);
  }

  /* ---------- share link ---------- */
  function topExpenseCategory(transactions) {
    const totals = new Map();
    transactions.forEach((tx) => {
      if (tx.type !== 'expense') return;
      totals.set(tx.category, (totals.get(tx.category) || 0) + tx.amount);
    });
    const rows = Array.from(totals.entries()).sort((a, b) => b[1] - a[1]);
    return rows.length ? rows[0][0] : '';
  }

  function buildSharePayload() {
    const periodTx = periodTransactions();
    let income = 0;
    let expense = 0;
    periodTx.forEach((tx) => {
      if (tx.type === 'income') income += tx.amount;
      else expense += tx.amount;
    });
    return {
      v: 1,
      n: displayName(),
      c: state.profile.color,
      a: state.profile.avatar,
      m: selectedMonthKey(),
      pl: state.allTime ? 'Всё время' : periodLabel(),
      inc: round2(income),
      exp: round2(expense),
      top: topExpenseCategory(periodTx),
      cur: state.currency,
      s: state.profile.showSums ? 1 : 0
    };
  }

  function encodePayload(payload) {
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    let binary = '';
    bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodePayload(value) {
    let base = String(value || '').replace(/-/g, '+').replace(/_/g, '/');
    while (base.length % 4) base += '=';
    const binary = atob(base);
    const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function buildShareUrl() {
    const base = location.href.split('#')[0].split('?')[0];
    return base + '#p=' + encodePayload(buildSharePayload());
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) { /* fallback below */ }
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    area.remove();
    return ok;
  }

  async function copyShareLink() {
    const ok = await copyText(buildShareUrl());
    toast(ok ? 'Ссылка на профиль скопирована' : 'Не удалось скопировать ссылку', ok ? '' : 'error');
  }

  async function shareProfileCard() {
    const url = buildShareUrl();
    const text = 'Моя финансовая карточка за ' +
      (state.allTime ? 'всё время' : periodLabel().toLowerCase()) + ' в Монетрите';
    if (navigator.share && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'Монетрит — ' + displayName(), text: text, url: url });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    const ok = await copyText(url);
    toast(ok ? 'Ссылка на профиль скопирована' : 'Не удалось скопировать ссылку', ok ? '' : 'error');
  }

  /* ---------- public card ---------- */
  function closePublic() {
    els.publicView.hidden = true;
    document.body.classList.remove('public-mode');
    document.title = 'Монетрит';
  }

  function renderPublic(payload, invalid) {
    document.body.classList.add('public-mode');
    els.publicView.hidden = false;
    window.scrollTo(0, 0);

    if (invalid) {
      document.title = 'Карточка недоступна — Монетрит';
      setAvatar(els.pubAvatar, 'М', '#34d3b2');
      els.pubName.textContent = 'Карточка недоступна';
      els.pubPeriod.textContent = 'Ссылка повреждена или устарела';
      els.pubTagline.textContent = 'Финансовый профиль';
      els.pubStats.hidden = true;
      els.pubTop.textContent = 'Попросите владельца профиля прислать новую ссылку.';
      els.pubTop.hidden = false;
      return;
    }

    const name = cleanText(payload.n, 30) || 'Мой профиль';
    const color = sanitizeColor(payload.c);
    const month = /^\d{4}-\d{2}$/.test(payload.m || '') ? payload.m : currentMonthKey();
    const code = CURRENCIES[payload.cur] ? payload.cur : 'RUB';
    const showSums = payload.s !== 0;
    const income = Number(payload.inc) > 0 ? Number(payload.inc) : 0;
    const expense = Number(payload.exp) > 0 ? Number(payload.exp) : 0;
    const result = income - expense;
    const top = cleanText(payload.top, 40);

    document.title = name + ' — Монетрит';
    setAvatar(els.pubAvatar, name, color, payload.a);
    els.pubName.textContent = name;
    els.pubPeriod.textContent = (typeof payload.pl === 'string' && payload.pl
      ? cleanText(payload.pl, 80) : monthTitle(month)) + ' · личная карточка';
    els.pubTagline.textContent = showSums ? 'Финансовый профиль' : 'Приватный профиль';
    els.pubStats.hidden = !showSums;
    els.pubIncome.textContent = fmtMoneyInBase(income, code);
    els.pubExpense.textContent = fmtMoneyInBase(expense, code);
    els.pubResult.textContent = fmtMoneyInBase(result, code);
    els.pubResult.style.color = result < 0 ? '#ff7d76' : result > 0 ? '#38d9a9' : '';
    els.pubTop.textContent = showSums
      ? (top ? 'Больше всего расходов: ' + top : '')
      : 'Суммы скрыты автором';
    els.pubTop.hidden = !els.pubTop.textContent;
  }

  function handleRoute() {
    const hash = location.hash || '';
    if (hash.indexOf('#p=') === 0) {
      try {
        const payload = decodePayload(hash.slice(3));
        if (!payload || typeof payload !== 'object' || payload.v !== 1) throw new Error('bad payload');
        renderPublic(payload, false);
      } catch (err) {
        renderPublic(null, true);
      }
      return;
    }
    closePublic();
  }

  function exitPublic() {
    if (location.hash) {
      try { history.replaceState(null, '', location.pathname + location.search); } catch (err) { /* ignore */ }
    }
    closePublic();
    setTab('overview');
  }

  /* ---------- notifications ---------- */
  function reminderStage(bill) {
    const diff = dayDiff(todayISO(), bill.dueDate);
    if (diff < 0) return 'overdue';
    if (diff === 0) return 'today';
    if (diff === 1) return 'day';
    if (diff <= 7) return 'week';
    return '';
  }

  function reminderKey(bill) {
    return bill.id + '|' + bill.dueDate + '|' + reminderStage(bill);
  }

  function remindableBills() {
    return activeBills().filter((bill) => reminderStage(bill) !== '');
  }

  function updateNotifyUI() {
    const supported = 'Notification' in window;
    const permission = supported ? Notification.permission : 'unsupported';
    let text = '';
    let label = 'Включить';
    let mode = 'enable';
    let status = 'Не включены';
    const next = activeBills()[0];

    if (!supported) {
      text = 'Браузер не поддерживает уведомления. Добавьте платежи в календарь.';
      label = 'В календарь';
      mode = 'calendar';
      status = 'Не поддерживаются';
    } else if (permission === 'granted') {
      text = 'Напоминания включены: за неделю и за день до платежа, пока приложение открыто.';
      if (next) text += ' Ближайший: ' + next.title + ' — ' + dueLabel(next) + '.';
      label = 'Проверить';
      mode = 'check';
      status = 'Включены · при открытом приложении';
    } else if (permission === 'denied') {
      text = 'Уведомления запрещены в настройках браузера. Можно добавить платежи в календарь.';
      label = 'В календарь';
      mode = 'calendar';
      status = 'Запрещены в браузере';
    } else {
      text = 'Включите уведомления — напомним за неделю и за день до платежа.';
    }

    els.notifyText.textContent = text;
    [els.notifyAction, els.notifyActionProfile, els.alertsAction].forEach((button) => {
      if (!button) return;
      button.textContent = label;
      button.dataset.mode = mode;
    });
    if (els.notifyStatusSmall) els.notifyStatusSmall.textContent = status;
    if (els.alertsStatus) els.alertsStatus.textContent = status;
    if (els.alertsText) els.alertsText.textContent = text;
  }

  async function requestNotifications() {
    if (!('Notification' in window)) {
      downloadICS();
      return;
    }
    try {
      const permission = await Notification.requestPermission();
      updateNotifyUI();
      if (permission === 'granted') {
        toast('Напоминания включены');
        logAlert('Напоминания включены', 'Проверка платежей работает, пока приложение открыто.', 'info');
        checkReminders(true);
      } else {
        toast('Уведомления не разрешены. Добавьте платежи в календарь.', 'error');
      }
    } catch (err) {
      toast('Не удалось включить уведомления', 'error');
    }
  }

  function handleNotifyClick(button) {
    const mode = button ? button.dataset.mode : 'enable';
    if (mode === 'calendar') {
      downloadICS();
      return;
    }
    if (mode === 'check') {
      checkReminders(true);
      return;
    }
    requestNotifications();
  }

  function checkReminders(manual) {
    const due = remindableBills();
    if (manual && !due.length) {
      toast('Платежей на ближайшую неделю нет');
      return;
    }
    if (!due.length) return;
    if (!('Notification' in window) || Notification.permission !== 'granted') {
      if (manual) toast('Сначала включите уведомления', 'error');
      return;
    }

    let notified = {};
    try {
      const raw = localStorage.getItem(NOTIFIED_KEY) || '';
      const parsed = raw ? JSON.parse(raw) : {};
      notified = parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (err) { notified = {}; }

    const targets = manual ? due : due.filter((bill) => !notified[reminderKey(bill)]);
    if (!targets.length) return;

    const week = targets.filter((bill) => reminderStage(bill) === 'week');
    const soon = targets.filter((bill) => reminderStage(bill) === 'day');
    const now = targets.filter((bill) => {
      const stage = reminderStage(bill);
      return stage === 'today' || stage === 'overdue';
    });
    const parts = [];
    if (now.length) parts.push('сегодня и просрочено: ' + now.length);
    if (soon.length) parts.push('завтра: ' + soon.length);
    if (week.length) parts.push('на неделе: ' + week.length);
    const title = 'Монетрит: ' + parts.join(', ');
    const lines = targets.slice(0, 3).map((bill) => bill.title + ' — ' + fmtMoney(bill.amount) + ', ' + dueLabel(bill));
    let body = lines.join('; ');
    if (targets.length > 3) body += ' и ещё ' + (targets.length - 3);
    if (body.length > 180) body = body.slice(0, 177) + '…';

    try {
      const note = new Notification(title, {
        body: body,
        tag: 'monetrit-due-' + todayISO(),
        icon: 'favicon.svg'
      });
      note.onclick = () => {
        try { window.focus(); } catch (err) { /* ignore */ }
        setTab('bills');
        note.close();
      };
      targets.forEach((bill) => { notified[reminderKey(bill)] = Date.now(); });
      const entries = Object.keys(notified);
      if (entries.length > 300) entries.slice(0, entries.length - 300).forEach((key) => { delete notified[key]; });
      try { localStorage.setItem(NOTIFIED_KEY, JSON.stringify(notified)); } catch (err) { /* ignore */ }
      logAlert(title, body, 'reminder');
    } catch (err) {
      if (manual) toast('Не удалось показать уведомление', 'error');
    }
  }

  function startReminderTimer() {
    window.setTimeout(() => checkReminders(false), 3000);
    window.setInterval(() => {
      if (document.visibilityState === 'visible') checkReminders(false);
    }, 30 * 60 * 1000);
  }

  /* ---------- calendar ---------- */
  function icsEscape(value) {
    return String(value == null ? '' : value)
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\r?\n/g, '\\n');
  }

  function nextOccurrence(bill) {
    const today = todayISO();
    let start = bill.dueDate;
    if (start < today) {
      if (bill.repeat !== 'once') {
        let guard = 0;
        while (start < today && guard < 500) {
          start = nextRepeatDate(start, bill.repeat);
          guard += 1;
        }
      } else {
        start = today;
      }
    }
    return start;
  }

  function downloadICS() {
    const bills = activeBills();
    if (!bills.length) {
      toast('Нет активных платежей. Сначала добавьте платёж.', 'error');
      return;
    }
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Monetrit//RU',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:Монетрит — платежи'
    ];

    bills.forEach((bill) => {
      const start = nextOccurrence(bill);
      if (!parseISO(start)) return;
      lines.push('BEGIN:VEVENT');
      lines.push('UID:' + bill.id + '@monetrit');
      lines.push('DTSTAMP:' + stamp);
      lines.push('DTSTART:' + start.replace(/-/g, '') + 'T090000');
      lines.push('DURATION:PT15M');
      lines.push('SUMMARY:' + icsEscape('Платёж: ' + bill.title));
      lines.push('DESCRIPTION:' + icsEscape('Сумма: ' + fmtMoney(bill.amount) + (bill.note ? '\n' + bill.note : '')));
      if (bill.repeat === 'weekly') lines.push('RRULE:FREQ=WEEKLY;COUNT=52');
      else if (bill.repeat === 'monthly') lines.push('RRULE:FREQ=MONTHLY;COUNT=24');
      else if (bill.repeat === 'quarterly') lines.push('RRULE:FREQ=MONTHLY;INTERVAL=3;COUNT=12');
      else if (bill.repeat === 'yearly') lines.push('RRULE:FREQ=YEARLY;COUNT=5');
      lines.push('BEGIN:VALARM');
      lines.push('TRIGGER:-P1W');
      lines.push('ACTION:DISPLAY');
      lines.push('DESCRIPTION:' + icsEscape('Через неделю платёж: ' + bill.title));
      lines.push('END:VALARM');
      lines.push('BEGIN:VALARM');
      lines.push('TRIGGER:-P1D');
      lines.push('ACTION:DISPLAY');
      lines.push('DESCRIPTION:' + icsEscape('Завтра платёж: ' + bill.title));
      lines.push('END:VALARM');
      lines.push('END:VEVENT');
    });

    lines.push('END:VCALENDAR');
    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    downloadBlob(blob, 'monetrit-payments-' + todayISO() + '.ics');
    toast('Календарь скачан: напоминания за неделю и за день');
  }

  /* ---------- files ---------- */
  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function exportBackup() {
    const data = {
      app: 'monetrit',
      version: 1,
      exportedAt: new Date().toISOString(),
      currency: state.currency,
      profile: state.profile,
      transactions: state.transactions,
      bills: state.bills,
      taxRegime: state.taxRegime,
      taxOptions: { mode: state.taxMode, baseMode: state.taxBaseMode, manual: state.taxManual },
      sheet: state.sheet,
      assets: state.assets
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    downloadBlob(blob, 'monetrit-backup-' + todayISO() + '.json');
    toast('Резервная копия скачана');
  }

  async function importBackupFile(file) {
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const nested = parsed && typeof parsed === 'object' && parsed.data ? parsed.data : {};
      const importedTx = asArray(parsed.transactions || nested.transactions).map(normalizeTx).filter(Boolean);
      const importedBills = asArray(parsed.bills || nested.bills).map(normalizeBill).filter(Boolean);
      const importedAssets = asArray(parsed.assets || nested.assets).map(normalizeAsset).filter(Boolean);
      if (!importedTx.length && !importedBills.length && !importedAssets.length) throw new Error('empty backup');

      const txIds = new Set(state.transactions.map((tx) => tx.id));
      const billIds = new Set(state.bills.map((bill) => bill.id));
      const assetIds = new Set(state.assets.map((asset) => asset.id));
      let addedTx = 0;
      let addedBills = 0;
      let addedAssets = 0;
      importedTx.forEach((tx) => {
        if (txIds.has(tx.id)) return;
        state.transactions.push(tx);
        txIds.add(tx.id);
        addedTx += 1;
      });
      importedBills.forEach((bill) => {
        if (billIds.has(bill.id)) return;
        state.bills.push(bill);
        billIds.add(bill.id);
        addedBills += 1;
      });
      importedAssets.forEach((asset) => {
        if (assetIds.has(asset.id)) return;
        state.assets.push(asset);
        assetIds.add(asset.id);
        addedAssets += 1;
      });

      if (parsed.currency && CURRENCIES[parsed.currency]) {
        state.currency = parsed.currency;
      }
      if (typeof parsed.taxRegime === 'string' && TAX_REGIMES.some((item) => item.id === parsed.taxRegime)) {
        state.taxRegime = parsed.taxRegime;
      }
      const taxOptions = parsed.taxOptions || nested.taxOptions;
      if (taxOptions && typeof taxOptions === 'object') {
        state.taxMode = taxOptions.mode === 'manual' ? 'manual' : 'auto';
        state.taxBaseMode = ['auto', 'income', 'profit'].indexOf(taxOptions.baseMode) !== -1 ? taxOptions.baseMode : 'auto';
        state.taxManual = cleanText(typeof taxOptions.manual === 'number' ? String(taxOptions.manual) : taxOptions.manual, 30);
      }
      const sheet = parsed.sheet || nested.sheet;
      if (sheet && typeof sheet === 'object') state.sheet = normalizeSheet(sheet);
      persistAll();
      renderAll();

      const parts = [];
      if (addedTx) parts.push(addedTx + ' ' + plural(addedTx, 'операция', 'операции', 'операций'));
      if (addedBills) parts.push(addedBills + ' ' + plural(addedBills, 'платёж', 'платежа', 'платежей'));
      if (addedAssets) parts.push(addedAssets + ' ' + plural(addedAssets, 'покупка', 'покупки', 'покупок'));
      toast(parts.length ? 'Импорт: добавлено ' + parts.join(', ') : 'Новых записей нет');
    } catch (err) {
      toast('Не удалось прочитать файл резервной копии', 'error');
    } finally {
      els.importFile.value = '';
    }
  }

  function csvCell(value) {
    const text = String(value == null ? '' : value);
    const safeText = /^[=+\-@]/.test(text) ? "'" + text : text;
    return /[";\r\n]/.test(safeText) ? '"' + safeText.replace(/"/g, '""') + '"' : safeText;
  }

  function exportCsv() {
    const range = periodRange();
    const source = state.allTime ? state.transactions.slice() : periodTransactions();
    const rows = source.sort((a, b) => a.date.localeCompare(b.date) || (a.createdAt || 0) - (b.createdAt || 0));
    if (!rows.length) {
      toast('За выбранный период операций нет', 'error');
      return;
    }
    const lines = [['Дата', 'Тип', 'Категория', 'Сумма', 'Валюта', 'Комментарий']];
    rows.forEach((tx) => {
      lines.push([
        tx.date,
        tx.type === 'income' ? 'Доход' : 'Расход',
        tx.category,
        String(round2(convertValue(tx.amount, BASE_CUR, state.currency))).replace('.', ','),
        state.currency,
        tx.note
      ]);
    });
    const csv = lines.map((cols) => cols.map(csvCell).join(';')).join('\r\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    downloadBlob(blob, 'monetrit-' + (state.allTime ? 'all' : range.start + '_' + range.end) + '.csv');
    toast('CSV скачан');
  }

  /* ---------- setup ---------- */
  function refreshBillTitles() {
    if (!els.billTitles) return;
    const defaults = ['Аренда', 'Кредит', 'Ипотека', 'Подписка', 'Интернет', 'Коммунальные', 'Страховка', 'Детский сад'];
    const titles = defaults.concat(state.bills.map((bill) => bill.title));
    const unique = [];
    titles.forEach((title) => {
      if (title && unique.indexOf(title) === -1) unique.push(title);
    });
    els.billTitles.innerHTML = unique.map((title) =>
      '<option value="' + esc(title) + '"></option>').join('');
  }

  function initSelectors() {
    els.currency.innerHTML = Object.keys(CURRENCIES).map((code) =>
      '<option value="' + code + '">' + esc(CURRENCIES[code].label) + ' · ' + esc(CURRENCIES[code].short) + '</option>'
    ).join('');
    els.currency.value = state.currency;

    els.expenseCategories.innerHTML = EXPENSE_CATEGORIES.map((cat) =>
      '<option value="' + esc(cat) + '"></option>'
    ).join('');
    els.incomeCategories.innerHTML = INCOME_CATEGORIES.map((cat) =>
      '<option value="' + esc(cat) + '"></option>'
    ).join('');
    refreshBillTitles();
    renderThemes();
  }

  /* ---------- PWA / install ---------- */
  function deviceKind() {
    const ua = navigator.userAgent || '';
    const ios = /iphone|ipad|ipod/i.test(ua) ||
      (typeof navigator.platform === 'string' && navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (ios) return 'ios';
    if (/android/i.test(ua)) return 'android';
    return 'desktop';
  }

  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  }

  function installStepsFor(kind) {
    if (kind === 'ios') {
      return [
        'Откройте сайт в Safari (не в мини-браузере мессенджера).',
        'Нажмите «Поделиться» → «На экран Домой».',
        'Подтвердите «Добавить» — иконка Монетрита появится на рабочем столе.'
      ];
    }
    if (kind === 'android') {
      return [
        'Откройте меню Chrome ⋮ в правом верхнем углу.',
        'Выберите «Установить приложение» или «Добавить на главный экран».',
        'Подтвердите — Монетрит запустится в отдельном окне.'
      ];
    }
    return [
      'Скачайте архив «Монетрит для Windows» и распакуйте его в любую папку.',
      'Запустите Monetrit.exe — приложение откроется в отдельном окне без браузера.',
      'Ярлык Monetrit.exe можно вынести на рабочий стол. Данные хранятся рядом, в папке data.'
    ];
  }

  function installPrompt() {
    return window.__monetritInstall || deferredInstall || null;
  }

  function syncDownloadCopy(kind) {
    if (els.downloadLead) {
      els.downloadLead.textContent = kind === 'android'
        ? 'Определили телефон на Android. Скачайте версию для телефона или установите приложение в один клик — данные останутся на устройстве.'
        : kind === 'ios'
          ? 'Определили iPhone или iPad. Установите приложение через Safari: иконка появится на домашнем экране, данные останутся на устройстве.'
          : 'Определили компьютер. Скачайте приложение для Windows — это отдельное окно без браузера. Данные останутся на компьютере.';
    }
    if (els.platformChip) {
      els.platformChip.textContent = kind === 'ios' ? 'iPhone / iPad' : kind === 'android' ? 'Телефон · Android' : 'Компьютер';
    }
    if (els.downloadZip) {
      els.downloadZip.hidden = kind !== 'desktop';
      els.downloadZip.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-download"/></svg>Архив сайта';
    }
    if (els.downloadPc) {
      els.downloadPc.hidden = kind !== 'desktop';
    }
    if (els.downloadApk) {
      els.downloadApk.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-download"/></svg>Скачать для телефона';
    }
  }

  function syncInstallUI() {
    const kind = deviceKind();
    const standalone = isStandalone();
    const prompt = installPrompt();
    syncDownloadCopy(kind);
    if (els.installStatus) {
      els.installStatus.textContent = standalone
        ? 'Открыто как приложение — установка не нужна'
        : kind === 'android'
          ? (prompt ? 'Chrome установит приложение с иконкой на телефон — в один клик' : 'Откройте сайт в Chrome: установка в один клик, без файлов')
          : 'Скачайте приложение для Windows выше или установите версию из браузера — работает и так, и так';
    }
    if (els.installApp) {
      els.installApp.hidden = standalone;
      const label = kind === 'android' ? 'Установить на Android' : kind === 'ios' ? 'Установить на iPhone' : 'Установить приложение';
      els.installApp.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-install"/></svg>' + label;
    }
    if (els.installSteps) {
      els.installSteps.innerHTML = installStepsFor(kind).map((step, index) =>
        '<li><b>' + (index + 1) + '</b><span>' + esc(step) + '</span></li>').join('');
    }
  }

  let apkAvailable = null;

  async function syncApkDownload() {
    const link = els.downloadApk;
    if (!link) return;
    const kind = deviceKind();
    if (kind !== 'android') {
      link.hidden = true;
      link.classList.remove('btn-primary');
      link.classList.add('btn-ghost');
      if (els.downloadPc && kind === 'desktop') {
        els.downloadPc.classList.add('btn-primary');
        els.downloadPc.classList.remove('btn-ghost');
      }
      if (els.installApp) {
        els.installApp.classList.remove('btn-primary');
        els.installApp.classList.add('btn-ghost');
      }
      return;
    }
    if (apkAvailable === null) {
      try {
        const response = await fetch(link.getAttribute('href'), { method: 'HEAD', cache: 'no-store' });
        const type = String(response.headers.get('content-type') || '').toLowerCase();
        apkAvailable = response.ok && type.indexOf('text/html') === -1;
      } catch (err) {
        apkAvailable = false;
      }
    }
    link.hidden = !apkAvailable;
    if (els.downloadZip) {
      els.downloadZip.hidden = true;
      els.downloadZip.classList.remove('btn-primary');
      els.downloadZip.classList.add('btn-ghost');
    }
    if (apkAvailable && els.installApp) {
      link.classList.add('btn-primary');
      link.classList.remove('btn-ghost');
      els.installApp.classList.add('btn-ghost');
      els.installApp.classList.remove('btn-primary');
    } else if (els.installApp) {
      els.installApp.classList.add('btn-primary');
      els.installApp.classList.remove('btn-ghost');
    }
  }

  function setupPWA() {
    window.addEventListener('monetrit:installavailable', syncInstallUI);
    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      deferredInstall = event;
      syncInstallUI();
    });
    window.addEventListener('appinstalled', () => {
      deferredInstall = null;
      window.__monetritInstall = null;
      syncInstallUI();
      toast('Монетрит установлен', 'success');
    });
    syncInstallUI();
    syncApkDownload();
    if ('serviceWorker' in navigator &&
      (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      const hadController = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController || window.__monetritSwReloaded) return;
        window.__monetritSwReloaded = true;
        window.location.reload();
      });
      navigator.serviceWorker.register('sw.js').catch(() => { /* кэш не критичен */ });
    }
  }

  async function handleInstall() {
    if (isStandalone()) {
      toast('Монетрит уже открыт как приложение', 'info');
      return;
    }
    const prompt = installPrompt();
    if (prompt) {
      try {
        prompt.prompt();
        const choice = await prompt.userChoice;
        if (choice && choice.outcome === 'accepted') toast('Устанавливаем Монетрит…', 'success');
      } catch (err) { /* пользователь мог закрыть */ }
      window.__monetritInstall = null;
      deferredInstall = null;
      syncInstallUI();
      return;
    }
    if (els.installHint) {
      els.installHint.hidden = false;
      els.installHint.textContent = 'ZIP-архив — резервная копия сайта: распакуйте и откройте index.html на компьютере.';
    }
    if (els.installSteps) {
      try { els.installSteps.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (err) { els.installSteps.scrollIntoView(); }
    }
    toast('Инструкция по установке — ниже', 'info');
  }

  function isTypingTarget(target) {
    if (!target) return false;
    const tag = String(target.tagName || '').toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable;
  }

  function bindEvents() {
    if (els.chapterTabs) {
      els.chapterTabs.addEventListener('click', (event) => {
        const button = event.target.closest('[data-chapter]');
        if (!button) return;
        const group = CHAPTERS.find((item) => item.id === button.dataset.chapter);
        if (!group) return;
        setTab(chapterLast[group.id] || group.tabs[0]);
      });
    }

    if (els.subTabs) {
      els.subTabs.addEventListener('click', (event) => {
        const button = event.target.closest('.tab[data-tab]');
        if (button) setTab(button.dataset.tab);
      });
      els.subTabs.addEventListener('keydown', (event) => {
        const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
        if (keys.indexOf(event.key) === -1) return;
        const buttons = visibleTabButtons();
        if (!buttons.length) return;
        const current = buttons.findIndex((button) => button.dataset.tab === state.tab);
        let next = current < 0 ? 0 : current;
        if (event.key === 'ArrowRight') next = (current + 1) % buttons.length;
        if (event.key === 'ArrowLeft') next = (current - 1 + buttons.length) % buttons.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = buttons.length - 1;
        event.preventDefault();
        setTab(buttons[next].dataset.tab, { focusTab: true });
      });
    }

    document.querySelectorAll('[data-goto]').forEach((button) => {
      button.addEventListener('click', () => setTab(button.dataset.goto));
    });

    els.brandLink.addEventListener('click', (event) => {
      event.preventDefault();
      setTab('overview');
    });
    els.profileChip.addEventListener('click', () => setTab('profile'));

    if (els.themeQuick) els.themeQuick.addEventListener('click', toggleQuickTheme);
    if (els.helpBtn) els.helpBtn.addEventListener('click', startTour);
    if (els.replayTour) els.replayTour.addEventListener('click', startTour);
    if (els.installApp) els.installApp.addEventListener('click', handleInstall);
    if (els.themeGrid) {
      els.themeGrid.addEventListener('click', (event) => {
        const option = event.target.closest('.theme-option');
        if (option && option.dataset.theme) applyTheme(option.dataset.theme, state.scheme, false);
      });
    }
    if (els.schemeToggle) {
      els.schemeToggle.addEventListener('click', (event) => {
        const button = event.target.closest('[data-scheme]');
        if (button) applyTheme(state.theme, button.dataset.scheme, true);
      });
    }
    if (els.langToggle) {
      els.langToggle.addEventListener('click', (event) => {
        const button = event.target.closest('[data-lang]');
        if (button) applyLanguage(button.dataset.lang, true);
      });
    }

    document.querySelectorAll('.period-units button').forEach((button) => {
      button.addEventListener('click', () => setPeriodUnit(button.dataset.unit));
    });
    if (els.periodPrev) els.periodPrev.addEventListener('click', () => periodShift(-1));
    if (els.periodNext) els.periodNext.addEventListener('click', () => periodShift(1));
    if (els.periodLabel) {
      els.periodLabel.addEventListener('click', (event) => {
        event.stopPropagation();
        if (els.periodPop.hidden) openPeriodPop();
        else closePeriodPop();
      });
    }
    if (els.todayBtn) els.todayBtn.addEventListener('click', goToday);
    els.allTimeBtn.addEventListener('click', () => {
      state.allTime = !state.allTime;
      state.chartOffset = 0;
      closePeriodPop();
      renderAll();
    });
    if (els.periodPop) {
      els.periodPop.addEventListener('click', (event) => event.stopPropagation());
    }
    if (els.calPrev) els.calPrev.addEventListener('click', () => shiftCalendar(-1));
    if (els.calNext) els.calNext.addEventListener('click', () => shiftCalendar(1));
    if (els.calGrid) {
      els.calGrid.addEventListener('click', (event) => {
        const day = event.target.closest('.cal-day');
        if (day && day.dataset.date) pickCalendarDate(day.dataset.date);
      });
    }
    if (els.calToday) els.calToday.addEventListener('click', () => pickCalendarDate(todayISO()));
    document.addEventListener('click', () => {
      if (els.periodPop && !els.periodPop.hidden) closePeriodPop();
    });
    window.addEventListener('resize', () => {
      if (els.periodPop && !els.periodPop.hidden) positionPeriodPop();
      if (els.tour && !els.tour.hidden) layoutTourStep();
    });
    window.addEventListener('scroll', () => {
      if (els.periodPop && !els.periodPop.hidden) positionPeriodPop();
    }, { passive: true });

    if (els.addQuick) els.addQuick.addEventListener('click', () => openTxForm());
    if (els.fabAdd) els.fabAdd.addEventListener('click', () => openTxForm());
    if (els.welcomeCard) {
      els.welcomeCard.addEventListener('click', (event) => {
        const target = event.target.closest('[data-action]');
        if (!target) return;
        if (target.dataset.action === 'welcome-income') openTxForm('income');
        if (target.dataset.action === 'welcome-expense') openTxForm('expense');
        if (target.dataset.action === 'welcome-tour') startTour();
      });
    }

    if (els.tourNext) els.tourNext.addEventListener('click', tourNext);
    if (els.tourPrev) els.tourPrev.addEventListener('click', tourPrev);
    if (els.tourSkip) els.tourSkip.addEventListener('click', () => endTour(false));

    if (els.chartPeriod) {
      els.chartPeriod.addEventListener('click', (event) => {
        const button = event.target.closest('[data-months]');
        if (!button) return;
        const months = Number(button.dataset.months);
        if (months === state.chartMonths) return;
        state.chartMonths = months;
        state.chartOffset = 0;
        renderMonthChart();
      });
    }

    els.chartPrev.addEventListener('click', () => {
      state.chartOffset += 1;
      renderMonthChart();
    });
    els.chartNext.addEventListener('click', () => {
      state.chartOffset = Math.max(0, state.chartOffset - 1);
      renderMonthChart();
    });
    els.categoryChart.addEventListener('click', (event) => {
      const target = event.target.closest('[data-action="cat-open"]');
      if (target && target.dataset.cat) openCategory(target.dataset.cat);
    });

    els.addIncome.addEventListener('click', () => openTxForm('income'));
    els.addExpense.addEventListener('click', () => openTxForm('expense'));
    els.addOps.addEventListener('click', () => openTxForm());
    els.addBill.addEventListener('click', () => openBillForm(null));
    els.addBill2.addEventListener('click', () => openBillForm(null));
    if (els.addIncomeTab) els.addIncomeTab.addEventListener('click', () => openTxForm('income'));
    if (els.incomeToTable) els.incomeToTable.addEventListener('click', sheetFromIncome);
    if (els.exportIncome) els.exportIncome.addEventListener('click', exportIncomeCsv);
    if (els.incomeList) {
      els.incomeList.addEventListener('click', (event) => {
        const actionEl = event.target.closest('[data-action]');
        if (actionEl) {
          if (actionEl.dataset.action === 'add-income') openTxForm('income');
          if (actionEl.dataset.action === 'tx-edit') openTxById(actionEl.dataset.id);
          if (actionEl.dataset.action === 'tx-delete') deleteTxById(actionEl.dataset.id);
          return;
        }
        const row = event.target.closest('.tx-row[data-id]');
        if (row) openTxById(row.dataset.id);
      });
      els.incomeList.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        const row = event.target.closest('.tx-row[data-id]');
        if (!row) return;
        event.preventDefault();
        openTxById(row.dataset.id);
      });
    }
    if (els.sheetAddRow) els.sheetAddRow.addEventListener('click', addSheetRow);
    if (els.sheetAddCol) els.sheetAddCol.addEventListener('click', addSheetCol);
    if (els.sheetClear) els.sheetClear.addEventListener('click', clearSheet);
    if (els.sheetFromTx) els.sheetFromTx.addEventListener('click', sheetFromTransactions);
    if (els.sheetExport) els.sheetExport.addEventListener('click', exportSheetCsv);
    if (els.sheetImport && els.sheetFile) els.sheetImport.addEventListener('click', () => els.sheetFile.click());
    if (els.sheetFile) els.sheetFile.addEventListener('change', () => {
      const file = els.sheetFile.files && els.sheetFile.files[0];
      if (file) importSheetCsv(file);
      els.sheetFile.value = '';
    });
    if (els.sheetTitle) els.sheetTitle.addEventListener('input', () => {
      state.sheet.title = cleanText(els.sheetTitle.value, 60);
      persistSheet();
    });
    if (els.sheetGrid) {
      els.sheetGrid.addEventListener('focusin', (event) => {
        const cell = event.target.closest('td[contenteditable]');
        if (!cell) return;
        const raw = sheetRaw(Number(cell.dataset.r), Number(cell.dataset.c));
        if (cell.textContent !== raw) cell.textContent = raw;
        window.setTimeout(() => {
          const range = document.createRange();
          range.selectNodeContents(cell);
          const selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
        }, 0);
      });
      els.sheetGrid.addEventListener('focusout', (event) => {
        const cell = event.target.closest('td[contenteditable]');
        if (cell) commitSheetCell(cell);
      });
      els.sheetGrid.addEventListener('keydown', (event) => {
        const cell = event.target.closest('td[contenteditable]');
        if (!cell) return;
        if (event.key === 'Enter') {
          event.preventDefault();
          commitSheetCell(cell);
          focusSheetCell(Math.min(state.sheet.rows.length - 1, Number(cell.dataset.r) + 1), Number(cell.dataset.c));
        }
        if (event.key === 'Escape') {
          event.preventDefault();
          cell.textContent = sheetDisplay(sheetRaw(Number(cell.dataset.r), Number(cell.dataset.c)));
          cell.blur();
        }
      });
    }
    if (els.autoCleanOps) els.autoCleanOps.addEventListener('click', autoCleanOps);
    if (els.autoCleanBills) els.autoCleanBills.addEventListener('click', autoCleanBills);

    els.overviewOps.addEventListener('click', (event) => {
      const target = event.target.closest('[data-action]');
      if (!target) return;
      if (target.dataset.action === 'tx-edit') openTxById(target.dataset.id);
      if (target.dataset.action === 'add-tx') openTxForm();
    });
    els.overviewBills.addEventListener('click', (event) => {
      const target = event.target.closest('[data-action]');
      if (!target) return;
      if (target.dataset.action === 'bill-open') openBillById(target.dataset.id);
      if (target.dataset.action === 'add-bill') openBillForm(null);
    });

    els.txList.addEventListener('click', (event) => {
      const actionEl = event.target.closest('[data-action]');
      if (actionEl) {
        if (actionEl.dataset.action === 'tx-edit') openTxById(actionEl.dataset.id);
        if (actionEl.dataset.action === 'tx-delete') deleteTxById(actionEl.dataset.id);
        if (actionEl.dataset.action === 'add-tx') openTxForm();
        if (actionEl.dataset.action === 'reset-filters') resetFilters();
        return;
      }
      const row = event.target.closest('.tx-row[data-id]');
      if (row) openTxById(row.dataset.id);
    });
    els.txList.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      if (event.target.closest('button')) return;
      const row = event.target.closest('.tx-row[data-id]');
      if (!row) return;
      event.preventDefault();
      openTxById(row.dataset.id);
    });

    els.billsList.addEventListener('click', (event) => {
      const target = event.target.closest('[data-action]');
      if (!target) return;
      const id = target.dataset.id;
      if (target.dataset.action === 'bill-pay') payBillById(id);
      if (target.dataset.action === 'bill-unpay') unpayBillById(id);
      if (target.dataset.action === 'bill-edit') openBillById(id);
      if (target.dataset.action === 'bill-delete') deleteBillById(id);
      if (target.dataset.action === 'add-bill') openBillForm(null);
    });

    els.catBack.addEventListener('click', () => setTab('overview'));
    els.catAddTx.addEventListener('click', () => openTxForm());
    els.catList.addEventListener('click', (event) => {
      const actionEl = event.target.closest('[data-action]');
      if (actionEl) {
        if (actionEl.dataset.action === 'tx-edit') openTxById(actionEl.dataset.id);
        if (actionEl.dataset.action === 'tx-delete') deleteTxById(actionEl.dataset.id);
        if (actionEl.dataset.action === 'add-tx') openTxForm();
        return;
      }
      const row = event.target.closest('.tx-row[data-id]');
      if (row) openTxById(row.dataset.id);
    });
    els.catList.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      if (event.target.closest('button')) return;
      const row = event.target.closest('.tx-row[data-id]');
      if (!row) return;
      event.preventDefault();
      openTxById(row.dataset.id);
    });

    els.topicsGrid.addEventListener('click', (event) => {
      const button = event.target.closest('[data-action="topic-calc"]');
      if (!button) return;
      const id = button.dataset.topic;
      state.topicCalc = state.topicCalc === id ? '' : id;
      renderTopics();
      const again = els.topicsGrid.querySelector('[data-topic="' + id + '"]');
      if (again) again.focus();
    });

    els.alertsBills.addEventListener('click', (event) => {
      const target = event.target.closest('[data-action]');
      if (!target) return;
      if (target.dataset.action === 'bill-open') openBillById(target.dataset.id);
      if (target.dataset.action === 'add-bill') openBillForm(null);
    });
    els.alertsAction.addEventListener('click', () => handleNotifyClick(els.alertsAction));
    els.alertsCalendar.addEventListener('click', downloadICS);
    els.alertsClear.addEventListener('click', () => {
      if (!state.notifications.length) return;
      if (!window.confirm('Очистить журнал уведомлений?')) return;
      state.notifications = [];
      saveJSON(LOG_KEY, []);
      renderAlerts();
      renderBadges();
      toast('Журнал очищен');
    });

    bindDecimalField(els.convAmount, () => {
      state.conv.amount = els.convAmount.value;
      renderConvert();
      flashConv();
    });
    if (els.convAmounts) {
      els.convAmounts.addEventListener('click', (event) => {
        const chip = event.target.closest('[data-conv-amount]');
        if (!chip) return;
        state.conv.amount = chip.dataset.convAmount;
        els.convAmount.value = chip.dataset.convAmount;
        renderConvert();
        flashConv();
      });
    }
    if (els.convQuick) {
      els.convQuick.addEventListener('click', (event) => {
        const chip = event.target.closest('[data-qfrom]');
        if (!chip) return;
        state.conv.from = chip.dataset.qfrom;
        state.conv.to = chip.dataset.qto;
        if (!parseAmount(state.conv.amount)) state.conv.amount = '100';
        renderConvert();
        flashConv();
      });
    }
    els.convFrom.addEventListener('change', () => {
      state.conv.from = els.convFrom.value;
      renderConvert();
      flashConv();
    });
    els.convTo.addEventListener('change', () => {
      state.conv.to = els.convTo.value;
      renderConvert();
      flashConv();
    });
    els.convSwap.addEventListener('click', () => {
      const from = state.conv.from;
      state.conv.from = state.conv.to;
      state.conv.to = from;
      renderConvert();
      flashConv();
    });
    els.convApply.addEventListener('click', () => setCurrency(state.conv.to));
    [els.ratesRefresh, els.ratesRefreshProfile].forEach((button) => {
      if (button) button.addEventListener('click', () => fetchRates(true));
    });

    if (els.taxEntity) {
      els.taxEntity.addEventListener('click', (event) => {
        const button = event.target.closest('[data-entity]');
        if (button) setTaxEntity(button.dataset.entity);
      });
    }
    els.taxRegime.addEventListener('click', (event) => {
      const button = event.target.closest('[data-regime]');
      if (button) setTaxRegime(button.dataset.regime);
    });
    if (els.taxMode) {
      els.taxMode.addEventListener('click', (event) => {
        const button = event.target.closest('[data-mode]');
        if (!button) return;
        state.taxMode = button.dataset.mode === 'manual' ? 'manual' : 'auto';
        saveJSON(TAX_OPTS_KEY, { mode: state.taxMode, baseMode: state.taxBaseMode, manual: state.taxManual });
        renderTaxes();
        if (state.taxMode === 'manual' && els.taxManual) {
          window.setTimeout(() => els.taxManual.focus(), 0);
        }
      });
    }
    if (els.taxBaseMode) {
      els.taxBaseMode.addEventListener('change', () => {
        state.taxBaseMode = ['income', 'profit'].indexOf(els.taxBaseMode.value) !== -1 ? els.taxBaseMode.value : 'auto';
        saveJSON(TAX_OPTS_KEY, { mode: state.taxMode, baseMode: state.taxBaseMode, manual: state.taxManual });
        renderTaxes();
      });
    }
    if (els.taxManual) {
      bindDecimalField(els.taxManual);
      els.taxManual.addEventListener('input', () => {
        state.taxManual = els.taxManual.value;
        saveJSON(TAX_OPTS_KEY, { mode: state.taxMode, baseMode: state.taxBaseMode, manual: state.taxManual });
        renderTaxes();
      });
    }
    els.amortForm.addEventListener('submit', submitAssetForm);
    bindDecimalField(els.amortCost);
    if (els.amortMethod) {
      els.amortMethod.addEventListener('change', syncAmortHint);
      syncAmortHint();
    }
    if (els.amortMonths) {
      els.amortMonths.addEventListener('input', () => {
        const clean = sanitizeWhole(els.amortMonths.value, 3);
        if (els.amortMonths.value !== clean) els.amortMonths.value = clean;
      });
    }
    els.amortList.addEventListener('click', (event) => {
      const target = event.target.closest('[data-action="asset-del"]');
      if (target) deleteAssetById(target.dataset.id);
    });

    els.filterType.addEventListener('change', () => {
      state.filters.type = els.filterType.value;
      renderOps();
    });    els.filterCategory.addEventListener('change', () => {
      state.filters.category = els.filterCategory.value;
      renderOps();
    });
    els.filterSearch.addEventListener('input', () => {
      state.filters.search = els.filterSearch.value;
      renderOps();
    });
    els.clearFilters.addEventListener('click', resetFilters);

    els.globalSearch.addEventListener('input', renderSearch);
    els.globalSearch.addEventListener('focus', () => {
      if (els.globalSearch.value.trim()) renderSearch();
    });
    els.globalSearch.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeSearchPanel();
        els.globalSearch.blur();
        return;
      }
      if (event.key === 'Enter') {
        event.preventDefault();
        const first = els.searchResults.querySelector('[data-action]');
        if (first) first.click();
      }
    });
    els.searchResults.addEventListener('click', (event) => {
      const target = event.target.closest('[data-action]');
      if (!target) return;
      if (target.dataset.action === 'search-tx') goSearchTransaction(target.dataset.id);
      if (target.dataset.action === 'search-bill') goSearchBill(target.dataset.id);
      if (target.dataset.action === 'search-cat') goSearchCategory(target.dataset.cat);
      if (target.dataset.action === 'search-all') goSearchAll();
    });
    document.addEventListener('click', (event) => {
      if (!els.searchWrap.contains(event.target)) closeSearchPanel();
    });

    document.addEventListener('keydown', (event) => {
      const key = String(event.key || '').toLowerCase();
      if ((event.ctrlKey || event.metaKey) && key === 'k') {
        event.preventDefault();
        els.globalSearch.focus();
        els.globalSearch.select();
        return;
      }
      if (event.key === '/' && !isTypingTarget(event.target)) {
        event.preventDefault();
        els.globalSearch.focus();
        return;
      }
      if (els.tour && !els.tour.hidden) {
        if (event.key === 'Escape') {
          event.preventDefault();
          endTour(false);
          return;
        }
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          tourNext();
          return;
        }
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          tourPrev();
          return;
        }
      }
      if (event.key === 'Escape' && els.periodPop && !els.periodPop.hidden) {
        closePeriodPop();
        els.periodLabel.focus();
        return;
      }
      if (event.key === 'Escape' && !els.publicView.hidden) {
        exitPublic();
      }
    });

    els.profileName.addEventListener('input', () => updateProfileName(els.profileName.value));
    els.profileName.addEventListener('blur', () => {
      const trimmed = cleanText(els.profileName.value, 30);
      if (els.profileName.value !== trimmed) els.profileName.value = trimmed;
      if (trimmed !== state.profile.name) updateProfileName(trimmed);
    });
    els.colorSwatches.addEventListener('click', (event) => {
      const swatch = event.target.closest('.swatch');
      if (swatch) setProfileColor(swatch.dataset.color);
    });
    els.avatarPicker.addEventListener('click', (event) => {
      const option = event.target.closest('.avatar-option');
      if (option) setProfileAvatar(option.dataset.avatar || '');
    });
    els.shareSums.addEventListener('change', () => setShareSums(els.shareSums.checked));
    els.currency.addEventListener('change', () => setCurrency(els.currency.value));
    els.shareProfile.addEventListener('click', shareProfileCard);
    els.copyProfile.addEventListener('click', copyShareLink);

    els.notifyAction.addEventListener('click', () => handleNotifyClick(els.notifyAction));
    els.notifyActionProfile.addEventListener('click', () => handleNotifyClick(els.notifyActionProfile));
    els.allToCalendar.addEventListener('click', downloadICS);

    els.exportJson.addEventListener('click', exportBackup);
    els.importBtn.addEventListener('click', () => els.importFile.click());
    els.importFile.addEventListener('change', () => {
      const file = els.importFile.files && els.importFile.files[0];
      if (file) importBackupFile(file);
    });
    els.exportCsv.addEventListener('click', exportCsv);
    if (els.restoreAuto) {
      els.restoreAuto.addEventListener('click', () => {
        const backup = autoBackupInfo();
        if (!backup) {
          toast(LANG === 'en' ? 'No automatic backup yet' : 'Автосохранение пока пустое', 'info');
          return;
        }
        const stamp = new Date(backup.at).toLocaleString(LANG === 'en' ? 'en-GB' : 'ru-RU', {
          day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
        });
        const question = LANG === 'en'
          ? 'Restore data from the automatic backup of ' + stamp + '? Current data will be replaced.'
          : 'Восстановить данные из автосохранения от ' + stamp + '? Текущие данные будут заменены.';
        if (!window.confirm(question)) return;
        if (applyAutoBackup(backup)) {
          toast(LANG === 'en' ? 'Data restored' : 'Данные восстановлены', 'success');
          window.setTimeout(() => window.location.reload(), 350);
        } else {
          toast(LANG === 'en' ? 'Could not restore data' : 'Не удалось восстановить данные', 'error');
        }
      });
    }

    els.txForm.addEventListener('submit', submitTxForm);
    els.billForm.addEventListener('submit', submitBillForm);
    Array.from(els.txDialog.querySelectorAll('.type-toggle button')).forEach((button) => {
      button.addEventListener('click', () => setFormType(button.dataset.type));
    });

    bindDecimalField(els.txAmount, () => {
      hideFormError(els.txError);
      updateTxLive();
    });
    els.txCategory.addEventListener('input', () => {
      renderSuggest();
      updateTxLive();
    });
    els.txDate.addEventListener('change', updateTxLive);
    if (els.txSuggest) {
      els.txSuggest.addEventListener('click', (event) => {
        const chip = event.target.closest('[data-suggest]');
        if (!chip) return;
        els.txCategory.value = chip.dataset.suggest;
        renderSuggest();
        updateTxLive();
        els.txAmount.focus();
      });
    }

    bindDecimalField(els.billAmount, () => {
      hideFormError(els.billError);
      updateBillLive();
    });
    els.billTitle.addEventListener('input', updateBillLive);
    els.billDate.addEventListener('change', updateBillLive);
    els.billRepeat.addEventListener('change', updateBillLive);
    Array.from(els.billForm.querySelectorAll('[data-bill-type]')).forEach((button) => {
      button.addEventListener('click', updateBillLive);
    });

    document.querySelectorAll('[data-close]').forEach((button) => {
      button.addEventListener('click', () => {
        const dialog = byId(button.dataset.close);
        if (dialog) dialog.close();
      });
    });
    [els.txDialog, els.billDialog].forEach((dialog) => {
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
      });
    });

    els.pubOpen.addEventListener('click', exitPublic);
    window.addEventListener('hashchange', handleRoute);
  }

  /* ---------- local assistant ---------- */
  const ASST_KEY = 'monetrit.assist.v1';
  const ASST_MAX = 40;
  const ASST_STOP = new Set(('а и ну же там мне покажи скажи подскажи сколько потратил потратила потрачено траты трат расход расходы расходов расходах доход доходы доходов доходах заработал заработала получил получила баланс итог остаток категория категории категориям категориях этот этом этой эту этого текущ текущий текущем текущую прошлый прошлом прошлую прошлой прошлого предыдущий предыдущем предыдущую следующий следующую неделя неделю неделе недели месяц месяце месяца месяцев месяцах год году года лет день дня дней сегодня вчера позавчера все время the and in for of on at to this last previous week month year day today yesterday all time spent spend expense expenses income earned balance category categories how much did i my me show tell what about за на по с в во к до от у топ top').split(' '));
  const ASST_MONTH_RE = /^(январ|феврал|март|апрел|май|мая|мае|июн|июл|август|сентябр|октябр|ноябр|декабр|january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|oct|nov|dec)/;
  const ASST_MONTH_NAMES = [
    ['январ', 0], ['феврал', 1], ['март', 2], ['апрел', 3], ['май', 4], ['мая', 4], ['мае', 4],
    ['июн', 5], ['июл', 6], ['август', 7], ['сентябр', 8], ['октябр', 9], ['ноябр', 10], ['декабр', 11],
    ['january', 0], ['february', 1], ['march', 2], ['april', 3], ['may', 4], ['june', 5], ['july', 6],
    ['august', 7], ['september', 8], ['october', 9], ['november', 10], ['december', 11],
    ['jan', 0], ['feb', 1], ['mar', 2], ['apr', 3], ['jun', 5], ['jul', 6], ['aug', 7], ['sep', 8], ['oct', 9], ['nov', 10], ['dec', 11]
  ];
  const ASST_CATEGORIES = [
    { cat: 'Продукты', keys: ['продукт', 'еда', 'еду', 'еды', 'еде', 'food', 'grocer', 'супермаркет'] },
    { cat: 'Кафе и рестораны', keys: ['кафе', 'ресторан', 'кофе', 'обед', 'ужин', 'cafe', 'restaurant', 'coffee', 'dinner', 'lunch'] },
    { cat: 'Транспорт', keys: ['транспорт', 'такси', 'метро', 'автобус', 'бензин', 'заправк', 'taxi', 'transport', 'fuel', 'bus'] },
    { cat: 'Жильё', keys: ['жилье', 'аренд', 'квартир', 'коммунал', 'ипотек', 'rent', 'housing', 'mortgage', 'utilit'] },
    { cat: 'Связь и интернет', keys: ['связь', 'связи', 'интернет', 'мобильн', 'телефон', 'phone', 'internet', 'mobile'] },
    { cat: 'Здоровье', keys: ['здоров', 'аптек', 'врач', 'медицин', 'лекарств', 'health', 'pharm', 'doctor'] },
    { cat: 'Одежда', keys: ['одежд', 'обув', 'clothes', 'shoes'] },
    { cat: 'Развлечения', keys: ['развлеч', 'кино', 'игр', 'концерт', 'entertain', 'cinema', 'game'] },
    { cat: 'Подписки', keys: ['подписк', 'subscription', 'netflix', 'spotify'] },
    { cat: 'Образование', keys: ['образован', 'учеб', 'education', 'course', 'school'] },
    { cat: 'Подарки', keys: ['подар', 'gift'] },
    { cat: 'Путешествия', keys: ['путешеств', 'отпуск', 'билет', 'отель', 'travel', 'trip', 'hotel'] },
    { cat: 'Зарплата', keys: ['зарплат', 'зарплату', 'оклад', 'salary', 'wage'] },
    { cat: 'Аванс', keys: ['аванс', 'advance'] },
    { cat: 'Фриланс', keys: ['фриланс', 'подработ', 'freelance'] },
    { cat: 'Инвестиции', keys: ['инвестиц', 'дивиденд', 'investment', 'dividend'] },
    { cat: 'Кэшбэк', keys: ['кэшбэк', 'кешбэк', 'cashback'] },
    { cat: 'Переводы', keys: ['перевод', 'transfer'] }
  ];
  const ASST_CURRENCIES = [
    { code: 'USD', tokens: ['доллар', 'долл', 'бакс', 'dollar', 'usd', '$'] },
    { code: 'EUR', tokens: ['евро', 'euro', 'eur', '€'] },
    { code: 'RUB', tokens: ['рубл', 'ruble', 'rub', '₽'] },
    { code: 'KZT', tokens: ['тенге', 'tenge', 'kzt', '₸'] },
    { code: 'BYN', tokens: ['белорус', 'byn'] },
    { code: 'UAH', tokens: ['гривн', 'hryvnia', 'uah', '₴'] },
    { code: 'GEL', tokens: ['лари', 'lari', 'gel', '₾'] },
    { code: 'TRY', tokens: ['турецк', 'lira', 'try', '₺'] },
    { code: 'AED', tokens: ['дирхам', 'dirham', 'aed'] },
    { code: 'CNY', tokens: ['юан', 'yuan', 'cny', '¥'] }
  ];
  const ASST_SECTIONS = [
    { tab: 'bills', re: /(платеж|счет|bill|bills)/, ru: 'Обязательные платежи', en: 'Recurring bills' },
    { tab: 'income', re: /(доход|income)/, ru: 'Доходы', en: 'Income' },
    { tab: 'tables', re: /(таблиц|расчет|расчёт|table|spreadsheet)/, ru: 'Таблицы', en: 'Tables' },
    { tab: 'ops', re: /(операц|entries|operations|transactions)/, ru: 'Операции', en: 'Entries' },
    { tab: 'topics', re: /(темы|topics|грамотн|бюджетн[а-я]* школ)/, ru: 'Финансовая грамотность', en: 'Financial literacy' },
    { tab: 'alerts', re: /(уведомлен|напоминан|alerts|notifications)/, ru: 'Напоминания', en: 'Reminders' },
    { tab: 'convert', re: /(конвертер|валют|convert|exchange)/, ru: 'Валюты', en: 'Currencies' },
    { tab: 'taxes', re: /(налог|tax|амортизац)/, ru: 'Налоги и расчёты', en: 'Taxes and calculations' },
    { tab: 'profile', re: /(профил|profile|настройк|settings|оформлен|тему|тема|theme)/, ru: 'Профиль', en: 'Profile' },
    { tab: 'overview', re: /(обзор|главн|overview|dashboard|home|финансы)/, ru: 'Мои финансы', en: 'My finances' }
  ];

  let asstUi = null;
  let asstOpenState = false;
  let asstBusy = false;
  let asstMsgs = [];
  let asstCtx = { topic: '', period: null, category: '', type: 'expense' };
  let asstLastFocus = null;

  function asstT(ru, en) {
    return LANG === 'en' ? en : ru;
  }

  function asstNorm(raw) {
    return ' ' + String(raw == null ? '' : raw).toLowerCase().replace(/ё/g, 'е')
      .replace(/[^a-zа-я0-9]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  }

  function asstLead(html) {
    return '<p class="assist-lead">' + html + '</p>';
  }

  function asstNote(text) {
    return '<p class="assist-note">' + esc(text) + '</p>';
  }

  function asstRow(label, value) {
    return '<li><span>' + esc(label) + '</span><b>' + esc(value) + '</b></li>';
  }

  function asstList(rows) {
    return '<ul class="assist-list">' + rows.join('') + '</ul>';
  }

  function asstTips(items) {
    return '<ul class="assist-tips">' + items.map((item) => '<li>' + item + '</li>').join('') + '</ul>';
  }

  function asstEntryWord(n) {
    return n + (LANG === 'en' ? (n === 1 ? ' entry' : ' entries') : ' ' + plural(n, 'операция', 'операции', 'операций'));
  }

  function asstBillWord(n) {
    return n + (LANG === 'en' ? (n === 1 ? ' bill' : ' bills') : ' ' + plural(n, 'платёж', 'платежа', 'платежей'));
  }

  function asstDayWord(n) {
    return n + (LANG === 'en' ? (n === 1 ? ' day' : ' days') : ' ' + plural(n, 'день', 'дня', 'дней'));
  }

  function asstDueLabel(bill) {
    const diff = dayDiff(todayISO(), bill.dueDate);
    if (diff < 0) {
      const days = Math.abs(diff);
      return asstT('просрочен на ' + asstDayWord(days), asstDayWord(days) + ' overdue');
    }
    if (diff === 0) return asstT('оплатить сегодня', 'due today');
    if (diff === 1) return asstT('оплатить завтра', 'due tomorrow');
    return asstT('через ' + asstDayWord(diff), 'in ' + asstDayWord(diff));
  }

  function asstIsoAdd(iso, days) {
    const date = parseISO(iso);
    if (!date) return iso;
    date.setDate(date.getDate() + days);
    return isoOf(date);
  }

  function asstRange(kind, anchorIso) {
    const anchor = parseISO(anchorIso) || new Date();
    if (kind === 'all') {
      return { kind: 'all', start: '0000-01-01', end: '9999-12-31', anchor: isoOf(anchor) };
    }
    let start = new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate());
    let end = new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate());
    if (kind === 'week') {
      const offset = (anchor.getDay() + 6) % 7;
      start.setDate(anchor.getDate() - offset);
      end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6);
    } else if (kind === 'month') {
      start = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
      end = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0);
    } else if (kind === 'year') {
      start = new Date(anchor.getFullYear(), 0, 1);
      end = new Date(anchor.getFullYear(), 11, 31);
    }
    return { kind, start: isoOf(start), end: isoOf(end), anchor: isoOf(anchor) };
  }

  function asstCustomRange(startIso, endIso) {
    return { kind: 'custom', start: startIso, end: endIso, anchor: endIso };
  }

  function asstSelectedRange() {
    if (state.allTime) return asstRange('all', todayISO());
    const range = periodRange();
    return { kind: range.unit, start: range.start, end: range.end, anchor: range.anchor };
  }

  function asstRangeTitle(range) {
    const start = parseISO(range.start);
    const end = parseISO(range.end);
    if (!start || !end) return '';
    if (range.kind === 'all') return asstT('всё время', 'all time');
    if (range.kind === 'month') return monthTitle(range.start.slice(0, 7));
    if (range.kind === 'year') return String(start.getFullYear());
    if (range.kind === 'day' || range.start === range.end) return shortDate(range.start, true);
    if (start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth()) {
      return start.getDate() + '–' + end.getDate() + ' ' + MONTHS_GEN[start.getMonth()] + ' ' + start.getFullYear();
    }
    return shortDate(range.start) + ' — ' + shortDate(range.end, true);
  }

  function asstPrevRange(range) {
    if (!range || range.kind === 'all') return null;
    if (range.kind === 'custom') {
      const length = Math.max(1, dayDiff(range.start, range.end) + 1);
      const prevEnd = asstIsoAdd(range.start, -1);
      const prevStart = asstIsoAdd(prevEnd, -(length - 1));
      return asstCustomRange(prevStart, prevEnd);
    }
    const anchor = parseISO(range.anchor) || new Date();
    if (range.kind === 'day') return asstRange('day', asstIsoAdd(range.anchor, -1));
    if (range.kind === 'week') return asstRange('week', asstIsoAdd(range.anchor, -7));
    if (range.kind === 'month') return asstRange('month', isoOf(new Date(anchor.getFullYear(), anchor.getMonth() - 1, 1)));
    return asstRange('year', isoOf(new Date(anchor.getFullYear() - 1, 0, 1)));
  }

  function asstRangeTx(range) {
    if (!range || range.kind === 'all') return state.transactions.slice();
    return state.transactions.filter((tx) => tx.date >= range.start && tx.date <= range.end);
  }

  function asstTotals(txs) {
    return txs.reduce((acc, tx) => {
      if (tx.type === 'income') acc.income += tx.amount;
      else acc.expense += tx.amount;
      acc.count += 1;
      return acc;
    }, { income: 0, expense: 0, count: 0 });
  }

  function asstElapsedDays(range) {
    const today = todayISO();
    if (range.kind === 'all') {
      const first = state.transactions.slice().sort((a, b) => a.date.localeCompare(b.date))[0];
      if (!first) return 0;
      return Math.max(1, dayDiff(first.date, today) + 1);
    }
    if (range.start > today) return 0;
    const end = range.end > today ? today : range.end;
    return Math.max(1, dayDiff(range.start, end) + 1);
  }

  function asstCompare(current, previous) {
    if (!(previous > 0)) return '';
    if (Math.abs(current - previous) < 0.01) return asstT('как в прошлом периоде', 'the same as in the previous period');
    const pct = Math.round(Math.abs(current - previous) / previous * 100);
    return current > previous
      ? asstT('на ' + pct + '% больше, чем в прошлом периоде', pct + '% more than in the previous period')
      : asstT('на ' + pct + '% меньше, чем в прошлом периоде', pct + '% less than in the previous period');
  }

  function asstDetectCategory(norm) {
    let best = null;
    ASST_CATEGORIES.forEach((entry) => {
      entry.keys.forEach((key) => {
        if (norm.indexOf(key) !== -1 && (!best || key.length > best.hit.length)) {
          best = { cat: entry.cat, hit: key };
        }
      });
    });
    return best;
  }

  function asstLeftover(norm, categoryHit) {
    let text = norm;
    if (categoryHit) text = text.split(categoryHit).join(' ');
    const tokens = text.trim().split(/\s+/).filter(Boolean);
    const rest = tokens.filter((token) =>
      !ASST_STOP.has(token) && !/^\d+$/.test(token) && !ASST_MONTH_RE.test(token));
    return rest.join(' ');
  }

  function asstHasTopicWord(norm) {
    return /(баланс|доход|расход|трат|потрат|топ|категор|платеж|налог|курс|конверт|прогноз|совет|накоп|средн|последн|самая|самый|крупн|поиск|найди|сводк|статистик|амортизац|weekday|balance|spend|income|top|bill|tax|rate|forecast|advice|average|last|biggest|summary|amorti)/.test(norm);
  }

  function asstParseAmount(text) {
    const re = /(\d{1,3}(?: \d{3})+|\d+(?:[.,]\d+)?)/g;
    let match;
    while ((match = re.exec(text))) {
      const after = text.slice(match.index + match[0].length, match.index + match[0].length + 12);
      if (/^\s*числ/.test(after)) continue;
      let num = Number(match[0].replace(/ /g, '').replace(',', '.'));
      const mult = /^\s*(тыс[а-я]*|к|k|млн[а-я]*|миллион[а-я]*|million|m)/.exec(after);
      if (mult) {
        num *= /млн|миллион|million|^m/.test(mult[1]) ? 1000000 : 1000;
      }
      if (Number.isFinite(num)) return round2(num);
    }
    return 0;
  }

  function asstDayOfMonth(day, nextIfPast) {
    if (!Number.isFinite(day) || day < 1 || day > 31) return todayISO();
    const now = new Date();
    let year = now.getFullYear();
    let month = now.getMonth();
    const dim = (y, m) => new Date(y, m + 1, 0).getDate();
    let date = Math.min(day, dim(year, month));
    if (nextIfPast && date < now.getDate()) {
      month += 1;
      if (month > 11) { month = 0; year += 1; }
      date = Math.min(day, dim(year, month));
    }
    return isoOf(new Date(year, month, date));
  }

  function asstResolveDate(norm, forBill) {
    if (/(^| )позавчера( |$)/.test(norm)) return asstIsoAdd(todayISO(), -2);
    if (/(^| )вчера( |$)/.test(norm)) return asstIsoAdd(todayISO(), -1);
    if (/(^| )завтра( |$)/.test(norm)) return asstIsoAdd(todayISO(), 1);
    if (/(^| )сегодня( |$)/.test(norm)) return todayISO();
    const dayMatch = / (\d{1,2}) (?:числа|число|го)(?= |$)/.exec(norm);
    if (dayMatch) return asstDayOfMonth(Number(dayMatch[1]), !!forBill);
    return todayISO();
  }

  function asstCurrencyMentions(rawLower) {
    const found = {};
    ASST_CURRENCIES.forEach((entry) => {
      entry.tokens.forEach((token) => {
        const index = rawLower.indexOf(token);
        if (index !== -1 && !(entry.code in found && found[entry.code] <= index)) {
          found[entry.code] = index;
        }
      });
    });
    return Object.keys(found).map((code) => ({ code, index: found[code] }))
      .sort((a, b) => a.index - b.index);
  }

  function asstResolvePeriod(norm) {
    const today = todayISO();
    if (/(^| )(все время|за все время|all time)( |$)/.test(norm)) {
      return asstRange('all', today);
    }
    const lastDays = /(?:последн[а-я]*|за) (\d+) (дн[а-я]*|days?)/.exec(norm);
    if (lastDays) {
      const count = Math.max(1, Number(lastDays[1]) || 1);
      return asstCustomRange(asstIsoAdd(today, -(count - 1)), today);
    }
    const lastWeeks = /(?:последн[а-я]*|за) (\d+) (недел[а-я]*|weeks?)/.exec(norm);
    if (lastWeeks) {
      const count = Math.max(1, Number(lastWeeks[1]) || 1);
      return asstCustomRange(asstIsoAdd(today, -(count * 7 - 1)), today);
    }
    const lastMonths = /(?:последн[а-я]*|за) (\d+) (мес[а-я]*|months?)/.exec(norm);
    if (lastMonths) {
      const count = Math.max(1, Number(lastMonths[1]) || 1);
      return asstCustomRange(addMonthsISO(today, -count), today);
    }
    if (/(^| )позавчера( |$)/.test(norm)) return asstRange('day', asstIsoAdd(today, -2));
    if (/(^| )(вчера|yesterday)( |$)/.test(norm)) return asstRange('day', asstIsoAdd(today, -1));
    if (/(^| )(сегодня|today)( |$)/.test(norm)) return asstRange('day', today);
    if (/(^| )(прошл[а-я]*|предыдущ[а-я]*|last) (недел[а-я]*|week)( |$)/.test(norm)) {
      return asstRange('week', asstIsoAdd(today, -7));
    }
    if (/(^| )(эт[ао][йу]?|на этой|за эту|текущ[а-я]*|this) (недел[а-я]*|week)( |$)/.test(norm)) {
      return asstRange('week', today);
    }
    if (/(^| )(прошл[а-я]*|предыдущ[а-я]*|last) (месяц[а-я]*|month)( |$)/.test(norm)) {
      return asstRange('month', addMonthsISO(today, -1));
    }
    if (/(^| )(этот|этом|за этот|текущ[а-я]*|this) (месяц[а-я]*|month)( |$)/.test(norm)) {
      return asstRange('month', today);
    }
    if (/(^| )(прошл[а-я]*|предыдущ[а-я]*|last) (год[а-я]*|year)( |$)/.test(norm)) {
      return asstRange('year', isoOf(new Date(new Date().getFullYear() - 1, 0, 1)));
    }
    if (/(^| )(этот|этом|за этот|текущ[а-я]*|this) (год[а-я]*|year)( |$)/.test(norm)) {
      return asstRange('year', today);
    }
    if (/(^| )за (недел[а-я]*|week)( |$)/.test(norm)) return asstRange('week', today);
    if (/(^| )за (месяц[а-я]*|month)( |$)/.test(norm)) return asstRange('month', today);
    if (/(^| )за (год[а-я]*|year)( |$)/.test(norm)) return asstRange('year', today);
    if (/(^| )за (день|day)( |$)/.test(norm)) return asstRange('day', today);

    const tokens = norm.trim().split(/\s+/);
    let monthIndex = -1;
    let monthTokenIndex = -1;
    for (let i = 0; i < tokens.length; i += 1) {
      const token = tokens[i];
      for (let j = 0; j < ASST_MONTH_NAMES.length; j += 1) {
        const name = ASST_MONTH_NAMES[j][0];
        const exact = name === 'май' || name === 'мая' || name === 'мае' || /^[a-z]{2,3}$/.test(name);
        const hit = exact ? token === name : token.indexOf(name) === 0;
        if (hit) { monthIndex = ASST_MONTH_NAMES[j][1]; monthTokenIndex = i; break; }
      }
      if (monthIndex !== -1) break;
    }
    if (monthIndex !== -1) {
      let year = new Date().getFullYear();
      for (let i = monthTokenIndex + 1; i < Math.min(tokens.length, monthTokenIndex + 3); i += 1) {
        if (/^(19|20)\d{2}$/.test(tokens[i])) { year = Number(tokens[i]); break; }
      }
      return asstRange('month', year + '-' + String(monthIndex + 1).padStart(2, '0') + '-01');
    }
    const yearMatch = /(?:^| )(?:за|в|in|for) ((?:19|20)\d{2})(?: (?:год|году|year))?(?= |$)/.exec(norm);
    if (yearMatch) return asstRange('year', yearMatch[1] + '-01-01');
    return null;
  }

  function asstSection(norm) {
    for (let i = 0; i < ASST_SECTIONS.length; i += 1) {
      if (ASST_SECTIONS[i].re.test(norm)) return ASST_SECTIONS[i];
    }
    return null;
  }

  function asstOpenAction(tab, ru, en) {
    return {
      label: asstT(ru, en),
      run: function () {
        asstClose(false);
        setTab(tab);
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (err) { window.scrollTo(0, 0); }
      }
    };
  }

  function asstResult(topic, range, category, html, actions, chips, type) {
    asstCtx = {
      topic: topic || '',
      period: range || asstSelectedRange(),
      category: category || '',
      type: type || 'expense'
    };
    return { html: html, actions: actions || [], chips: chips };
  }

  function asstDefaultChips() {
    const chips = [];
    const attention = activeBills().filter((bill) => {
      const status = billStatus(bill);
      return status === 'overdue' || status === 'today' || status === 'soon';
    }).length;
    if (!state.transactions.length) chips.push(asstT('Как добавить доход?', 'How do I add income?'));
    if (attention) chips.push(asstT('Что с платежами?', 'What about bills?'));
    chips.push(asstT('Баланс за месяц', 'Balance this month'));
    chips.push(asstT('Курс НБРБ', 'NBRB rates'));
    chips.push(asstT('Топ категорий', 'Top categories'));
    chips.push(asstT('Советы по бюджету', 'Budget tips'));
    return chips.slice(0, 5);
  }

  function asstWelcomeHtml() {
    if (LANG === 'en') {
      return asstLead('Hi! I am the <strong>local Monetrit assistant</strong>.') +
        '<p>I count on your own data right inside the app: totals, categories, bills, rates, taxes and forecasts. Ask in plain language, type, dictate, or attach a receipt photo.</p>' +
        asstNote('No external AI, no internet needed. Nothing leaves this device.');
    }
    return asstLead('Привет! Я <strong>локальный помощник Монетрита</strong>.') +
      '<p>Считаю по вашим данным прямо в приложении: суммы, категории, платежи, курсы, налоги и прогнозы. Спрашивайте словами, голосом или приложите фото чека.</p>' +
      asstNote('Без внешнего ИИ и без интернета. Данные не покидают устройство.');
  }

  function asstHelp() {
    const html = asstLead(asstT('Я работаю офлайн и отвечаю по вашим данным.', 'I work offline and answer from your own data.')) +
      (LANG === 'en'
        ? '<p>Try asking:</p>' + asstTips([
          '<b>«How much did I spend this month?»</b> — totals and comparison',
          '<b>«How much on food?»</b> — a category and its share',
          '<b>«Top categories»</b> — where the money goes',
          '<b>«Upcoming bills»</b> — overdue and nearest payments',
          '<b>«100 dollars in rubles»</b> — NBRB conversion',
          '<b>«Taxes»</b> and <b>«amortization»</b> — estimates',
          '<b>«Budget tips»</b> and <b>«forecast to month end»</b>',
          '<b>«Build a table from entries»</b> — an editable calculation sheet',
          '<b>Attach a receipt photo</b> — I will recognize it on the device'
        ]) + asstNote('The mic button dictates a question. I can also add an entry or a bill, switch the theme, open a section and export a backup.')
        : '<p>Попробуйте спросить:</p>' + asstTips([
          '<b>«Сколько я потратил в этом месяце?»</b> — итоги и сравнение',
          '<b>«Сколько на еду?»</b> — категория и её доля',
          '<b>«Топ категорий»</b> — на что уходят деньги',
          '<b>«Ближайшие платежи»</b> — просроченные и ближайшие',
          '<b>«100 долларов в рублях»</b> — конвертация по НБРБ',
          '<b>«Налоги»</b> и <b>«амортизация»</b> — расчёты',
          '<b>«Советы по бюджету»</b> и <b>«прогноз до конца месяца»</b>',
          '<b>«Собери таблицу из операций»</b> — редактируемая таблица с формулами',
          '<b>Фото чека</b> — распознаю его на устройстве и соберу таблицу'
        ]) + asstNote('Кнопка с микрофоном надиктует вопрос. Ещё я умею добавлять операции и платежи, менять тему, открывать разделы и делать резервную копию.'));
    return asstResult('', asstSelectedRange(), '', html,
      [{ label: asstT('Добавить расход', 'Add expense'), run: function () { asstAddTx(asstNorm('добавить расход'), 'добавить расход'); } }],
      asstDefaultChips());
  }

  function asstGreeting() {
    const name = cleanText(state.profile.name, 30);
    const html = asstLead(asstT(
      'Привет' + (name ? ', ' + esc(name) : '') + '! Чем помочь с деньгами?',
      'Hi' + (name ? ', ' + esc(name) : '') + '! How can I help with your money?'
    )) + '<p>' + asstT(
      'Могу посчитать расходы и доходы, показать категории, платежи, курс, налоги или открыть нужную форму.',
      'I can total income and expenses, show categories, bills, rates, taxes, or open the right form.'
    ) + '</p>';
    return asstResult('', asstSelectedRange(), '', html, [], asstDefaultChips());
  }

  function asstIdentity() {
    const html = asstLead(asstT('Я локальный помощник Монетрита.', 'I am the local Monetrit assistant.')) +
      '<p>' + asstT(
        'Это не внешний ИИ: я разбираю запрос по правилам и считаю по данным, которые уже есть в приложении. Запросы никуда не отправляются.',
        'This is not an external AI: I parse your question with local rules and compute from data already in the app. Nothing is sent anywhere.'
      ) + '</p>';
    return asstResult('', asstSelectedRange(), '', html, [], asstDefaultChips());
  }

  function asstThanks() {
    const html = asstLead(asstT('Пожалуйста! Если нужно, посчитаю ещё что-нибудь.', 'You are welcome! I can calculate something else if you need.'));
    return asstResult('', asstSelectedRange(), '', html, [], asstDefaultChips());
  }

  function asstSafety() {
    const html = asstLead(asstT('Я не удаляю ваши данные.', 'I do not delete your data.')) +
      '<p>' + asstT(
        'Операции и платежи удаляются вручную в своём разделе — так вы не потеряете записи случайно. Я могу открыть нужный раздел.',
        'Entries and bills are deleted manually in their section, so nothing is lost by accident. I can open the right section.'
      ) + '</p>';
    return asstResult('', asstSelectedRange(), '', html,
      [asstOpenAction('ops', 'Открыть операции', 'Open entries')], asstDefaultChips());
  }

  function asstSpend(range, category) {
    const txs = asstRangeTx(range).filter((tx) => tx.type === 'expense');
    const allTotal = txs.reduce((sum, tx) => sum + tx.amount, 0);
    const subset = category ? txs.filter((tx) => tx.category === category) : txs;
    const total = subset.reduce((sum, tx) => sum + tx.amount, 0);
    const title = asstRangeTitle(range);
    const scope = category ? asstT('на «' + category + '»', 'on “' + category + '”') : '';
    if (!subset.length) {
      const html = asstLead(asstT(
        'За ' + esc(title) + ' ' + scope + ' расходов нет.',
        'There are no expenses for ' + esc(title) + ' ' + scope + '.'
      )) + asstNote(asstT('Добавьте операцию — и я сразу посчитаю итоги.', 'Add an entry and I will total it right away.'));
      return asstResult('spend', range, category || '', html,
        [asstOpenAction('ops', 'Открыть операции', 'Open entries')], asstDefaultChips(), 'expense');
    }
    const rows = [asstRow(asstT('Сумма', 'Total'), fmtMoney(total))];
    if (category && allTotal > 0) {
      rows.push(asstRow(asstT('Доля всех расходов', 'Share of expenses'), Math.round(total / allTotal * 100) + '%'));
    }
    rows.push(asstRow(asstT('Операций', 'Entries'), String(subset.length)));
    rows.push(asstRow(asstT('Средний расход', 'Average entry'), fmtMoney(total / subset.length)));
    const prev = asstPrevRange(range);
    let compare = '';
    if (prev) {
      const prevTotal = asstRangeTx(prev)
        .filter((tx) => tx.type === 'expense' && (!category || tx.category === category))
        .reduce((sum, tx) => sum + tx.amount, 0);
      compare = asstCompare(total, prevTotal);
    }
    let html = asstLead(asstT(
      'За ' + esc(title) + ' ' + scope + ' — <strong>' + esc(fmtMoney(total)) + '</strong>.',
      'For ' + esc(title) + ' ' + scope + ' — <strong>' + esc(fmtMoney(total)) + '</strong>.'
    ));
    if (compare) html += '<p>' + esc(compare) + '.</p>';
    html += asstList(rows);
    return asstResult('spend', range, category || '', html,
      [asstOpenAction('ops', 'Открыть операции', 'Open entries')],
      [asstT('А за прошлый месяц?', 'And last month?'), asstT('Топ категорий', 'Top categories'), asstT('Советы по бюджету', 'Budget tips')],
      'expense');
  }

  function asstIncome(range, category) {
    const txs = asstRangeTx(range).filter((tx) => tx.type === 'income');
    const subset = category ? txs.filter((tx) => tx.category === category) : txs;
    const total = subset.reduce((sum, tx) => sum + tx.amount, 0);
    const title = asstRangeTitle(range);
    const scope = category ? asstT('по категории «' + category + '»', 'in “' + category + '”') : '';
    if (!subset.length) {
      const html = asstLead(asstT(
        'За ' + esc(title) + ' ' + scope + ' доходов нет.',
        'There is no income for ' + esc(title) + ' ' + scope + '.'
      )) + asstNote(asstT('Добавьте поступление, чтобы видеть баланс и налоги.', 'Add income to see your balance and taxes.'));
      return asstResult('income', range, category || '', html,
        [{ label: asstT('Добавить доход', 'Add income'), run: function () { asstAddTx(asstNorm('добавить доход'), 'добавить доход'); } }],
        asstDefaultChips(), 'income');
    }
    const rows = [
      asstRow(asstT('Сумма', 'Total'), fmtMoney(total)),
      asstRow(asstT('Поступлений', 'Payments received'), String(subset.length)),
      asstRow(asstT('Среднее поступление', 'Average income'), fmtMoney(total / subset.length))
    ];
    const prev = asstPrevRange(range);
    let compare = '';
    if (prev) {
      const prevTotal = asstRangeTx(prev).filter((tx) => tx.type === 'income' && (!category || tx.category === category))
        .reduce((sum, tx) => sum + tx.amount, 0);
      compare = asstCompare(total, prevTotal);
    }
    let html = asstLead(asstT(
      'За ' + esc(title) + ' ' + scope + ' доход — <strong>' + esc(fmtMoney(total)) + '</strong>.',
      'For ' + esc(title) + ' ' + scope + ' income is <strong>' + esc(fmtMoney(total)) + '</strong>.'
    ));
    if (compare) html += '<p>' + esc(compare) + '.</p>';
    html += asstList(rows);
    return asstResult('income', range, category || '', html,
      [asstOpenAction('ops', 'Открыть операции', 'Open entries')],
      [asstT('Баланс за месяц', 'Balance this month'), asstT('Советы по бюджету', 'Budget tips')], 'income');
  }

  function asstBalance(range) {
    const totals = asstTotals(asstRangeTx(range));
    const balance = totals.income - totals.expense;
    const title = asstRangeTitle(range);
    const rows = [
      asstRow(asstT('Доходы', 'Income'), fmtMoney(totals.income)),
      asstRow(asstT('Расходы', 'Expenses'), fmtMoney(totals.expense)),
      asstRow(asstT('Операций', 'Entries'), String(totals.count))
    ];
    const html = asstLead(asstT(
      'За ' + esc(title) + ' баланс — <strong>' + esc(fmtMoney(balance)) + '</strong>.',
      'For ' + esc(title) + ' the balance is <strong>' + esc(fmtMoney(balance)) + '</strong>.'
    )) + asstList(rows) +
      asstNote(balance < 0
        ? asstT('Расходы больше доходов — посмотрите топ категорий.', 'Expenses exceed income — check your top categories.')
        : asstT('Баланс считается как доходы минус расходы за период.', 'Balance is income minus expenses for the period.'));
    return asstResult('balance', range, '', html,
      [asstOpenAction('overview', 'Открыть обзор', 'Open overview')],
      [asstT('Топ категорий', 'Top categories'), asstT('Ближайшие платежи', 'Upcoming bills')]);
  }

  function asstCategories(range, type) {
    const kind = type === 'income' ? 'income' : 'expense';
    const txs = asstRangeTx(range).filter((tx) => tx.type === kind);
    const total = txs.reduce((sum, tx) => sum + tx.amount, 0);
    const title = asstRangeTitle(range);
    if (!txs.length) {
      const html = asstLead(asstT(
        'За ' + esc(title) + ' данных по категориям нет.',
        'There is no category data for ' + esc(title) + '.'
      ));
      return asstResult('categories', range, '', html,
        [asstOpenAction('ops', 'Открыть операции', 'Open entries')], asstDefaultChips(), kind);
    }
    const map = {};
    txs.forEach((tx) => { map[tx.category] = (map[tx.category] || 0) + tx.amount; });
    const sorted = Object.keys(map).map((name) => ({ name, amount: map[name] }))
      .sort((a, b) => b.amount - a.amount);
    const rows = sorted.slice(0, 6).map((item) =>
      asstRow(item.name, fmtMoney(item.amount) + ' · ' + Math.round(item.amount / total * 100) + '%'));
    const top = sorted[0];
    const html = asstLead(asstT(
      (kind === 'income' ? 'Доходы' : 'Расходы') + ' за ' + esc(title) + ' — <strong>' + esc(fmtMoney(total)) + '</strong>.',
      (kind === 'income' ? 'Income' : 'Expenses') + ' for ' + esc(title) + ' — <strong>' + esc(fmtMoney(total)) + '</strong>.'
    )) + asstList(rows) +
      asstNote(asstT(
        'Больше всего: «' + top.name + '» — ' + Math.round(top.amount / total * 100) + '% суммы.',
        'Largest: “' + top.name + '” — ' + Math.round(top.amount / total * 100) + '% of the total.'
      ));
    return asstResult('categories', range, '', html,
      [asstOpenAction('overview', 'Открыть обзор', 'Open overview')],
      [asstT('А за прошлый месяц?', 'And last month?'), asstT('Советы по бюджету', 'Budget tips')], kind);
  }

  function asstBiggest(range, norm) {
    const kind = /доход|income/.test(norm) ? 'income' : 'expense';
    const txs = asstRangeTx(range).filter((tx) => tx.type === kind)
      .sort((a, b) => b.amount - a.amount).slice(0, 3);
    const title = asstRangeTitle(range);
    if (!txs.length) {
      return asstResult('biggest', range, '', asstLead(asstT(
        'За ' + esc(title) + ' таких операций нет.', 'There are no such entries for ' + esc(title) + '.'
      )), [], asstDefaultChips(), kind);
    }
    const rows = txs.map((tx) => asstRow(tx.category + (tx.note ? ' · ' + tx.note : ''), fmtMoney(tx.amount) + ' · ' + shortDate(tx.date)));
    const html = asstLead(asstT(
      'Крупнейшие ' + (kind === 'income' ? 'поступления' : 'расходы') + ' за ' + esc(title) + ':',
      'Largest ' + (kind === 'income' ? 'income' : 'expenses') + ' for ' + esc(title) + ':'
    )) + asstList(rows);
    return asstResult('biggest', range, '', html,
      [asstOpenAction('ops', 'Открыть операции', 'Open entries')], asstDefaultChips(), kind);
  }

  function asstLast(norm) {
    let txs = state.transactions.slice().sort(txSort);
    const kind = /доход|income/.test(norm) ? 'income' : (/расход|expense|трат/.test(norm) ? 'expense' : '');
    if (kind) txs = txs.filter((tx) => tx.type === kind);
    txs = txs.slice(0, 5);
    const label = kind === 'income' ? asstT('поступления', 'income') : kind === 'expense' ? asstT('расходы', 'expenses') : asstT('операции', 'entries');
    if (!txs.length) {
      return asstResult('last', asstSelectedRange(), '', asstLead(asstT(
        'Пока нет операций. Добавьте первую — и я покажу последние.',
        'No entries yet. Add the first one and I will show the latest.'
      )), [{ label: asstT('Добавить расход', 'Add expense'), run: function () { asstAddTx(asstNorm('добавить расход'), 'добавить расход'); } }], asstDefaultChips(), kind || 'expense');
    }
    const rows = txs.map((tx) => asstRow(
      tx.category + (tx.note ? ' · ' + tx.note : ''),
      signedMoney(tx.amount, tx.type) + ' · ' + shortDate(tx.date)
    ));
    const html = asstLead(asstT('Последние ' + label + ':', 'Latest ' + label + ':')) + asstList(rows);
    return asstResult('last', asstSelectedRange(), '', html,
      [asstOpenAction('ops', 'Открыть операции', 'Open entries')], asstDefaultChips(), kind || 'expense');
  }

  function asstAverage(range, norm) {
    const kind = /доход|income/.test(norm) ? 'income' : 'expense';
    const txs = asstRangeTx(range).filter((tx) => tx.type === kind);
    const total = txs.reduce((sum, tx) => sum + tx.amount, 0);
    const title = asstRangeTitle(range);
    if (!txs.length) {
      return asstResult('average', range, '', asstLead(asstT(
        'За ' + esc(title) + ' нет данных для среднего.',
        'There is no data for an average in ' + esc(title) + '.'
      )), [], asstDefaultChips(), kind);
    }
    const perEntry = total / txs.length;
    const days = asstElapsedDays(range);
    const perDay = days > 0 ? total / days : 0;
    const rows = [
      asstRow(asstT('Всего', 'Total'), fmtMoney(total)),
      asstRow(asstT('Средний по операции', 'Average per entry'), fmtMoney(perEntry)),
      asstRow(asstT('Средний в день', 'Average per day'), fmtMoney(perDay))
    ];
    if (days > 0) rows.push(asstRow(asstT('Дней в расчёте', 'Days counted'), String(days)));
    const html = asstLead(asstT(
      'Средние значения за ' + esc(title) + ':',
      'Average values for ' + esc(title) + ':'
    )) + asstList(rows);
    return asstResult('average', range, '', html,
      [asstOpenAction('overview', 'Открыть обзор', 'Open overview')], asstDefaultChips(), kind);
  }

  function asstBills(norm) {
    const all = activeBills();
    const overdue = all.filter((bill) => billStatus(bill) === 'overdue');
    const todayBills = all.filter((bill) => billStatus(bill) === 'today');
    const soon = all.filter((bill) => billStatus(bill) === 'soon');
    let focus = all;
    if (/просроч|overdue/.test(norm)) focus = overdue;
    else if (/(^| )сегодня|today/.test(norm)) focus = todayBills.concat(overdue);
    else if (/ближайш|upcoming|next/.test(norm)) focus = all;
    else if (/скоро/.test(norm)) focus = overdue.concat(todayBills).concat(soon);
    if (!all.length) {
      const html = asstLead(asstT('Активных платежей нет.', 'There are no active bills.')) +
        asstNote(asstT('Добавьте аренду, подписку или кредит — напомню о дате.', 'Add rent, a subscription or a loan and I will remind you.'));
      return asstResult('bills', asstSelectedRange(), '', html,
        [{ label: asstT('Добавить платёж', 'Add bill'), run: function () { asstAddBill(asstNorm('добавить платеж')); } }], asstDefaultChips());
    }
    const list = (focus.length ? focus : all).slice(0, 6);
    const rows = list.map((bill) => {
      const status = billStatus(bill);
      const statusText = status === 'overdue' ? asstT('просрочен', 'overdue')
        : status === 'today' ? asstT('сегодня', 'today')
          : status === 'soon' ? asstT('скоро', 'soon') : asstT('активен', 'active');
      return asstRow(bill.title + ' · ' + statusText, fmtMoney(bill.amount) + ' · ' + shortDate(bill.dueDate));
    });
    const focusTotal = (focus.length ? focus : all).reduce((sum, bill) => sum + bill.amount, 0);
    const next = all[0];
    const head = overdue.length
      ? asstT('Просрочено: ' + asstBillWord(overdue.length) + '. Ближайший платёж — «' + next.title + '» ' + asstDueLabel(next) + '.',
        'Overdue: ' + asstBillWord(overdue.length) + '. Next bill: “' + next.title + '”, ' + asstDueLabel(next) + '.')
      : asstT('Всего активных платежей: ' + asstBillWord(all.length) + '. Ближайший — «' + next.title + '» ' + asstDueLabel(next) + '.',
        'Active bills: ' + asstBillWord(all.length) + '. Next: “' + next.title + '”, ' + asstDueLabel(next) + '.');
    const html = asstLead(esc(head)) + asstList(rows) +
      asstNote(asstT('Сумма по показанным: ' + fmtMoney(focusTotal) + '.', 'Shown total: ' + fmtMoney(focusTotal) + '.'));
    return asstResult('bills', asstSelectedRange(), '', html,
      [asstOpenAction('bills', 'Открыть платежи', 'Open bills')],
      [asstT('Что с платежами?', 'What about bills?'), asstT('Баланс за месяц', 'Balance this month')]);
  }

  function asstTaxes(range) {
    const allowed = TAX_REGIMES.filter((item) => item.entities.indexOf(state.taxEntity) !== -1);
    const entity = TAX_ENTITIES.filter((item) => item.id === state.taxEntity)[0];
    const entityLabel = entity ? entity.label : state.taxEntity;
    const regime = activeTaxRegime();
    const totals = asstTotals(asstRangeTx(range));
    const baseKind = state.taxBaseMode === 'auto' ? regime.base : state.taxBaseMode;
    const base = baseKind === 'profit' ? Math.max(0, totals.income - totals.expense) : totals.income;
    const manual = state.taxMode === 'manual';
    const tax = manual ? round2(Math.max(0, parseAmount(state.taxManual))) : round2(base * regime.pct / 100);
    const title = asstRangeTitle(range);
    const rows = [
      asstRow(asstT('Период', 'Period'), title),
      asstRow(asstT('Статус', 'Entity'), entityLabel),
      asstRow(asstT('Режим', 'Regime'), regime.label),
      asstRow(asstT(manual ? 'Способ' : 'База', manual ? 'Method' : 'Base'), manual ? asstT('вручную', 'manual') : fmtMoney(base)),
      asstRow(asstT('Налог', 'Tax'), fmtMoney(tax)),
      asstRow(asstT('Остаётся', 'After tax'), fmtMoney(round2(totals.income - tax)))
    ];
    const html = asstLead(asstT(
      'Оценка налога за ' + esc(title) + ': <strong>' + esc(fmtMoney(tax)) + '</strong>.',
      'Estimated tax for ' + esc(title) + ': <strong>' + esc(fmtMoney(tax)) + '</strong>.'
    )) + asstList(rows) +
      asstNote(manual
        ? asstT('Сумма налога введена вручную и не зависит от режима.', 'The tax amount was entered manually and does not depend on the regime.')
        : (LANG === 'en'
          ? 'Estimate only; actual rules and exemptions may differ. Available regimes: ' + allowed.map((item) => item.label).join(', ') + '.'
          : regime.note)) +
      asstNote(asstT('Расчёт ориентировочный и не заменяет консультацию.', 'This is an estimate, not tax advice.'));
    return asstResult('tax', range, '', html,
      [asstOpenAction('taxes', 'Открыть налоги', 'Open taxes')],
      [asstT('Амортизация', 'Amortization'), asstT('Советы по бюджету', 'Budget tips')]);
  }

  function asstAmort() {
    if (!state.assets.length) {
      const html = asstLead(asstT('В амортизации пока нет покупок.', 'There are no assets yet.')) +
        asstNote(asstT('Добавьте покупку в разделе «Налоги» — покажу месячную амортизацию и остаток.', 'Add an asset in Taxes and I will show monthly amortization and the remaining value.'));
      return asstResult('', asstSelectedRange(), '', html,
        [asstOpenAction('taxes', 'Открыть налоги', 'Open taxes')], asstDefaultChips());
    }
    let monthly = 0;
    const rows = state.assets.slice(0, 6).map((asset) => {
      const info = amortInfo(asset);
      monthly += info.elapsed < asset.months ? info.monthly : 0;
      return asstRow(asset.title + ' · ' + Math.round(info.pct) + '%',
        fmtMoney(info.monthly) + asstT('/мес', '/mo') + ' · ' + asstT('остаток ', 'remaining ') + fmtMoney(info.remaining));
    });
    const html = asstLead(asstT(
      'Амортизация: <strong>' + esc(fmtMoney(monthly)) + '</strong> в месяц.',
      'Amortization: <strong>' + esc(fmtMoney(monthly)) + '</strong> per month.'
    )) + asstList(rows);
    return asstResult('', asstSelectedRange(), '', html,
      [asstOpenAction('taxes', 'Открыть налоги', 'Open taxes')], asstDefaultChips());
  }

  function asstForecast(range) {
    const today = todayISO();
    const base = (range.kind === 'month' && range.start <= today && today <= range.end)
      ? range : asstRange('month', today);
    const totals = asstTotals(asstRangeTx(base));
    const daysTotal = Math.max(1, dayDiff(base.start, base.end) + 1);
    const elapsed = Math.max(1, Math.min(daysTotal, dayDiff(base.start, today) + 1));
    const projected = round2(totals.expense / elapsed * daysTotal);
    const leftDays = Math.max(0, daysTotal - elapsed);
    const rows = [
      asstRow(asstT('Потрачено', 'Spent'), fmtMoney(totals.expense)),
      asstRow(asstT('Дней прошло', 'Days elapsed'), String(elapsed)),
      asstRow(asstT('Осталось дней', 'Days left'), String(leftDays)),
      asstRow(asstT('Средний расход', 'Daily average'), fmtMoney(totals.expense / elapsed))
    ];
    if (totals.income > 0) {
      rows.push(asstRow(asstT('Доход', 'Income'), fmtMoney(totals.income)));
      rows.push(asstRow(asstT('Прогноз остатка', 'Projected balance'), fmtMoney(round2(totals.income - projected))));
    }
    const monthName = monthTitle(base.start.slice(0, 7));
    let note;
    if (totals.expense <= 0) note = asstT('Расходов пока нет — прогноз появится после первых трат.', 'No expenses yet; the forecast will appear after the first ones.');
    else if (totals.income > 0 && projected > totals.income) note = asstT('При текущем темпе расходы превысят доход — стоит притормозить.', 'At this pace expenses will exceed income — consider slowing down.');
    else if (totals.income > 0) note = asstT('При текущем темпе доход покрывает прогноз.', 'At this pace income covers the projection.');
    else note = asstT('Добавьте доход, чтобы сравнить прогноз с поступлениями.', 'Add income to compare the forecast with earnings.');
    const html = asstLead(asstT(
      'Прогноз расходов до конца месяца (' + esc(monthName) + '): <strong>~' + esc(fmtMoney(projected)) + '</strong>.',
      'Projected expenses until the end of the month (' + esc(monthName) + '): <strong>~' + esc(fmtMoney(projected)) + '</strong>.'
    )) + asstList(rows) + asstNote(note);
    return asstResult('forecast', base, '', html,
      [asstOpenAction('overview', 'Открыть обзор', 'Open overview')],
      [asstT('Советы по бюджету', 'Budget tips'), asstT('Топ категорий', 'Top categories')]);
  }

  function asstAdvice() {
    const cur = asstRange('month', todayISO());
    const totals = asstTotals(asstRangeTx(cur));
    let three = 0;
    for (let i = 0; i < 3; i += 1) {
      const monthRange = asstRange('month', addMonthsISO(todayISO(), -i));
      three += asstTotals(asstRangeTx(monthRange)).expense;
    }
    const avgExpense = three / 3;
    const balance = totals.income - totals.expense;
    const rate = totals.income > 0 ? Math.round(balance / totals.income * 100) : 0;
    const expenses = asstRangeTx(cur).filter((tx) => tx.type === 'expense');
    const map = {};
    expenses.forEach((tx) => { map[tx.category] = (map[tx.category] || 0) + tx.amount; });
    const top = Object.keys(map).map((name) => ({ name, amount: map[name] })).sort((a, b) => b.amount - a.amount)[0];
    const rows = [];
    if (totals.income > 0) {
      rows.push(asstRow(asstT('Норма сбережений', 'Savings rate'), rate + '%'));
      rows.push(asstRow(asstT('50% на нужное', '50% needs'), fmtMoney(totals.income * 0.5)));
      rows.push(asstRow(asstT('30% на желания', '30% wants'), fmtMoney(totals.income * 0.3)));
      rows.push(asstRow(asstT('20% в резерв', '20% savings'), fmtMoney(totals.income * 0.2)));
    }
    if (avgExpense > 0) {
      rows.push(asstRow(asstT('Резерв на 3 месяца', '3-month reserve'), fmtMoney(avgExpense * 3)));
      rows.push(asstRow(asstT('Резерв на 6 месяцев', '6-month reserve'), fmtMoney(avgExpense * 6)));
    }
    let lead;
    if (!totals.income && !totals.expense) {
      lead = asstT('Начните с дохода и нескольких расходов — потом дам предметные советы.', 'Start with income and a few expenses; then I can give concrete tips.');
    } else if (totals.income > 0 && balance < 0) {
      lead = asstT('Расходы больше доходов на ' + fmtMoney(Math.abs(balance)) + '.', 'Expenses exceed income by ' + fmtMoney(Math.abs(balance)) + '.');
    } else if (rate < 10) {
      lead = asstT('Норма сбережений ' + rate + '% — можно попробовать откладывать больше.', 'Your savings rate is ' + rate + '% — try to save a bit more.');
    } else {
      lead = asstT('Хороший ритм: вы сохраняете ' + rate + '% дохода.', 'Good rhythm: you keep ' + rate + '% of your income.');
    }
    let html = asstLead(esc(lead));
    if (rows.length) html += asstList(rows);
    if (top) {
      html += asstNote(asstT(
        'Крупнейшая категория — «' + top.name + '» (' + fmtMoney(top.amount) + '). Проверьте, можно ли сократить её на 10%.',
        'Largest category: “' + top.name + '” (' + fmtMoney(top.amount) + '). See if you can cut it by 10%.'
      ));
    }
    html += asstNote(asstT(
      'Ориентиры 50/30/20 и резерв — не жёсткие правила. Материал образовательный, не инвестиционная рекомендация.',
      '50/30/20 and reserve targets are guides, not strict rules. Educational only, not investment advice.'
    ));
    return asstResult('advice', cur, '', html,
      [asstOpenAction('topics', 'Открыть темы', 'Open topics')],
      [asstT('Прогноз до конца месяца', 'Month-end forecast'), asstT('Топ категорий', 'Top categories')]);
  }

  function asstWeekday(range) {
    const txs = asstRangeTx(range).filter((tx) => tx.type === 'expense');
    if (!txs.length) {
      return asstResult('weekday', range, '', asstLead(asstT(
        'За ' + esc(asstRangeTitle(range)) + ' расходов нет.', 'There are no expenses for ' + esc(asstRangeTitle(range)) + '.'
      )), [], asstDefaultChips());
    }
    const sums = [0, 0, 0, 0, 0, 0, 0];
    txs.forEach((tx) => {
      const date = parseISO(tx.date);
      if (date) sums[date.getDay()] += tx.amount;
    });
    const order = [1, 2, 3, 4, 5, 6, 0];
    const rows = order.filter((day) => sums[day] > 0)
      .map((day) => asstRow(WD_SHORT[day], fmtMoney(sums[day])));
    let topDay = order[0];
    order.forEach((day) => { if (sums[day] > sums[topDay]) topDay = day; });
    const total = sums.reduce((sum, value) => sum + value, 0);
    const html = asstLead(asstT(
      'Больше всего расходов — в ' + WD_SHORT[topDay] + ' (' + Math.round(sums[topDay] / total * 100) + '% суммы).',
      'Most spending happens on ' + WD_SHORT[topDay] + ' (' + Math.round(sums[topDay] / total * 100) + '% of the total).'
    )) + asstList(rows);
    return asstResult('weekday', range, '', html,
      [asstOpenAction('overview', 'Открыть обзор', 'Open overview')], asstDefaultChips());
  }

  function asstConversion(rawLower, norm, mentions) {
    const amount = asstParseAmount(norm) || 1;
    let from = state.currency;
    let to = from === 'RUB' ? 'USD' : 'RUB';
    if (mentions.length >= 2) {
      from = mentions[0].code;
      to = mentions[mentions.length - 1].code;
    } else if (mentions.length === 1) {
      const code = mentions[0].code;
      const before = rawLower.slice(0, mentions[0].index);
      const targetCue = /(?:^|\s)(?:в|во|to|into|in)\s+[^ ]{0,24}$/.test(before);
      if (targetCue) {
        from = code === state.currency ? 'RUB' : state.currency;
        to = code;
      } else {
        from = code;
        to = code === state.currency ? (code === 'RUB' ? 'USD' : 'RUB') : state.currency;
      }
    }
    if (from === to) to = from === 'RUB' ? 'USD' : 'RUB';
    const value = convertValue(amount, from, to);
    const unit = convertValue(1, from, to);
    const rows = [
      asstRow('1 ' + from, fmtRawIn(unit, to)),
      asstRow(from + ' → ' + to, fmtRate(unit, to))
    ];
    let source;
    if (state.rates && state.rates.source === 'nbrb') {
      source = asstT(
        'Курс НБРБ' + (state.rates.date ? ' на ' + shortDate(state.rates.date, true) : '') + '.',
        'NBRB rate' + (state.rates.date ? ' as of ' + shortDate(state.rates.date, true) : '') + '.'
      );
    } else {
      source = asstT('Сохранённый резервный курс — обновите при подключении к интернету.', 'Cached fallback rate — refresh when online.');
    }
    const html = asstLead(asstT(
      esc(fmtRawIn(amount, from)) + ' = <strong>' + esc(fmtRawIn(value, to)) + '</strong>.',
      esc(fmtRawIn(amount, from)) + ' = <strong>' + esc(fmtRawIn(value, to)) + '</strong>.'
    )) + asstList(rows) + asstNote(source);
    return asstResult('', asstSelectedRange(), '', html,
      [{
        label: asstT('Открыть конвертер', 'Open converter'),
        run: function () {
          state.conv.from = from;
          state.conv.to = to;
          state.conv.amount = String(amount);
          renderConvert();
          asstClose(false);
          setTab('convert');
        }
      }],
      [asstT('Курс доллара', 'Dollar rate'), asstT('Курс евро', 'Euro rate'), asstT('100 долларов в рублях', '100 dollars in rubles')]);
  }

  function asstSummary(range) {
    const totals = asstTotals(asstRangeTx(range));
    const allTotals = asstTotals(state.transactions);
    const bills = activeBills();
    const next = bills[0];
    const expenses = asstRangeTx(range).filter((tx) => tx.type === 'expense');
    const map = {};
    expenses.forEach((tx) => { map[tx.category] = (map[tx.category] || 0) + tx.amount; });
    const top = Object.keys(map).map((name) => ({ name, amount: map[name] })).sort((a, b) => b.amount - a.amount)[0];
    const theme = themeById(state.theme);
    const currency = CURRENCIES[state.currency] || CURRENCIES[BASE_CUR];
    const rows = [
      asstRow(asstT('Период', 'Period'), asstRangeTitle(range)),
      asstRow(asstT('Доход', 'Income'), fmtMoney(totals.income)),
      asstRow(asstT('Расход', 'Expenses'), fmtMoney(totals.expense)),
      asstRow(asstT('Баланс периода', 'Period balance'), fmtMoney(totals.income - totals.expense)),
      asstRow(asstT('Баланс за всё время', 'All-time balance'), fmtMoney(allTotals.income - allTotals.expense)),
      asstRow(asstT('Операций всего', 'Entries total'), String(state.transactions.length)),
      asstRow(asstT('Активных платежей', 'Active bills'), String(bills.length)),
      asstRow(asstT('Валюта', 'Currency'), currency.code),
      asstRow(asstT('Тема', 'Theme'), theme.name)
    ];
    if (next) rows.push(asstRow(asstT('Ближайший платёж', 'Next bill'), next.title + ' · ' + shortDate(next.dueDate)));
    let html = asstLead(asstT('Короткая сводка по вашим данным:', 'A quick summary of your data:')) + asstList(rows);
    if (top) html += asstNote(asstT('Крупнейшая категория периода — «' + top.name + '».', 'Largest category this period: “' + top.name + '”.'));
    return asstResult('summary', range, '', html,
      [asstOpenAction('overview', 'Открыть обзор', 'Open overview')], asstDefaultChips());
  }

  function asstSearchQuery(norm) {
    const tokens = norm.replace(/(найди|найти|поиск|find|search|операци[а-я]*|entries|operations|покажи|show)/g, ' ')
      .trim().split(/\s+/).filter(Boolean);
    return tokens.filter((token) => !ASST_STOP.has(token) && !/^\d+$/.test(token) && !ASST_MONTH_RE.test(token)).join(' ');
  }

  function asstSearchData(query) {
    const needle = String(query || '').toLowerCase();
    const txs = state.transactions.filter((tx) => matchesQuery(tx.category + ' ' + tx.note, needle))
      .sort(txSort).slice(0, 6);
    const bills = state.bills.filter((bill) => matchesQuery(bill.title + ' ' + bill.note, needle)).slice(0, 4);
    return { txs, bills, total: txs.length + bills.length };
  }

  function asstSearch(query) {
    const q = String(query || '').trim();
    if (!q) {
      return asstResult('', asstSelectedRange(), '', asstLead(asstT(
        'Что найти? Напишите слово из категории или комментария.',
        'What should I find? Type a word from a category or note.'
      )), [], asstDefaultChips());
    }
    const found = asstSearchData(q);
    if (!found.total) {
      const html = asstLead(asstT('Ничего не нашёл по «' + esc(q) + '».', 'Nothing found for “' + esc(q) + '”.')) +
        asstNote(asstT('Попробуйте другое слово или посмотрите все операции.', 'Try another word or open all entries.'));
      return asstResult('', asstSelectedRange(), '', html,
        [asstOpenAction('ops', 'Открыть операции', 'Open entries')], asstDefaultChips());
    }
    const rows = [];
    found.txs.forEach((tx) => {
      rows.push(asstRow(tx.category + (tx.note ? ' · ' + tx.note : ''), signedMoney(tx.amount, tx.type) + ' · ' + shortDate(tx.date)));
    });
    found.bills.forEach((bill) => {
      rows.push(asstRow(asstT('Платёж: ', 'Bill: ') + bill.title, fmtMoney(bill.amount) + ' · ' + shortDate(bill.dueDate)));
    });
    const html = asstLead(asstT(
      'Нашёл ' + asstEntryWord(found.txs.length) + (found.bills.length ? ' и ' + asstBillWord(found.bills.length) : '') + ' по «' + esc(q) + '».',
      'Found ' + asstEntryWord(found.txs.length) + (found.bills.length ? ' and ' + asstBillWord(found.bills.length) : '') + ' for “' + esc(q) + '”.'
    )) + asstList(rows);
    return asstResult('', asstSelectedRange(), q, html,
      [asstOpenAction(found.txs.length ? 'ops' : 'bills', 'Открыть раздел', 'Open section')], asstDefaultChips());
  }

  function asstFallback() {
    const html = asstLead(asstT('Не понял запрос целиком.', 'I did not fully understand that.')) +
      '<p>' + asstT('Можно спросить, например:', 'You can ask, for example:') + '</p>' +
      asstTips([
        '<b>' + asstT('«Сколько я потратил в этом месяце?»', '“How much did I spend this month?”') + '</b>',
        '<b>' + asstT('«Ближайшие платежи»', '“Upcoming bills”') + '</b>',
        '<b>' + asstT('«100 долларов в рублях»', '“100 dollars in rubles”') + '</b>',
        '<b>' + asstT('«Добавь расход 500 продукты»', '“Add expense 500 food”') + '</b>'
      ]);
    return asstResult('', asstSelectedRange(), '', html,
      [{ label: asstT('Что я умею', 'What I can do'), run: function () { asstAsk(asstT('что ты умеешь', 'what can you do')); } }],
      asstDefaultChips());
  }

  function asstTheme(norm, themeHit) {
    let scheme = state.scheme;
    const wantsLight = /светл|light/.test(norm);
    const wantsDark = /темн|dark/.test(norm);
    if (wantsLight) scheme = 'light';
    else if (wantsDark) scheme = 'dark';
    else if (!themeHit) scheme = state.scheme === 'dark' ? 'light' : 'dark';
    const theme = themeHit ? themeHit.id : state.theme;
    applyTheme(theme, scheme, true);
    const info = themeById(theme);
    const html = asstLead(asstT(
      'Включил тему «' + esc(info.name) + '» · ' + (scheme === 'dark' ? 'тёмная' : 'светлая') + '.',
      'Switched to “' + esc(info.name) + '” · ' + scheme + '.'
    )) + asstNote(asstT('Выбор сохранится в этом браузере.', 'The choice is saved in this browser.'));
    return asstResult('', asstSelectedRange(), '', html,
      [asstOpenAction('profile', 'Открыть оформление', 'Open appearance')], asstDefaultChips());
  }

  function asstAddTx(norm, raw) {
    const cat = asstDetectCategory(norm);
    let type = /доход|зарплат|получил|income|salary|earn|аванс|фриланс/.test(norm) ? 'income' : 'expense';
    const incomeCats = ['Зарплата', 'Аванс', 'Фриланс', 'Инвестиции', 'Кэшбэк'];
    if (cat && incomeCats.indexOf(cat.cat) !== -1 && !/расход|потрат|spend|expense/.test(norm)) type = 'income';
    const amount = asstParseAmount(norm);
    const date = asstResolveDate(norm, false);
    const allowed = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    const category = cat && allowed.indexOf(cat.cat) !== -1 ? cat.cat : '';
    openTxForm(type);
    asstClose(false);
    if (amount > 0) els.txAmount.value = formatAmountValue(amount);
    if (category) els.txCategory.value = category;
    els.txDate.value = date;
    hideFormError(els.txError);
    updateTxLive();
    const parts = [];
    if (amount > 0) parts.push(asstT('сумма ' + fmtRawIn(amount, state.currency), 'amount ' + fmtRawIn(amount, state.currency)));
    if (category) parts.push(asstT('категория «' + category + '»', 'category “' + category + '”'));
    parts.push(asstT('дата ' + shortDate(date), 'date ' + shortDate(date)));
    const html = asstLead(asstT(
      'Открыл форму ' + (type === 'income' ? 'дохода' : 'расхода') + ': ' + parts.join(', ') + '.',
      'Opened the ' + (type === 'income' ? 'income' : 'expense') + ' form: ' + parts.join(', ') + '.'
    )) + asstNote(asstT('Проверьте данные и нажмите «Добавить».', 'Check the details and press Add.'));
    return asstResult('', asstSelectedRange(), category, html, [], asstDefaultChips(), type);
  }

  function asstAddBill(norm) {
    const rules = [
      ['аренд', 'Аренда'], ['подписк', 'Подписки'], ['кредит', 'Кредит'], ['ипотек', 'Ипотека'],
      ['интернет', 'Интернет'], ['связ', 'Связь'], ['коммунал', 'Коммунальные'], ['страхов', 'Страховка'],
      ['школ', 'Школа'], ['садик', 'Садик'], ['фитнес', 'Фитнес']
    ];
    let title = asstT('Новый платёж', 'New bill');
    for (let i = 0; i < rules.length; i += 1) {
      if (norm.indexOf(rules[i][0]) !== -1) { title = rules[i][1]; break; }
    }
    const amount = asstParseAmount(norm);
    const dueDate = asstResolveDate(norm, true);
    openBillForm();
    asstClose(false);
    els.billTitle.value = title;
    if (amount > 0) els.billAmount.value = formatAmountValue(amount);
    els.billDate.value = dueDate;
    hideFormError(els.billError);
    updateBillLive();
    const parts = [asstT('название «' + title + '»', 'name “' + title + '”')];
    if (amount > 0) parts.push(asstT('сумма ' + fmtRawIn(amount, state.currency), 'amount ' + fmtRawIn(amount, state.currency)));
    parts.push(asstT('дата ' + shortDate(dueDate), 'date ' + shortDate(dueDate)));
    const html = asstLead(asstT(
      'Открыл форму платежа: ' + parts.join(', ') + '.',
      'Opened the bill form: ' + parts.join(', ') + '.'
    )) + asstNote(asstT('Проверьте данные и нажмите «Добавить».', 'Check the details and press Add.'));
    return asstResult('bills', asstSelectedRange(), '', html, [], asstDefaultChips());
  }

  function asstNavigate(nav) {
    asstClose(false);
    setTab(nav.tab);
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (err) { window.scrollTo(0, 0); }
    toast(asstT('Открыл раздел «' + nav.ru + '»', 'Opened ' + nav.en), 'info');
    return asstResult('', asstSelectedRange(), '', asstLead(asstT('Открыл раздел «' + nav.ru + '».', 'Opened ' + nav.en + '.')), [], asstDefaultChips());
  }

  function asstExport() {
    exportBackup();
    const html = asstLead(asstT('Готовлю резервную копию JSON.', 'Preparing a JSON backup.')) +
      asstNote(asstT('Файл сохраняется на устройство со всеми операциями, платежами и настройками.', 'The file is saved to your device with all entries, bills and settings.'));
    return asstResult('', asstSelectedRange(), '', html,
      [{ label: asstT('Скачать ещё раз', 'Download again'), keepOpen: true, run: function () { exportBackup(); } }],
      asstDefaultChips());
  }

  function asstNotify() {
    requestNotifications();
    const html = asstLead(asstT('Запросил разрешение на уведомления.', 'Requested notification permission.')) +
      asstNote(asstT('Напоминания работают, пока приложение открыто; в приложении для Android — как системные уведомления.', 'Reminders run while the app is open; in the Android app they are system notifications.'));
    return asstResult('', asstSelectedRange(), '', html,
      [{ label: asstT('Проверить платежи', 'Check bills'), keepOpen: true, run: function () { checkReminders(true); } }],
      asstDefaultChips());
  }

  function asstRefresh() {
    fetchRates(true);
    const html = asstLead(asstT('Обновляю курс НБРБ.', 'Refreshing NBRB rates.')) +
      asstNote(asstT('Если нет связи, останется сохранённый курс.', 'Without a connection the saved rate stays in place.'));
    return asstResult('', asstSelectedRange(), '', html,
      [{ label: asstT('Статус курсов', 'Rates status'), run: function () { setTab('convert'); } }],
      asstDefaultChips());
  }

  function asstByTopic(topic, range, category, type, norm) {
    if (topic === 'spend') return asstSpend(range, category || '');
    if (topic === 'income') return asstIncome(range, category || '');
    if (topic === 'balance') return asstBalance(range);
    if (topic === 'categories') return asstCategories(range, type || 'expense');
    if (topic === 'bills') return asstBills(norm || '');
    if (topic === 'tax') return asstTaxes(range);
    if (topic === 'forecast') return asstForecast(range);
    if (topic === 'advice') return asstAdvice();
    if (topic === 'weekday') return asstWeekday(range);
    if (topic === 'last') return asstLast(norm || '');
    if (topic === 'average') return asstAverage(range, norm || '');
    if (topic === 'summary') return asstSummary(range);
    return asstHelp();
  }

  function asstSheet(norm) {
    const photo = /(фото|photo|снимок|скрин|картинк|image)/.test(norm);
    const incomeOnly = /(доход|income|поступлен)/.test(norm);
    if (photo) {
      const html = asstLead(asstT(
        'Могу собрать таблицу с фото чека или счёта.',
        'I can build a table from a photo of a receipt or invoice.'
      )) + asstList([
        asstRow(asstT('Как', 'How'), asstT('кнопка с изображением', 'image button')),
        asstRow(asstT('Где работает', 'Where it works'), asstT('в приложении Android — на устройстве', 'in the Android app — on device')),
        asstRow(asstT('На компьютере', 'On a computer'), asstT('фото можно приложить и проверить вручную', 'attach the photo and check it manually'))
      ]) + asstNote(asstT(
        'Распознавание может ошибаться: проверьте названия и суммы перед сохранением.',
        'Recognition can make mistakes: check names and amounts before saving.'
      ));
      return asstResult('', asstSelectedRange(), '', html,
        [
          {
            label: asstT('Выбрать фото', 'Choose a photo'),
            keepOpen: true,
            run: function () {
              if (asstUi && asstUi.photoInput) asstUi.photoInput.click();
            }
          },
          asstOpenAction('tables', 'Открыть таблицы', 'Open tables')
        ],
        [asstT('Таблицы', 'Tables'), asstT('Доходы', 'Income')]);
    }
    const html = asstLead(asstT(
      incomeOnly ? 'Могу собрать таблицу доходов за выбранный период.' : 'Могу собрать таблицу из операций за выбранный период.',
      incomeOnly ? 'I can build an income table for the selected period.' : 'I can build a table from entries for the selected period.'
    )) + asstNote(asstT(
      'В таблице будут даты, статьи, суммы и формулы итогов. Потом её можно дополнить и скачать в CSV.',
      'The table will include dates, categories, amounts and total formulas. You can edit it and download CSV.'
    ));
    const run = incomeOnly ? sheetFromIncome : sheetFromTransactions;
    return asstResult('', asstSelectedRange(), '', html,
      [
        { label: asstT(incomeOnly ? 'Собрать таблицу доходов' : 'Собрать таблицу', incomeOnly ? 'Build income table' : 'Build table'), run: function () { asstClose(false); run(); } },
        asstOpenAction('tables', 'Открыть таблицы', 'Open tables')
      ],
      [asstT('Доходы', 'Income'), asstT('Таблицы', 'Tables')]);
  }

  function asstCompose(raw) {
    const norm = asstNorm(raw);
    const rawLower = String(raw == null ? '' : raw).toLowerCase().replace(/ё/g, 'е');
    const periodRes = asstResolvePeriod(norm);
    const hasPeriod = !!periodRes;
    const range = periodRes || asstSelectedRange();
    const cat = asstDetectCategory(norm);
    const leftover = asstLeftover(norm, cat ? cat.hit : '');
    const mentions = asstCurrencyMentions(rawLower);

    if (/(удали|удалить|сотри|очисти|delete|remove|wipe)/.test(norm) && !/(истори|histor|чат|chat)/.test(norm)) {
      return asstSafety();
    }
    if (/(кто ты|что ты такое|ты кто|who are you|are you an ai|искусственн)/.test(norm)) return asstIdentity();
    if (/(что ты умеешь|что умеешь|что можешь|твои возможност|помощь|help|capabilities|commands)/.test(norm)) return asstHelp();
    if (/^(привет|здравств|хай|добрый день|добрый вечер|доброе утро|hello|hi|hey)/.test(norm.trim()) && !hasPeriod) {
      const tokens = norm.trim().split(/\s+/);
      if (tokens.length <= 4) return asstGreeting();
    }
    if (/(спасибо|благодар|thanks|thank you)/.test(norm) && !hasPeriod) return asstThanks();

    if (leftover === '' && !asstHasTopicWord(norm) && asstCtx.topic) {
      return asstByTopic(asstCtx.topic, periodRes || asstCtx.period || asstSelectedRange(),
        cat ? cat.cat : asstCtx.category, asstCtx.type, norm);
    }

    if (/(таблиц|эксель|excel|table|spreadsheet)/.test(norm)) return asstSheet(norm);

    const addVerb = /(^| )(добавь|добавить|запиши|записать|внеси|внести|создай|add|record|create)( |$)/.test(norm);
    if (addVerb && /(платеж|счет|bill)/.test(norm)) return asstAddBill(norm);
    if (addVerb) return asstAddTx(norm, raw);

    if (/(экспорт|резервн|бэкап|backup|export)/.test(norm)) return asstExport();
    if (/(включи|включить|разреши|enable)/.test(norm) && /(уведомлен|напомин|notif)/.test(norm)) return asstNotify();
    if (/(обнови|обновить|refresh|загрузи)/.test(norm) && /(курс|rate)/.test(norm)) return asstRefresh();

    let themeHit = null;
    THEMES.forEach((theme) => {
      if (!themeHit && (norm.indexOf(theme.id) !== -1 || norm.indexOf(theme.name.toLowerCase()) !== -1)) themeHit = theme;
    });
    const themeAsk = /(тему|тема|оформлен|theme|appearance|цвет)/.test(norm) &&
      /(смен|смени|переключ|поменяй|измени|switch|change|toggle|light|dark|светл|темн)/.test(norm);
    if (themeHit || themeAsk) return asstTheme(norm, themeHit);

    if (/(открой|открыть|перейди|перейти|переключись|переключи на|go to|open the|open)/.test(norm)) {
      const nav = asstSection(norm);
      if (nav) return asstNavigate(nav);
    }

    if (/(курс|конверт|переведи|перевести|convert|exchange|rate)/.test(norm) || mentions.length >= 2) {
      return asstConversion(rawLower, norm, mentions);
    }

    if (/(платеж|счет|bill|оплат|due|подписк)/.test(norm) && !/добав/.test(norm)) return asstBills(norm);

    if (/(налог|tax|усн|подоходн|прибыл|ндс)/.test(norm)) return asstTaxes(range);
    if (/(амортизац|amorti|актив|покупк|asset)/.test(norm)) return asstAmort();

    if (/(совет|сэконом|сэкономить|накоп|копить|подушк|бюджет|saving|advice|tips?|emergency)/.test(norm)) return asstAdvice();

    if (/(прогноз|forecast|до конца месяца|хватит ли|end of month)/.test(norm)) return asstForecast(range);

    if (/(топ|категор|на что уход|куда уход|breakdown|top categor|by category)/.test(norm)) {
      return asstCategories(range, /доход|income/.test(norm) ? 'income' : 'expense');
    }

    if (/(найди|найти|поиск|find|search)/.test(norm)) return asstSearch(asstSearchQuery(norm));

    if (/(самая большая|самый большой|крупн|biggest|largest|max)/.test(norm)) return asstBiggest(range, norm);
    if (/(последн|недавн|last|recent)/.test(norm)) return asstLast(norm);
    if (/(средн|average|avg)/.test(norm)) return asstAverage(range, norm);

    if (/(баланс|balance|итог|остаток|result|сколько.*(денег|средств|на счету))/.test(norm)) return asstBalance(range);
    if (/(день недели|weekday|выходн|какой.*день|лучший день|what day|which day|best day)/.test(norm) && /(трат|расход|spent|expense|больше|most|best)/.test(norm)) return asstWeekday(range);
    if (/(доход|заработал|получил|income|earned|salary)/.test(norm)) return asstIncome(range, cat ? cat.cat : '');
    if (/(расход|трат|потрат|spent|spend|expense)/.test(norm)) return asstSpend(range, cat ? cat.cat : '');
    if (cat) return asstSpend(range, cat.cat);
    if (/(сводк|статистик|summary|обзор|overview)/.test(norm)) return asstSummary(range);

    const fallbackQuery = asstSearchQuery(norm);
    if (fallbackQuery.length >= 2) {
      const found = asstSearchData(fallbackQuery);
      if (found.total) return asstSearch(fallbackQuery);
    }
    return asstFallback();
  }

  function asstTyping(on) {
    if (!asstUi) return;
    const existing = asstUi.log.querySelector('.assist-msg.typing');
    if (existing) existing.remove();
    if (!on) return;
    const row = document.createElement('div');
    row.className = 'assist-msg bot typing';
    row.innerHTML = '<span class="assist-typing" aria-label="' + asstT('Печатает', 'Typing') + '"><i></i><i></i><i></i></span>';
    asstUi.log.appendChild(row);
    asstUi.log.scrollTop = asstUi.log.scrollHeight;
  }

  function asstPush(role, content, actions) {
    if (!asstUi) return;
    const row = document.createElement('div');
    row.className = 'assist-msg ' + (role === 'u' ? 'user' : 'bot');
    const bubble = document.createElement('div');
    bubble.className = 'assist-bubble';
    if (role === 'u') bubble.textContent = content;
    else bubble.innerHTML = content;
    row.appendChild(bubble);
    if (role === 'b' && actions && actions.length) {
      const bar = document.createElement('div');
      bar.className = 'assist-actions';
      actions.forEach((action) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'assist-action';
        button.textContent = action.label;
        button.addEventListener('click', () => {
          try { action.run(); } catch (err) { /* ignore */ }
          if (action.keepOpen !== true) asstClose(false);
        });
        bar.appendChild(button);
      });
      row.appendChild(bar);
    }
    asstUi.log.appendChild(row);
    asstUi.log.scrollTop = asstUi.log.scrollHeight;
    const plain = bubble.textContent.replace(/\s+/g, ' ').trim();
    asstMsgs.push({ role: role, text: plain });
    if (asstMsgs.length > ASST_MAX) asstMsgs = asstMsgs.slice(-ASST_MAX);
    return row;
  }

  function asstRenderStored(message) {
    if (!asstUi) return;
    const row = document.createElement('div');
    row.className = 'assist-msg ' + (message.role === 'u' ? 'user' : 'bot');
    const bubble = document.createElement('div');
    bubble.className = 'assist-bubble';
    bubble.textContent = message.text;
    row.appendChild(bubble);
    asstUi.log.appendChild(row);
  }

  function asstSave() {
    saveJSON(ASST_KEY, asstMsgs);
  }

  function asstChips(items) {
    if (!asstUi) return;
    const list = (items || []).filter(Boolean).slice(0, 6);
    asstUi.chips.innerHTML = '';
    if (!list.length) {
      asstUi.chips.hidden = true;
      return;
    }
    list.forEach((text) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'assist-chip';
      button.textContent = text;
      button.addEventListener('click', () => asstAsk(text));
      asstUi.chips.appendChild(button);
    });
    asstUi.chips.hidden = false;
  }

  function asstStaticTexts() {
    if (!asstUi) return;
    asstUi.btn.setAttribute('aria-label', asstT('Помощник Монетрит', 'Monetrit assistant'));
    asstUi.btn.setAttribute('title', asstT('Помощник', 'Assistant'));
    asstUi.title.textContent = asstT('Помощник Монетрит', 'Monetrit assistant');
    asstUi.subtitle.textContent = asstT('Локальный · данные не покидают устройство', 'Local · data never leaves your device');
    asstUi.input.placeholder = asstT('Спросите: «сколько я потратил на еду в этом месяце»', 'Ask: “how much did I spend on food this month”');
    asstUi.input.setAttribute('aria-label', asstT('Вопрос помощнику', 'Question for the assistant'));
    asstUi.clear.setAttribute('aria-label', asstT('Очистить диалог', 'Clear chat'));
    asstUi.clear.setAttribute('title', asstT('Очистить диалог', 'Clear chat'));
    asstUi.close.setAttribute('aria-label', asstT('Закрыть помощника', 'Close assistant'));
    asstUi.close.setAttribute('title', asstT('Закрыть', 'Close'));
    asstUi.send.setAttribute('aria-label', asstT('Отправить', 'Send'));
    if (asstUi.photo) {
      asstUi.photo.setAttribute('aria-label', asstT('Добавить фото', 'Add photo'));
      asstUi.photo.setAttribute('title', asstT('Добавить фото', 'Add photo'));
    }
    if (asstUi.voice) {
      asstUi.voice.setAttribute('aria-label', asstT('Голосовой ввод', 'Voice input'));
      asstUi.voice.setAttribute('title', asstT('Голосовой ввод', 'Voice input'));
    }
    asstUi.footNote.textContent = asstT('Работает офлайн, без внешнего ИИ', 'Works offline, no external AI');
    asstUi.help.textContent = asstT('Что я умею', 'What I can do');
    asstUi.chips.setAttribute('aria-label', asstT('Подсказки', 'Suggestions'));
    asstUi.log.setAttribute('aria-label', asstT('Сообщения помощника', 'Assistant messages'));
  }

  function asstOpen() {
    if (!asstUi || asstOpenState) return;
    asstOpenState = true;
    asstStaticTexts();
    asstUi.layer.hidden = false;
    asstUi.btn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('assist-open');
    asstLastFocus = document.activeElement;
    window.setTimeout(() => { try { asstUi.input.focus(); } catch (err) { /* ignore */ } }, 60);
    asstUi.log.scrollTop = asstUi.log.scrollHeight;
  }

  function asstClose(restoreFocus) {
    if (!asstUi || !asstOpenState) return;
    asstVoiceStop();
    asstOpenState = false;
    asstUi.layer.hidden = true;
    asstUi.btn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('assist-open');
    if (restoreFocus !== false && asstLastFocus && typeof asstLastFocus.focus === 'function') {
      try { asstLastFocus.focus(); } catch (err) { /* ignore */ }
    }
  }

  function asstToggle() {
    if (asstOpenState) asstClose(true);
    else asstOpen();
  }

  function asstAsk(question) {
    const text = String(question == null ? '' : question).trim().slice(0, 300);
    if (!text || asstBusy) return;
    if (!asstOpenState) asstOpen();
    asstPush('u', text);
    asstSave();
    asstBusy = true;
    asstTyping(true);
    const delay = 220 + Math.min(420, text.length * 8);
    window.setTimeout(() => {
      let result;
      try {
        result = asstCompose(text);
      } catch (err) {
        result = {
          html: asstLead(asstT('Не получилось посчитать запрос.', 'I could not process that calculation.')) +
            asstNote(asstT('Попробуйте переформулировать или выберите подсказку.', 'Try rephrasing or pick a suggestion.')),
          actions: [],
          chips: asstDefaultChips()
        };
      }
      asstTyping(false);
      asstBusy = false;
      asstPush('b', result.html, result.actions);
      asstChips(result.chips || asstDefaultChips());
      asstSave();
    }, delay);
  }

  function asstClear() {
    if (!asstUi) return;
    asstMsgs = [];
    asstCtx = { topic: '', period: null, category: '', type: 'expense' };
    try { localStorage.removeItem(ASST_KEY); } catch (err) { /* ignore */ }
    asstUi.log.innerHTML = '';
    asstPush('b', asstWelcomeHtml());
    asstChips(asstDefaultChips());
    asstSave();
    toast(asstT('Диалог очищен', 'Chat cleared'), 'info');
  }

  function asstReadAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('read'));
      reader.readAsDataURL(file);
    });
  }

  async function asstPhotoData(file) {
    try {
      if (typeof createImageBitmap !== 'function') return await asstReadAsDataUrl(file);
      const bitmap = await createImageBitmap(file);
      const side = Math.max(bitmap.width, bitmap.height);
      const scale = side > 1600 ? 1600 / side : 1;
      if (scale === 1 && file.size <= 900000) {
        if (bitmap.close) bitmap.close();
        return await asstReadAsDataUrl(file);
      }
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const context = canvas.getContext('2d');
      if (!context) {
        if (bitmap.close) bitmap.close();
        return await asstReadAsDataUrl(file);
      }
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      if (bitmap.close) bitmap.close();
      return canvas.toDataURL('image/jpeg', 0.86);
    } catch (err) {
      return asstReadAsDataUrl(file);
    }
  }

  function asstAndroidOcr(dataUrl) {
    return new Promise((resolve) => {
      const bridge = window.MonetritAndroid;
      if (!bridge || typeof bridge.recognizeText !== 'function') {
        resolve('');
        return;
      }
      window.__monetritOcrWaiters = window.__monetritOcrWaiters || {};
      const id = 'ocr' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      let finished = false;
      const finish = (text) => {
        if (finished) return;
        finished = true;
        delete window.__monetritOcrWaiters[id];
        resolve(String(text || ''));
      };
      window.__monetritOcrWaiters[id] = finish;
      try {
        bridge.recognizeText(dataUrl.slice(dataUrl.indexOf(',') + 1), id);
      } catch (err) {
        finish('');
      }
      window.setTimeout(() => finish(''), 20000);
    });
  }

  function asstDataUrlBlob(dataUrl) {
    const comma = dataUrl.indexOf(',');
    if (comma < 0) return null;
    const header = dataUrl.slice(0, comma);
    const body = dataUrl.slice(comma + 1);
    const type = (header.match(/data:([^;]+)/) || [])[1] || 'image/jpeg';
    if (header.indexOf(';base64') === -1) return null;
    try {
      const binary = atob(body);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
      return new Blob([bytes], { type: type });
    } catch (err) {
      return null;
    }
  }

  async function asstBrowserOcr(dataUrl) {
    if (typeof window.TextDetector !== 'function') return '';
    const blob = asstDataUrlBlob(dataUrl);
    if (!blob) return '';
    try {
      const bitmap = await createImageBitmap(blob);
      const blocks = await new window.TextDetector().detect(bitmap);
      if (bitmap.close) bitmap.close();
      return (blocks || []).map((block) => String(block.rawValue || '')).filter(Boolean).join('\n');
    } catch (err) {
      return '';
    }
  }

  async function asstReadPhotoText(dataUrl) {
    const native = await asstAndroidOcr(dataUrl);
    if (native.trim()) return native;
    return asstBrowserOcr(dataUrl);
  }

  function asstPhotoNumber(raw) {
    let text = String(raw == null ? '' : raw).replace(/[\s\u00a0]/g, '');
    const comma = text.lastIndexOf(',');
    const dot = text.lastIndexOf('.');
    if (comma !== -1 && dot !== -1) {
      if (comma > dot) text = text.replace(/\./g, '').replace(',', '.');
      else text = text.replace(/,/g, '');
    } else if (comma !== -1) {
      text = text.replace(/,/g, '.');
    }
    const value = Number(text);
    return Number.isFinite(value) ? Math.abs(round2(value)) : 0;
  }

  function asstParsePhoto(text) {
    const rows = [];
    let total = 0;
    const lines = String(text || '').split(/\r?\n/).map((line) => line.replace(/\s+/g, ' ').trim()).filter(Boolean);
    lines.forEach((line) => {
      if (/(итого|всего|сумма|к оплате|total|amount due|subtotal)/i.test(line)) return;
      if (/^\d{1,2}[./-]\d{1,2}[./-]\d{2,4}$/.test(line)) return;
      if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(line)) return;
      const matches = line.match(/-?\d[\d\s\u00a0.,]*\d|-?\d/g);
      if (!matches || !matches.length) return;
      let amount = 0;
      for (let i = matches.length - 1; i >= 0; i -= 1) {
        const candidate = matches[i].trim();
        if (/^\d{1,2}[./]\d{1,2}[./]\d{2,4}$/.test(candidate)) continue;
        const value = asstPhotoNumber(candidate);
        if (value > 0 && value < 1000000000) {
          amount = value;
          break;
        }
      }
      if (!amount) return;
      let label = line.replace(/-?\d[\d\s\u00a0.,]*\d|-?\d/g, ' ').replace(/\s+/g, ' ').trim();
      label = label.replace(/[.;:•*–—-]+$/g, '').trim();
      if (!label) label = asstT('Строка ', 'Line ') + (rows.length + 1);
      if (label.length > 60) label = label.slice(0, 60).trim();
      rows.push([label, amount]);
      total += amount;
    });
    return { rows: rows.slice(0, 60), total: round2(total) };
  }

  function asstPhotoToSheet(parsed, source) {
    const sheet = normalizeSheet(state.sheet);
    while (sheet.rows.length > 2 && sheet.rows[sheet.rows.length - 1].every((cell) => String(cell == null ? '' : cell).trim() === '')) {
      sheet.rows.pop();
    }
    const title = 'Фото: ' + cleanText(source || 'чек', 28);
    sheet.rows.push([title, '', 'Сумма']);
    const start = sheet.rows.length + 1;
    parsed.rows.forEach((row) => sheet.rows.push([row[0], '', row[1]]));
    const end = sheet.rows.length;
    if (end >= start) sheet.rows.push(['Итого по фото', '', '=SUM(C' + start + ':C' + end + ')']);
    sheet.rows.push(['', '', '']);
    state.sheet = normalizeSheet(sheet);
    persistAll();
    renderTables();
  }

  function asstPushPhoto(dataUrl, name) {
    if (!asstUi) return;
    const row = document.createElement('div');
    row.className = 'assist-msg user';
    const bubble = document.createElement('div');
    bubble.className = 'assist-bubble';
    const img = document.createElement('img');
    img.className = 'assist-photo';
    img.src = dataUrl;
    img.alt = name || asstT('Фото', 'Photo');
    const caption = document.createElement('div');
    caption.className = 'assist-note';
    caption.textContent = name || asstT('Фото', 'Photo');
    bubble.appendChild(img);
    bubble.appendChild(caption);
    row.appendChild(bubble);
    asstUi.log.appendChild(row);
    asstUi.log.scrollTop = asstUi.log.scrollHeight;
    asstMsgs.push({ role: 'u', text: asstT('Фото: ', 'Photo: ') + (name || '') });
    if (asstMsgs.length > ASST_MAX) asstMsgs = asstMsgs.slice(-ASST_MAX);
  }

  function asstPhotoResult(text, source) {
    if (!String(text || '').trim()) {
      const html = asstLead(asstT(
        'Фото добавлено, но распознать текст на этом устройстве не получилось.',
        'The photo was added, but text recognition is not available on this device.'
      )) + asstNote(asstT(
        'В приложении для Android распознавание работает на устройстве. На компьютере можно загрузить CSV или ввести данные в таблицу вручную.',
        'In the Android app recognition runs on the device. On a computer you can import CSV or type the data into the table.'
      ));
      return asstResult('', asstSelectedRange(), '', html,
        [asstOpenAction('tables', 'Открыть таблицы', 'Open tables')],
        [asstT('Таблицы', 'Tables'), asstT('Импорт CSV', 'CSV import')]);
    }
    const parsed = asstParsePhoto(text);
    if (!parsed.rows.length) {
      const html = asstLead(asstT(
        'Текст распознан, но суммы в нём не нашлись.',
        'Text was recognized, but no amounts were found.'
      )) + asstNote(asstT(
        'Попробуйте сфотографировать чек ровнее и ближе, чтобы строки и суммы были чётче.',
        'Try photographing the receipt straighter and closer so lines and amounts are clearer.'
      ));
      return asstResult('', asstSelectedRange(), '', html,
        [asstOpenAction('tables', 'Открыть таблицы', 'Open tables')], asstDefaultChips());
    }
    const html = asstLead(asstT(
      'Распознал <strong>' + parsed.rows.length + '</strong> строк на сумму <strong>' + esc(fmtMoney(parsed.total)) + '</strong>.',
      'Recognized <strong>' + parsed.rows.length + '</strong> lines totaling <strong>' + esc(fmtMoney(parsed.total)) + '</strong>.'
    )) + asstList(parsed.rows.slice(0, 5).map((row) => asstRow(row[0], fmtMoney(row[1])))) +
      asstNote(asstT(
        'Распознавание может ошибаться: проверьте названия и суммы перед сохранением.',
        'Recognition can make mistakes: check names and amounts before saving.'
      ));
    const run = function () {
      asstPhotoToSheet(parsed, source);
      setTab('tables');
      toast(asstT('Таблица с фото добавлена', 'Photo table added'), 'success');
    };
    return asstResult('', asstSelectedRange(), '', html,
      [{ label: asstT('Добавить в таблицу', 'Add to table'), run: run }],
      [asstT('Открыть таблицы', 'Open tables'), asstT('Доходы', 'Income')]);
  }

  async function asstHandlePhoto(file) {
    if (!file || asstBusy) return;
    if (!/^image\//.test(String(file.type || ''))) {
      toast(asstT('Выберите изображение', 'Choose an image'), 'error');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      toast(asstT('Фото слишком большое — до 15 МБ', 'The photo is too large — up to 15 MB'), 'error');
      return;
    }
    if (!asstOpenState) asstOpen();
    asstBusy = true;
    asstTyping(true);
    let dataUrl = '';
    try {
      dataUrl = await asstPhotoData(file);
    } catch (err) {
      asstTyping(false);
      asstBusy = false;
      toast(asstT('Не удалось открыть фото', 'Could not open the photo'), 'error');
      return;
    }
    asstPushPhoto(dataUrl, file.name || '');
    asstSave();
    const text = await asstReadPhotoText(dataUrl);
    asstTyping(false);
    asstBusy = false;
    const result = asstPhotoResult(text, file.name || '');
    asstPush('b', result.html, result.actions);
    asstChips(result.chips || asstDefaultChips());
    asstSave();
  }

  let asstVoiceRec = null;
  let asstVoiceOn = false;

  function asstVoiceState(on) {
    asstVoiceOn = !!on;
    if (asstUi && asstUi.voice) {
      asstUi.voice.classList.toggle('is-active', asstVoiceOn);
      asstUi.voice.setAttribute('aria-pressed', asstVoiceOn ? 'true' : 'false');
    }
  }

  function asstVoiceStop() {
    asstVoiceState(false);
    if (asstVoiceRec) {
      try { asstVoiceRec.stop(); } catch (err) { /* ignore */ }
      asstVoiceRec = null;
    }
    if (window.MonetritAndroid && typeof window.MonetritAndroid.stopVoice === 'function') {
      try { window.MonetritAndroid.stopVoice(); } catch (err) { /* ignore */ }
    }
  }

  function asstVoiceAppend(text) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean || !asstUi) return;
    const base = asstUi.input.value.trim();
    asstUi.input.value = (base ? base + ' ' : '') + clean;
    try { asstUi.input.focus(); } catch (err) { /* ignore */ }
  }

  function asstVoiceStart() {
    if (asstVoiceOn) {
      asstVoiceStop();
      return;
    }
    const bridge = window.MonetritAndroid;
    if (bridge && typeof bridge.startVoice === 'function') {
      asstVoiceState(true);
      try {
        bridge.startVoice(LANG === 'en' ? 'en-US' : 'ru-RU');
      } catch (err) {
        asstVoiceState(false);
        toast(asstT('Не удалось включить микрофон', 'Could not start the microphone'), 'error');
      }
      return;
    }
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Speech) {
      toast(asstT(
        'Голосовой ввод не поддерживается этим браузером. Откройте сайт в Chrome или установите приложение.',
        'Voice input is not supported by this browser. Open the site in Chrome or install the app.'
      ), 'error');
      return;
    }
    try {
      const rec = new Speech();
      rec.lang = LANG === 'en' ? 'en-US' : 'ru-RU';
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 1;
      const base = asstUi.input.value.trim();
      rec.onstart = () => asstVoiceState(true);
      rec.onresult = (event) => {
        let text = '';
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          text += event.results[i][0].transcript;
        }
        asstUi.input.value = (base ? base + ' ' : '') + text.trim();
      };
      rec.onerror = (event) => {
        if (event.error !== 'aborted' && event.error !== 'no-speech') {
          toast(asstT('Не удалось распознать голос', 'Could not recognize speech'), 'error');
        }
        asstVoiceState(false);
      };
      rec.onend = () => {
        asstVoiceState(false);
        asstVoiceRec = null;
        try { asstUi.input.focus(); } catch (err) { /* ignore */ }
      };
      asstVoiceRec = rec;
      rec.start();
    } catch (err) {
      asstVoiceState(false);
      toast(asstT('Не удалось включить микрофон', 'Could not start the microphone'), 'error');
    }
  }

  function asstInit() {
    const asstUiLocal = {
      btn: byId('assistBtn'),
      layer: byId('assistLayer'),
      scrim: byId('assistScrim'),
      panel: byId('assistPanel'),
      title: byId('assistTitle'),
      subtitle: byId('assistSubtitle'),
      log: byId('assistLog'),
      chips: byId('assistChips'),
      form: byId('assistForm'),
      input: byId('assistInput'),
      send: byId('assistSend'),
      photo: byId('assistPhoto'),
      photoInput: byId('assistPhotoInput'),
      voice: byId('assistVoice'),
      close: byId('assistClose'),
      clear: byId('assistClear'),
      footNote: byId('assistFootNote'),
      help: byId('assistHelpLink')
    };
    if (!asstUiLocal.btn || !asstUiLocal.layer || !asstUiLocal.log) return;
    asstUi = asstUiLocal;
    asstStaticTexts();
    window.__monetritOcr = function (id, text) {
      const waiter = window.__monetritOcrWaiters && window.__monetritOcrWaiters[id];
      if (typeof waiter === 'function') waiter(text || '');
    };
    window.__monetritVoice = function (text, error) {
      asstVoiceState(false);
      if (error) {
        if (error !== 'aborted') toast(asstT('Не удалось распознать голос', 'Could not recognize speech'), 'error');
        return;
      }
      asstVoiceAppend(text);
    };
    const voiceBridge = window.MonetritAndroid && typeof window.MonetritAndroid.startVoice === 'function';
    const voiceWeb = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    if (asstUi.voice && !voiceBridge && !voiceWeb) asstUi.voice.hidden = true;

    const stored = loadJSON(ASST_KEY, []);
    asstMsgs = Array.isArray(stored)
      ? stored.filter((item) => item && (item.role === 'u' || item.role === 'b') && typeof item.text === 'string')
        .slice(-ASST_MAX)
      : [];
    if (asstMsgs.length) {
      asstMsgs.forEach(asstRenderStored);
    } else {
      asstPush('b', asstWelcomeHtml());
      asstSave();
    }
    asstChips(asstDefaultChips());
    asstUi.log.scrollTop = asstUi.log.scrollHeight;

    asstUi.btn.addEventListener('click', asstToggle);
    asstUi.close.addEventListener('click', () => asstClose(true));
    asstUi.scrim.addEventListener('click', () => asstClose(true));
    asstUi.clear.addEventListener('click', asstClear);
    asstUi.help.addEventListener('click', () => asstAsk(asstT('что ты умеешь', 'what can you do')));
    asstUi.form.addEventListener('submit', (event) => {
      event.preventDefault();
      asstVoiceStop();
      const value = asstUi.input.value;
      asstUi.input.value = '';
      asstAsk(value);
    });
    if (asstUi.photo && asstUi.photoInput) {
      asstUi.photo.addEventListener('click', () => asstUi.photoInput.click());
      asstUi.photoInput.addEventListener('change', () => {
        const file = asstUi.photoInput.files && asstUi.photoInput.files[0];
        asstUi.photoInput.value = '';
        if (file) asstHandlePhoto(file);
      });
    }
    if (asstUi.voice) {
      asstUi.voice.addEventListener('click', asstVoiceStart);
    }

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !asstOpenState) return;
      const active = document.activeElement;
      if (active === document.body || asstUi.panel.contains(active) || active === asstUi.input) {
        event.preventDefault();
        asstClose(true);
      }
    });

    asstUi.panel.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return;
      const items = Array.prototype.slice.call(
        asstUi.panel.querySelectorAll('button:not([disabled]),input:not([disabled]),a[href]')
      ).filter((element) => element.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.MonetritAssist = {
      ask: asstAsk,
      open: asstOpen,
      close: function () { asstClose(true); },
      clear: asstClear
    };
  }

  /* ---------- caps ---------- */
  const CAP_SKIP_TAGS = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1, PRE: 1, SVG: 1 };
  let capObserver = null;

  function capSkipped(node) {
    let el = node.parentElement;
    while (el && el !== document.body) {
      if (CAP_SKIP_TAGS[el.tagName]) return true;
      if (el.isContentEditable) return true;
      if (el.hasAttribute('data-nocap')) return true;
      if (el.classList && el.classList.contains('no-cap')) return true;
      el = el.parentElement;
    }
    return false;
  }

  function capTextNode(node) {
    if (!node || node.nodeType !== 3) return;
    const value = node.nodeValue;
    if (!value) return;
    const match = /^(\s*)([a-zа-яё])/.exec(value);
    if (!match) return;
    if (capSkipped(node)) return;
    node.nodeValue = value.slice(0, match[1].length) + match[2].toUpperCase() + value.slice(match[1].length + 1);
  }

  function capSubtree(root) {
    if (!root) return;
    if (root.nodeType === 3) { capTextNode(root); return; }
    if (root.nodeType !== 1) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let node = walker.nextNode();
    while (node) {
      capTextNode(node);
      node = walker.nextNode();
    }
  }

  function startAutoCapitalize() {
    if (capObserver) return;
    capSubtree(document.body);
    capObserver = new MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i += 1) {
        const mutation = mutations[i];
        if (mutation.type === 'characterData') {
          capTextNode(mutation.target);
          continue;
        }
        for (let j = 0; j < mutation.addedNodes.length; j += 1) {
          const node = mutation.addedNodes[j];
          if (node.nodeType === 3) capTextNode(node);
          else if (node.nodeType === 1) capSubtree(node);
        }
      }
    });
    capObserver.observe(document.body, { subtree: true, childList: true, characterData: true });
  }

  function init() {
    try {
      localStorage.setItem('monetrit.probe', '1');
      localStorage.removeItem('monetrit.probe');
    } catch (err) {
      storageAvailable = false;
    }
    let autoRestored = false;
    try {
      autoRestored = restoreAutoBackup(false);
      localStorage.setItem(VERSION_KEY, String(STATE_VERSION));
    } catch (err) { /* ignore */ }
    try {
      if (navigator.storage && typeof navigator.storage.persist === 'function') {
        navigator.storage.persist().catch(() => {});
      }
    } catch (err) { /* ignore */ }
    loadState();
    LANG = resolveLang();
    document.documentElement.lang = LANG;
    setMonthLocale(LANG);
    applyTheme(state.theme, state.scheme, false);
    initSelectors();
    bindEvents();
    state.conv.from = CURRENCIES[state.currency] ? state.currency : 'RUB';
    state.conv.to = state.conv.from === 'BYN' ? 'USD' : 'BYN';
    if (els.amortDate) els.amortDate.value = todayISO();
    setTab('overview');
    renderAll();
    startAutoCapitalize();
    if (autoRestored) {
      toast(LANG === 'en' ? 'Data restored from automatic backup' : 'Данные восстановлены из автосохранения', 'success');
    }
    if (LANG === 'en') {
      translateTextNodes(document.body);
      startLangObserver();
    }
    syncLangToggle();
    handleRoute();
    startReminderTimer();
    fetchRates(false);
    startRatesAutoRefresh();
    setupPWA();
    window.addEventListener('storage', (event) => {
      if (event.key && event.key.indexOf('monetrit.') !== 0) return;
      if (event.key === BACKUP_KEY || event.key === VERSION_KEY || event.key === ASST_KEY) return;
      loadState();
      applyTheme(state.theme, state.scheme, false);
      renderAll();
      syncInstallUI();
      syncLangToggle();
      if (LANG === 'en') translateTextNodes(document.body);
    });
    asstInit();
    scheduleSplash();
    window.setTimeout(() => {
      const shared = location.hash.indexOf('#p=') === 0;
      if (!shared && !loadJSON(TOUR_KEY, '') && els.publicView.hidden) startTour();
    }, 3800);
    if (!storageAvailable) toast('Браузер не разрешает сохранять данные', 'error');
  }

  init();
})();
