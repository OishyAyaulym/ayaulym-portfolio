export type Lang = 'kz' | 'ru' | 'en';

export const languages: { code: Lang; label: string; short: string }[] = [
  { code: 'kz', label: 'Қазақша', short: 'KZ' },
  { code: 'ru', label: 'Русский', short: 'RU' },
  { code: 'en', label: 'English', short: 'EN' },
];

const en = {
  nav: {
    about: 'About',
    education: 'Education & Experience',
    projects: 'Projects',
    journey: 'My Journey',
    personal: 'Beyond Code',
    contact: 'Contact',
  },
  hero: {
    greeting: "Hello, I'm",
    name: 'Ayaulym Oishy',
    title: '3rd-year Information Systems student at KBTU · AI Engineer Intern',
    bio: 'Passionate about building AI agents, RAG systems, and scalable full-stack web applications.',
    viewProjects: 'View projects',
    getInTouch: 'Get in touch',
    scroll: 'Scroll to explore',
  },
  about: {
    kicker: 'About',
    title: 'A quick introduction',
    p1: "I'm Ayaulym, a 3rd-year Information Systems student at Kazakh-British Technical University with a 3.7 GPA, currently interning as an AI Engineer in the AI Systems Development department at Home Credit Bank.",
    p2: 'My focus is applied AI: agentic systems, retrieval-augmented generation and the backend infrastructure that makes them reliable in production. Outside of studies and work, I learn languages — including Mandarin — and enjoy detective novels and Chinese dramas.',
    stats: {
      gpa: { value: '3.7 / 4.0', label: 'GPA at KBTU' },
      agents: { value: '2+', label: 'AI agents shipped' },
      langs: { value: '4+1', label: 'Languages spoken (+1 learning)' },
    },
  },
  education: {
    kicker: 'Path',
    title: 'Education & Experience',
    edu: 'Education',
    exp: 'Experience',
    items: [
      {
        tag: 'education',
        org: 'Kazakh-British Technical University (KBTU)',
        role: 'BSc in Information Systems',
        period: 'Sept 2024 — May 2028 (expected)',
        points: ['GPA: 3.7', 'Focus on information systems, software engineering and AI.'],
      },
      {
        tag: 'education',
        org: 'EPAM Systems',
        role: 'Frontend Development with AI',
        period: 'Nov 2025 — July 2026',
        points: ['Structured training program combining modern frontend engineering with AI-assisted development.'],
      },
      {
        tag: 'experience',
        org: 'Home Credit Bank',
        role: 'AI Engineer Intern — AI Systems Development Department',
        period: 'June 2026 — August 2026',
        points: [
          'Built Outline Agent, an internal AI assistant for the knowledge base.',
          'Evaluated the Finadvisor AI agent used by bank clients.',
          'Worked with LangGraph, FastAPI and Azure OpenAI.',
        ],
      },
      {
        tag: 'experience',
        org: 'KBTU',
        role: 'Campus Tour Guide',
        period: 'During studies',
        points: ['Guided prospective students and guests around campus, presenting the university and its programs.'],
      },
    ],
  },
  projects: {
    kicker: 'Work',
    title: 'Featured projects',
    subtitle: 'A selection of AI and full-stack projects I have built.',
    techStack: 'Tech stack',
    github: 'GitHub',
    demo: 'Live demo',
    items: [
      {
        name: 'Outline Agent — AI Assistant',
        description:
          'Internal knowledge-base assistant built for Home Credit Bank. Uses an agentic LangGraph pipeline with retrieval over internal documents, served via FastAPI and Azure OpenAI. Achieved a 95% answer pass rate on a benchmark of 106 golden questions.',
        tech: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'Azure OpenAI', 'MCP'],
      },
      {
        name: 'Aiauly — AI Mood Diary',
        description:
          'Multilingual web app that analyzes emotions from diary entries. Built with Streamlit and OpenAI on top of Hugging Face models, with Supabase for storage. Ranked 2nd in a 12-week AI summer program.',
        tech: ['Python', 'Streamlit', 'OpenAI API', 'Hugging Face', 'Supabase'],
      },
      {
        name: 'Named Entity Recognition App',
        description:
          'NLP application for real-time text analysis: detects people, organizations, locations and other entities in text using a BERT-based transformer model served through an interactive interface.',
        tech: ['Python', 'Streamlit', 'Hugging Face Transformers', 'dslim/bert-base-NER'],
      },
    ],
  },
  journey: {
    kicker: 'Vision',
    title: 'My journey & goals for the next 5 years',
    items: [
      {
        title: 'Starting my professional career',
        text: 'Begin working as an AI Engineer in fintech and startups, combining hands-on industry work with my studies at KBTU.',
        when: 'Now — 2027',
      },
      {
        title: 'AI in the financial & tech sector',
        text: 'Develop AI agents for banking and client-facing products, and aim to explore large-scale ecosystems like Kaspi — understanding how national-scale products are built.',
        when: '2027 — 2029',
      },
      {
        title: 'Long-term growth into ML Engineering',
        text: 'Deepen my knowledge in Machine Learning Engineering — model training, evaluation, and production ML systems — and evolve from AI Engineer into an ML Engineer.',
        when: '2029 — 2031',
      },
    ],
  },
  personal: {
    kicker: 'Beyond code',
    title: 'Hobbies & languages',
    langsTitle: 'Languages',
    langs: [
      { name: 'Kazakh', level: 'Native' },
      { name: 'Russian', level: 'Fluent' },
      { name: 'English', level: 'Fluent' },
      { name: 'Korean', level: 'Fluent' },
      { name: 'Mandarin Chinese', level: 'Learning — Boya Chinese' },
    ],
    interestsTitle: 'Interests',
    interests: [
      { name: 'Chinese dramas', desc: 'Following C-drama series and the language and culture around them.' },
      { name: 'Mystery & detective books', desc: 'Reading detective fiction and mystery novels.' },
    ],
  },
  contact: {
    kicker: 'Contact',
    title: "Let's connect",
    subtitle: 'Whether it is an internship, a project, or just a conversation about AI — my inbox is open.',
    form: {
      name: 'Your name',
      namePlaceholder: 'Jane Doe',
      email: 'Email',
      emailPlaceholder: 'jane@example.com',
      message: 'Message',
      messagePlaceholder: 'Hi Ayaulym, I wanted to reach out because...',
      send: 'Send message',
      sending: 'Sending...',
      success: 'Message sent — thank you! I will get back to you soon.',
      error: 'Something went wrong while sending. Please try again or email me directly.',
    },
    orEmailMe: 'Or email me directly at',
    privacyTitle: 'Privacy statement',
    privacy:
      'The information you submit through this form (your name, email, and message) is used only to reply to your inquiry. It is stored securely, never shared with third parties, and never used for marketing. If you would like your data removed, just ask at aaulymojsy@gmail.com.',
  },
  footer: {
    built: 'Designed & built by Ayaulym Oishy',
    rights: '© {year} Ayaulym Oishy. All rights reserved.',
  },
};

type Dict = typeof en;

const ru: Dict = {
  nav: {
    about: 'Обо мне',
    education: 'Образование и опыт',
    projects: 'Проекты',
    journey: 'Мой путь',
    personal: 'Личное',
    contact: 'Контакты',
  },
  hero: {
    greeting: 'Привет, я',
    name: 'Ойшы Аяулым',
    title: 'Студентка 3 курса «Информационные системы» в КБТУ · Стажёр AI-инженер',
    bio: 'Увлекаюсь разработкой AI-агентов, RAG-систем и масштабируемых full-stack веб-приложений.',
    viewProjects: 'Смотреть проекты',
    getInTouch: 'Связаться',
    scroll: 'Прокрутите вниз',
  },
  about: {
    kicker: 'Обо мне',
    title: 'Коротко о главном',
    p1: 'Я Аяулым, студентка 3 курса специальности «Информационные системы» в Казахстанско-Британском Техническом Университете (средний балл 3.7), сейчас стажируюсь как AI-инженер в отделе разработки AI-систем Home Credit Bank.',
    p2: 'Мой фокус — прикладной ИИ: агентные системы, retrieval-augmented generation и backend-инфраструктура, которая делает их надёжными в продакшене. Помимо учёбы и работы, я изучаю языки — включая китайский — и люблю детективы и китайские дорамы.',
    stats: {
      gpa: { value: '3.7 / 4.0', label: 'Средний балл в КБТУ' },
      agents: { value: '2+', label: 'AI-агентов создано' },
      langs: { value: '4+1', label: 'Языков (+1 в процессе)' },
    },
  },
  education: {
    kicker: 'Путь',
    title: 'Образование и опыт',
    edu: 'Образование',
    exp: 'Опыт',
    items: [
      {
        tag: 'education',
        org: 'Казахстанско-Британский Технический Университет (КБТУ)',
        role: 'Бакалавриат «Информационные системы»',
        period: 'Сентябрь 2024 — май 2028 (ожидается)',
        points: ['Средний балл: 3.7', 'Фокус на информационных системах, разработке ПО и ИИ.'],
      },
      {
        tag: 'education',
        org: 'EPAM Systems',
        role: 'Frontend Development with AI',
        period: 'Ноябрь 2025 — июль 2026',
        points: ['Структурированная программа обучения: современная frontend-разработка с применением ИИ.'],
      },
      {
        tag: 'experience',
        org: 'Home Credit Bank',
        role: 'Стажёр AI-инженер — отдел разработки AI-систем',
        period: 'Июнь 2026 — август 2026',
        points: [
          'Создала Outline Agent — внутреннего AI-ассистента для базы знаний.',
          'Проводила оценку AI-агента Finadvisor для клиентов банка.',
          'Работала с LangGraph, FastAPI и Azure OpenAI.',
        ],
      },
      {
        tag: 'experience',
        org: 'КБТУ',
        role: 'Гид по кампусу',
        period: 'Во время учёбы',
        points: ['Проводила экскурсии для абитуриентов и гостей, представляя университет и его программы.'],
      },
    ],
  },
  projects: {
    kicker: 'Проекты',
    title: 'Избранные проекты',
    subtitle: 'Подборка AI- и full-stack проектов, которые я создала.',
    techStack: 'Технологии',
    github: 'GitHub',
    demo: 'Демо',
    items: [
      {
        name: 'Outline Agent — AI-ассистент',
        description:
          'Внутренний ассистент для базы знаний Home Credit Bank. Агентный пайплайн на LangGraph с поиском по внутренним документам, FastAPI и Azure OpenAI. Достиг 95% точности ответов на бенчмарке из 106 эталонных вопросов.',
        tech: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'Azure OpenAI', 'MCP'],
      },
      {
        name: 'Aiauly — AI-дневник настроения',
        description:
          'Мультиязычное веб-приложение, анализирующее эмоции в записях дневника. Streamlit и OpenAI поверх моделей Hugging Face, хранение в Supabase. 2-е место в 12-недельной летней AI-программе.',
        tech: ['Python', 'Streamlit', 'OpenAI API', 'Hugging Face', 'Supabase'],
      },
      {
        name: 'Приложение NER (Named Entity Recognition)',
        description:
          'NLP-приложение для анализа текста в реальном времени: находит имена людей, организации, локации и другие сущности с помощью BERT-модели, оформленной в интерактивный интерфейс.',
        tech: ['Python', 'Streamlit', 'Hugging Face Transformers', 'dslim/bert-base-NER'],
      },
    ],
  },
  journey: {
    kicker: 'Видение',
    title: 'Мой путь и цели на ближайшие 5 лет',
    items: [
      {
        title: 'Начало профессиональной карьеры',
        text: 'Начать карьеру AI-инженера в финтехе и стартапах, совмещая работу с учёбой в КБТУ.',
        when: 'Сейчас — 2027',
      },
      {
        title: 'ИИ в финансовом и технологическом секторе',
        text: 'Разрабатывать AI-агентов для банковских и клиентских продуктов, стремясь к масштабным экосистемам уровня Kaspi — понять, как создаются продукты национального масштаба.',
        when: '2027 — 2029',
      },
      {
        title: 'Рост в сторону ML-инженерии',
        text: 'Углублять знания в Machine Learning Engineering — обучение моделей, оценка, продакшн ML-системы — и вырасти из AI-инженера в ML-инженера.',
        when: '2029 — 2031',
      },
    ],
  },
  personal: {
    kicker: 'Личное',
    title: 'Хобби и языки',
    langsTitle: 'Языки',
    langs: [
      { name: 'Казахский', level: 'Родной' },
      { name: 'Русский', level: 'Свободно' },
      { name: 'Английский', level: 'Свободно' },
      { name: 'Корейский', level: 'Свободно' },
      { name: 'Китайский (путунхуа)', level: 'Изучаю — Boya Chinese' },
    ],
    interestsTitle: 'Интересы',
    interests: [
      { name: 'Китайские дорамы', desc: 'Смотрю дорамы и изучаю язык и культуру через них.' },
      { name: 'Детективы и мистика', desc: 'Читаю детективную литературу и мистические романы.' },
    ],
  },
  contact: {
    kicker: 'Контакты',
    title: 'Давайте пообщаемся',
    subtitle: 'Стажировка, проект или просто разговор об ИИ — мой почтовый ящик открыт.',
    form: {
      name: 'Ваше имя',
      namePlaceholder: 'Айгүл Смагулова',
      email: 'Email',
      emailPlaceholder: 'you@example.com',
      message: 'Сообщение',
      messagePlaceholder: 'Привет, Аяулым! Пишу, потому что...',
      send: 'Отправить',
      sending: 'Отправка...',
      success: 'Сообщение отправлено — спасибо! Я отвечу вам в ближайшее время.',
      error: 'Не удалось отправить сообщение. Попробуйте ещё раз или напишите мне напрямую.',
    },
    orEmailMe: 'Или напишите мне напрямую:',
    privacyTitle: 'Политика конфиденциальности',
    privacy:
      'Данные, которые вы отправляете через эту форму (имя, email и сообщение), используются только для ответа на ваш запрос. Они хранятся безопасно, не передаются третьим лицам и не используются в маркетинговых целях. Если вы хотите удалить свои данные, напишите на aaulymojsy@gmail.com.',
  },
  footer: {
    built: 'Дизайн и разработка — Аяулым Ойшы',
    rights: '© {year} Ойшы Аяулым. Все права защищены.',
  },
};

const kz: Dict = {
  nav: {
    about: 'Мен турімде',
    education: 'Білім және тәжірибе',
    projects: 'Жобалар',
    journey: 'Менің жолым',
    personal: 'Жеке',
    contact: 'Байланыс',
  },
  hero: {
    greeting: 'Сәлеметсіз бе, мен',
    name: 'Ойшы Аяулым',
    title: 'ҚБТУ-дің «Ақпараттық жүйелер» 3-курс студенті · AI-инженер стажері',
    bio: 'AI-агенттер, RAG жүйелері және масштабталатын full-stack веб-қосымшалар жасауға қызығушылық танытамын.',
    viewProjects: 'Жобаларды көру',
    getInTouch: 'Байланысу',
    scroll: 'Төмен қайтырыңыз',
  },
  about: {
    kicker: 'Мен турімде',
    title: 'Қысқаша таныстыру',
    p1: 'Мен Аяулым — Қазақ-Британ Техникалық Университетінің (ҚБТУ) «Ақпараттық жүйелер» мамандығының 3-курс студентімін (жалпы орташа баға — 3.7), қазір Home Credit Bank-тің AI-жүйелерді дамыту бөлімінде AI-инженер стажері болып жұмыс істеймін.',
    p2: 'Менің бағытым — қолданбалы жасанды интеллект: агенттік жүйелер, RAG технологиясы және оларды өндірісте сенімді ететін backend-инфрақұрылым. Оқу мен жұмыстан тыс, мен тілдер үйренемін — қытай тілін де — және детектив романдар мен қытай дорамаларын жақсы көремін.',
    stats: {
      gpa: { value: '3.7 / 4.0', label: 'ҚБТУ-дегі GPA' },
      agents: { value: '2+', label: 'Жасалған AI-агенттер' },
      langs: { value: '4+1', label: 'Тілдер (+1 үйренуде)' },
    },
  },
  education: {
    kicker: 'Жол',
    title: 'Білім және тәжірибе',
    edu: 'Білім',
    exp: 'Тәжірибе',
    items: [
      {
        tag: 'education',
        org: 'Қазақ-Британ Техникалық Университеті (ҚБТУ)',
        role: '«Ақпараттық жүйелер» бакалавриаты',
        period: '2024 ж. қыркүйек — 2028 ж. мамыр (күтіледі)',
        points: ['GPA: 3.7', 'Ақпараттық жүйелер, бағдарламалық қамтама және ЖИ-ге назар аудару.'],
      },
      {
        tag: 'education',
        org: 'EPAM Systems',
        role: 'Frontend Development with AI',
        period: '2025 ж. қараша — 2026 ж. шілде',
        points: ['Заманауи frontend-әзірлеу мен ЖИ-ді біріктірген бағдарламалық оқыту.'],
      },
      {
        tag: 'experience',
        org: 'Home Credit Bank',
        role: 'AI-инженер стажері — AI-жүйелерді дамыту бөлімі',
        period: '2026 ж. маусым — 2026 ж. тамыз',
        points: [
          'Білім қоры үшін Outline Agent ішкі AI-көмекшісін жасадым.',
          'Банк клиенттері үшін Finadvisor AI-агентін бағаладым.',
          'LangGraph, FastAPI және Azure OpenAI-мен жұмыс істедім.',
        ],
      },
      {
        tag: 'experience',
        org: 'ҚБТУ',
        role: 'Кампус экскурсоводы',
        period: 'Оқу кезінде',
        points: ['ҰБТ түлектері мен қонақтарға кампус бойынша экскурсия жүргізіп, университет пен бағдарламаларын таныстырдым.'],
      },
    ],
  },
  projects: {
    kicker: 'Жобалар',
    title: 'Таңдаулы жобалар',
    subtitle: 'Мен жасаған AI және full-stack жобаларының таңдауы.',
    techStack: 'Технологиялар',
    github: 'GitHub',
    demo: 'Демо',
    items: [
      {
        name: 'Outline Agent — AI-көмекші',
        description:
          'Home Credit Bank үшін жасалған ішкі білім қоры көмекшісі. Ішкі құжаттар бойынша іздеу жасайтын LangGraph агенттік пайплайны, FastAPI және Azure OpenAI. 106 эталондық сұрақтан 95% дұрыс жауап деңгейіне қол жеткізді.',
        tech: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'Azure OpenAI', 'MCP'],
      },
      {
        name: 'Aiauly — AI көңіл-күй күнделігі',
        description:
          'Күнделік жазбаларындағы эмоцияларды талдайтын көптілді веб-қосымша. Streamlit пен OpenAI, Hugging Face модельдері және Supabase қоймасы негізінде. 12 апталық жазғы AI-бағдарламасында 2-орын алды.',
        tech: ['Python', 'Streamlit', 'OpenAI API', 'Hugging Face', 'Supabase'],
      },
      {
        name: 'NER (Named Entity Recognition) қосымшасы',
        description:
          'Мәтінді нақты уақытта талдайтын NLP-қосымша: BERT-модель арқылы адам атын, ұйымды, орынды және басқа да нысандарды анықтайды.',
        tech: ['Python', 'Streamlit', 'Hugging Face Transformers', 'dslim/bert-base-NER'],
      },
    ],
  },
  journey: {
    kicker: 'Көзқарас',
    title: 'Менің жолым және алдағы 5 жылдағы мақсаттарым',
    items: [
      {
        title: 'Кәсіби мансаптың бастауы',
        text: 'Финтех пен стартаптарда AI-инженер болып жұмыс бастау, жұмысты ҚБТУ-дегі оқумен үйлестіру.',
        when: 'Қазір — 2027',
      },
      {
        title: 'Қаржы және технология секторындағы ЖИ',
        text: 'Банк пен клиент өнімдері үшін AI-агенттер жасау және Kaspi сияқты ірі экожүйелерді зерттеуге ұмтылу — ұлттық масштабтағы өнімдердің қалай жасалатынын түсіну.',
        when: '2027 — 2029',
      },
      {
        title: 'ML-инженерияға қарай өсу',
        text: 'Machine Learning Engineering саласындағы білімімді тереңдету — модель оқыту, бағалау, өндірістік ML-жүйелер — және AI-инженерден ML-инженер болуға ұмтылу.',
        when: '2029 — 2031',
      },
    ],
  },
  personal: {
    kicker: 'Жеке',
    title: 'Хобби мен тілдер',
    langsTitle: 'Тілдер',
    langs: [
      { name: 'Қазақша', level: 'Ана тілі' },
      { name: 'Орысша', level: 'Еркін' },
      { name: 'Ағылшынша', level: 'Еркін' },
      { name: 'Корейше', level: 'Еркін' },
      { name: 'Қытайша (путунхуа)', level: 'Үйренуде — Boya Chinese' },
    ],
    interestsTitle: 'Қызығушылықтар',
    interests: [
      { name: 'Қытай дорамалары', desc: 'Дорамалар көріп, олар арқылы тіл мен мәдениетті үйренемін.' },
      { name: 'Детектив және жұмбақ кітаптар', desc: 'Детектив әдебиеті мен жұмбақ романдар оқимын.' },
    ],
  },
  contact: {
    kicker: 'Байланыс',
    title: 'Келейік',
    subtitle: 'Стажировка, жоба немесе ЖИ туралы әңгіме — поштам әрқашан ашық.',
    form: {
      name: 'Сіздің атыңыз',
      namePlaceholder: 'Айгүл Смағұлова',
      email: 'Email',
      emailPlaceholder: 'you@example.kz',
      message: 'Хабарлама',
      messagePlaceholder: 'Сәлем, Аяулым! Жазып отырмын, себебі...',
      send: 'Хабарлама жіберу',
      sending: 'Жіберілуде...',
      success: 'Хабарлама жіберілді — рақмет! Жақында жауап беремін.',
      error: 'Хабарлама жіберілмеді. Қайталап көріңіз немесе тікелей жазып жіберіңіз.',
    },
    orEmailMe: 'Немесе тікелей жазыңыз:',
    privacyTitle: 'Құпиялық туралы мәлімдеме',
    privacy:
      'Осы форма арқылы жіберілген ақпарат (атыңыз, email және хабарлама) тек сіздің сұраңызға жауап беру үшін қолданылады. Ол қауіпсіз сақталады, үшінші тараптармен ешқашан бөліспейді және маркетингке пайдаланылмайды. Деректеріңізді өшіруді қаласаңыз, aaulymojsy@gmail.com мекенжайына жазыңыз.',
  },
  footer: {
    built: 'Дизайн және әзірлеу — Аяулым Ойшы',
    rights: '© {year} Ойшы Аяулым. Барлық құқықтар қорғалған.',
  },
};

export const translations: Record<Lang, Dict> = { en, ru, kz };
export type { Dict };
