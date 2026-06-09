import { 
  GradeCriterion, 
  Question, 
  ForumPost, 
  CriteriaProposal, 
  Company, 
  CompanyReview, 
  Vacancy, 
  UserProfile 
} from './types';

export const INITIAL_USER: UserProfile = {
  id: 'usr_1',
  name: 'Николай Волков',
  email: 'n.volkov@unrealdev.ru',
  role: 'developer',
  unrealExperienceYears: 4,
  grade: 'Middle',
  bio: 'Разработчик игрового процесса на Unreal Engine с опытом программирования на C++ и Blueprints. Занимаюсь оптимизацией логики, интеграцией систем ИИ и мультиплеером в шутерах.',
  technologies: ['C++', 'Blueprints', 'Unreal Insights', 'Multiplayer Replication', 'Behavior Trees', 'Git'],
  skills: {
    cpp: 75,
    blueprints: 85,
    multiplayer: 60,
    optimization: 55,
    rendering: 40,
    gameplaySystems: 80
  }
};

export const MOCK_COMPANY_USER: UserProfile = {
  id: 'usr_2',
  name: 'Елена Смирнова',
  email: 'hr@cyberstudio.games',
  role: 'employer',
  bio: 'HR-директор CyberStudio Games. Мы делаем кроссплатформенные Action-RPG на Unreal Engine 5.',
  technologies: ['Recruiting', 'Unreal Engine Market Knowledge', 'Team Building']
};

export const MOCK_ADMIN_USER: UserProfile = {
  id: 'usr_3',
  name: 'Алексей Иванов',
  email: 'admin@unreal-prof-union.ru',
  role: 'admin',
  bio: 'Главный координатор UnrealProfUnion, модератор критериев грейдинга.'
};

export const GRADE_CRITERIA_DATA: GradeCriterion[] = [
  // JUNIOR
  {
    id: 'crit_jun_1',
    title: 'Основы C++ для Unreal Engine',
    level: 'Junior',
    category: 'Language',
    description: 'Базовое владение синтаксисом C++ и макросами Unreal Engine.',
    details: [
      'Понимание типов данных, указателей и ссылок C++',
      'Знание макросов UPROPERTY, UFUNCTION, UCLASS, USTRUCT',
      'Умение создавать новые C++ классы, наследуемые от Actor и Character',
      'Базовое понимание жизненного цикла AActor (BeginPlay, Tick, EndPlay)'
    ]
  },
  {
    id: 'crit_jun_2',
    title: 'Blueprints Visual Scripting',
    level: 'Junior',
    category: 'Core',
    description: 'Создание логики на визуальном скриптовании.',
    details: [
      'Работа с переменными, функциями, макросами и событиями (Events)',
      'Знание разницы между Cast To, Interfaces и Event Dispatchers',
      'Создание базовой UI верстки в UMG (Widget Blueprint)',
      'Соблюдение базовой гигиены графа (выравнивание, отсутствие переплетенных связей)'
    ]
  },
  {
    id: 'crit_jun_3',
    title: 'Работа с системой контроля версий (Git)',
    level: 'Junior',
    category: 'Tools',
    description: 'Базовая работа с Git в контексте бинарных файлов UE.',
    details: [
      'Уверенное использование git pull, push, fetch, merge',
      'Понимание работы с .gitattributes для LFS (Large File Storage)',
      'Умение переключать ветки и разрешать конфликты в текстовых файлах и скриптах C++',
      'Знание процесса блокировки ассетов (Asset Locking)'
    ]
  },

  // MIDDLE
  {
    id: 'crit_mid_1',
    title: 'Сетевое взаимодействие и Репликация',
    level: 'Middle',
    category: 'Core',
    description: 'Создание мультиплеерных механик в клиент-серверной архитектуре.',
    details: [
      'Понимание ролей репликации (Role / RemoteRole, Netmode)',
      'Умение использовать RPC (Server, Client, NetMulticast)',
      'Репликация переменных (Replicated, ReplicatedUsing с OnRep-функциями)',
      'Правильная обработка лагов и базовая предсказательная логика движения (Movement Component)'
    ]
  },
  {
    id: 'crit_mid_2',
    title: 'Архитектурные концепции и Паттерны UE',
    level: 'Middle',
    category: 'Architecture',
    description: 'Проектирование чистой, масштабируемой структуры игры.',
    details: [
      'Четкое разделение ответственности: GameMode, GameState, PlayerController, PlayerState, Character',
      'Использование Unreal Developer Subsystems (GameInstance, LocalPlayer, Engine и др.)',
      'Связывание C++ и Blueprints (написание базового функционала в C++ с расширением в BP)',
      'Использование ассетов данных (UPrimaryDataAsset, UDataAsset)'
    ]
  },
  {
    id: 'crit_mid_3',
    title: 'Код-Ревью и Написание тестов',
    level: 'Middle',
    category: 'Teamwork',
    description: 'Контроль качества кода и стабильности решения.',
    details: [
      'Проведение конструктивного ревью для младших разработчиков',
      'Опыт написания автоматических тестов с помощью Unreal Automation Framework',
      'Знание стандартов оформления кода Epic Games Coding Standard',
      'Умение находить дублирование логики и неэффективные касты в чертежах'
    ]
  },

  // SENIOR
  {
    id: 'crit_sen_1',
    title: 'Управление памятью и Оптимизация производительности',
    level: 'Senior',
    category: 'Tools',
    description: 'Исправление утечек памяти и повышение FPS.',
    details: [
      'Углубленный анализ производительности систем через Unreal Insights (CPU, GPU, Asset Loading)',
      'Работа со сборщиком мусора (Garbage Collector), предотвращение жестких ссылок через TWeakObjectPtr/TSoftObjectPtr',
      'Профилирование отрисовки через RenderDoc/Stat commands (Draw Calls, Fillrate, Shader Complexity)',
      'Оптимизация физических запросов, коллизий и частоты тиков (Tick Interval, Actor Pooling)'
    ]
  },
  {
    id: 'crit_sen_2',
    title: 'Разработка модульных систем ИИ и игровых плагинов',
    level: 'Senior',
    category: 'Architecture',
    description: 'Создание сложных независимых подсистем.',
    details: [
      'Проектирование поведения ИИ с помощью Behavior Trees, Blackboard и EQS (Environment Query System)',
      'Использование Game Features и Modular Gameplay для создания подключаемых независимо дополнений',
      'Кастомизация редактора: написание скриптов автоматизации, создание Editor Utility Widgets или собственных модулей расширения',
      'Знание принципов Gameplay Ability System (GAS) — Gameplay Abilities, Effects, Attributes'
    ]
  },
  {
    id: 'crit_sen_3',
    title: 'Наставничество и Технические стандарты',
    level: 'Senior',
    category: 'Teamwork',
    description: 'Повышение квалификации команды и стандартизация процессов разработки.',
    details: [
      'Техническое наставничество над Junior и Middle специалистами',
      'Внедрение стандартов непрерывной интеграции (CI/CD) сборки проектов на UE',
      'Настройка пайплайнов работы с ассетами, автоматическая проверка валидности чертежей',
      'Принятие сложных архитектурных решений на стыке C++, плагинов сторонних сервисов и ядра UE'
    ]
  },

  // LEAD
  {
    id: 'crit_lead_1',
    title: 'Техническое лидерство и Управление тех-долгом',
    level: 'Lead',
    category: 'Teamwork',
    description: 'Стратегическое планирование разработки и руководство подразделением.',
    details: [
      'Принятие финальных решений по выбору технологического стека и сторонних плагинов',
      'Управление техническим долгом, планирование рефакторинга крупных модулей',
      'Оценка трудозатрат на реализацию крупных игровых фич, декомпозиция задач архитектурного уровня',
      'Выстраивание горизонтальных технических коммуникаций внутри студии'
    ]
  },
  {
    id: 'crit_lead_2',
    title: 'Проектирование инфраструктуры проектов',
    level: 'Lead',
    category: 'Architecture',
    description: 'Инфраструктура производства игр мирового уровня.',
    details: [
      'Выстраивание надежного процесса сборки билдов (BuildGraph, UnrealBuildTool, RunUAT)',
      'Разработка кроссплатформенной стратегии (PC, Консоли, Мобильные) и организация пайплайна оптимизации под разные ТТХ',
      'Управление инфраструктурой выделенных серверов, интеграции с сервисами матчмейкинга (EOS, PlayFab)',
      'Стратегическое планирование миграции на новые версии движка (например, с UE4 на UE5)'
    ]
  }
];

export const MOCK_QUESTIONS: Question[] = [
  {
    id: 'q1',
    text: 'Какое ключевое различие между TSoftObjectPtr и стандартным жестким указателем UObject* в Unreal Engine?',
    category: 'rendering',
    level: 'Middle',
    options: [
      { key: 'A', text: 'TSoftObjectPtr увеличивает скорость выполнения операций с плавающей точкой.', description: 'Неверно, это не связано с математикой.' },
      { key: 'B', text: 'TSoftObjectPtr — слабый указатель, хранящий строковый путь к ассету, предотвращая его преждевременную автоматическую загрузку в память.', description: 'Верно. Превращает жесткую ссылку в мягкую для управления асинхронной загрузкой.' },
      { key: 'C', text: 'TSoftObjectPtr может использоваться только в UI виджетах и запрещен в C++ коде.', description: 'Неверно, он активно используется в C++.' },
      { key: 'D', text: 'TSoftObjectPtr автоматически реплицирует объект по сети.', description: 'Неверно, к репликации это отношения не имеет.' }
    ],
    correctAnswer: 'B',
    points: 15,
    explanation: 'Жесткие указатели (UObject*) вызывают загрузку связанных ассетов в память сразу при загрузке ссылающегося на них родительского объекта. TSoftObjectPtr хранит строковую ссылку (FSoftObjectPath) и позволяет загрузить ассет асинхронно через StreamableManager только когда он действительно нужен.'
  },
  {
    id: 'q2',
    text: 'Какая сетевая функция (RPC) должна вызываться на клиенте, чтобы выполнить логику на сервере с авторитарным подтверждением?',
    category: 'multiplayer',
    level: 'Junior',
    options: [
      { key: 'A', text: 'NetMulticast', description: 'Рассылает сообщение от сервера всем подключенным клиентам.' },
      { key: 'B', text: 'Client', description: 'Вызывает выполнение на конкретном клиенте с сервера.' },
      { key: 'C', text: 'Server', description: 'Правильно. RPC типа Server вызывается на клиенте, а выполняется на сервере.' },
      { key: 'D', text: 'ReliableOnRep', description: 'Такого сетевого RPC не существует.' }
    ],
    correctAnswer: 'C',
    points: 10,
    explanation: 'RPC с маркером "Server" используется клиентами для инициации действий на сервере, например, заявка на покупку предмета, нанесение урона, прыжок. Для отправки RPC объект должен принадлежать вызывающему клиенту (иметь Owner).'
  },
  {
    id: 'q3',
    text: 'Вы заметили падение частоты кадров. Инструмент "Unreal Insights" показал, что поток GameThread заблокирован задачей "FFramePeformer", а в логе полно сообщений о тяжелых кастах внутри Tick(). Ваш план оптимизации:',
    category: 'optimization',
    level: 'Middle',
    options: [
      { key: 'A', text: 'Заменить C++ логику на Blueprints, чтобы движок оптимизировал вызовы за счет виртуальной машины.', description: 'Виртуальная машина Blueprints работает медленнее, чем нативный C++.' },
      { key: 'B', text: 'Убрать логику из Tick(), заменив её на Event-driven (событийную) архитектуру через таймеры и Event Dispatchers, а тяжелые касты в тике заменить сохранением стабильного указателя на объект при инициализации.', description: 'Отличный план! Событийная модель кардинально разгружает процессоры.' },
      { key: 'C', text: 'Перенести отрисовку всей геометрии на CPU, чтобы освободить видеокарту.', description: 'Это парализует GameThread и снизит частоту кадров еще больше.' },
      { key: 'D', text: 'Увеличить частоту Garbage Collector в настройках проекта.', description: 'Частый запуск сборщика мусора вызовет более частые микрофризы.' }
    ],
    correctAnswer: 'B',
    points: 20,
    explanation: 'Постоянный вызов "Cast" каждый кадр в методе Tick() крайне неэффективен. Кэширование ссылок в BeginPlay и полный отказ от ежекадрового опроса в пользу подписки на события (Event-driven) — классическое и наиболее эффективное решение проблем производительности GameThread.'
  },
  {
    id: 'q4',
    text: 'Как правильно зарегистрировать глобальный системный менеджер игрового процесса на Unreal Engine 5, который должен существовать в одном экземпляре на протяжении всего времени работы запущенной игры?',
    category: 'cpp',
    level: 'Middle',
    options: [
      { key: 'A', text: 'Унаследовать класс от UGameInstanceSubsystem.', description: 'Правильно. Подсистемы этого типа живут на протяжении всего цикла работы приложения.' },
      { key: 'B', text: 'Создать Singleton-класс С++ с приватным конструктором и вызывать его через статический метод.', description: 'В UE это ломает GC и механизм перезапуска пирога (PIE).' },
      { key: 'C', text: 'Унаследовать свой менеджер от ALevelScriptActor.', description: 'Действует только в пределах загруженной карты/уровня.' },
      { key: 'D', text: 'Описать его как структуру USTRUCT(BlueprintType) внутри PlayerState.', description: 'Ошибочно, PlayerState пересоздается при смерти персонажа и смене карт.' }
    ],
    correctAnswer: 'A',
    points: 15,
    explanation: 'UGameInstanceSubsystem автоматически инициализируется при запуске GameInstance, имеет предсказуемый жизненный цикл, поддерживается сборщиком мусора Unreal Engine и легко доступен как в C++, так и в Blueprints без написания сложных синглтонов.'
  },
  {
    id: 'q5',
    text: 'Что произойдет, если в мультиплеерной игре изменить переменную Actor на клиенте, не помеченную для репликации со стороны сервера?',
    category: 'multiplayer',
    level: 'Junior',
    options: [
      { key: 'A', text: 'Сервер мгновенно обновит свое состояние у этого актора.', description: 'Сетевой клиент в Unreal не авторитарен над сервером.' },
      { key: 'B', text: 'Изменение произойдет локально только для этого клиента, а сервер и другие игроки не узнают о нем.', description: 'Верно. Изменение останется чисто локальной визуальной или логической аномалией.' },
      { key: 'C', text: 'Движок вызовет критическую ошибку десинхронизации (Crash).', description: 'Крэша не будет, это стандартное штатное поведение.' },
      { key: 'D', text: 'Всех игроков дисконнектит из сессии.', description: 'Нет, это просто локальное несоответствие.' }
    ],
    correctAnswer: 'B',
    points: 10,
    explanation: 'Unreal Engine работает по сервер-авторитарной схеме. Изменения, выполненные клиентом локально, не передаются "наверх" на сервер автоматически. Для репликации состояние должно изменяться на сервере и спускаться клиентам.'
  },
  {
    id: 'q6',
    text: 'Какая технология в Unreal Engine 5 позволяет динамически перестраивать детализацию высокополигональной геометрии (миллионы треугольников) в реальном времени без запекания традиционных уровней детализации (LODs)?',
    category: 'rendering',
    level: 'Junior',
    options: [
      { key: 'A', text: 'Lumen', description: 'Lumen отвечает за глобальное освещение и отражения.' },
      { key: 'B', text: 'Nanite', description: 'Да, Nanite — виртуализированная геометрия, революционизирующая импорт ассетов высокого разрешения.' },
      { key: 'C', text: 'Chaos Physics', description: 'Chaos — это система разрушений и физики.' },
      { key: 'D', text: 'World Partition', description: 'World Partition отвечает за динамическую подгрузку открытых миров.' }
    ],
    correctAnswer: 'B',
    points: 10,
    explanation: 'Nanite использует инновационный формат сжатия и рендеринга микрополигональных кластеров, избавляя 3D-художников от необходимости вручную делать низкополигональные модели и запекать карты нормалей.'
  },
  {
    id: 'q7',
    text: 'Вы проектируете систему способностей (Gameplay Ability System). Игровой эффект должен повышать здоровье персонажа с течением времени каждую секунду на протяжении 10 секунд. Какой тип Duration policy вы выберете для GameplayEffect?',
    category: 'cpp',
    level: 'Senior',
    options: [
      { key: 'A', text: 'Instant', description: 'Используется для мгновенного изменения базовых значений (например, одноразовое падение здоровья).' },
      { key: 'B', text: 'Infinite', description: 'Действует вечно, пока эффект не снимут вручную.' },
      { key: 'C', text: 'Has Duration (с периодом Period = 1.0)', description: 'Абсолютно верно. Он будет активен заданное время и повторно запускать модификаторы каждый период.' },
      { key: 'D', text: 'Executions Only', description: 'Такого типа политики длительности в GAS нет.' }
    ],
    correctAnswer: 'C',
    points: 25,
    explanation: 'Настройка "Has Duration" задает время жизни эффекта. Параметр "Period" определяет частоту срабатывания эффекта. Сочетание Has Duration = 10.0 и Period = 1.0 идеально решает задачу периодического исцеления (Heal Over Time).'
  },
  {
    id: 'q8',
    text: 'Какой инструмент в составе Unreal Engine используется для сборки, упаковки, архивации и развертывания проекта на целевые платформы из командной строки в пайплайнах непрерывной интеграции (CI/CD)?',
    category: 'optimization',
    level: 'Senior',
    options: [
      { key: 'A', text: 'Unreal Header Tool (UHT)', description: 'Анализирует заголовочные файлы C++ и генерирует метаданные для рефлексии.' },
      { key: 'B', text: 'RunUAT (Unreal Automation Tool)', description: 'Верно. Главная утилита командной строки для контроля жизненного цикла билдов.' },
      { key: 'C', text: 'Epic Games Launcher', description: 'Это клиентский лаунчер для дистрибуции игр и ассетов магазина.' },
      { key: 'D', text: 'UnrealBuildTool (UBT)', description: 'UBT компилирует С++ исходники, но сам процесс деплоя и упаковки координируется RunUAT.' }
    ],
    correctAnswer: 'B',
    points: 25,
    explanation: 'RunUAT координирует скрипты развертывания (AutomationScripts). Именно через него запускается BuildCookRun для компиляции С++, кукинга ассетов под платформы, сборки исполняемых файлов (пакетирования).'
  }
];

export const FORUM_POSTS_DATA: ForumPost[] = [
  {
    id: 'post_1',
    title: 'Полное руководство по оптимизации вызовов отрисовки (Draw Calls) в UE 5.4',
    content: 'Привет, коллеги! Столкнулся с просадкой из-за Draw Calls на мобильных устройствах и слабых ПК. Использовал RenderDoc и инструмент GPU Visualizer в Unreal. В этой статье делюсь пошаговым руководством по агрегации шейдеров, правильной настройке Instance Static Meshes (ISM / HISM) и использованию новых фич Auto-instancing во внутреннем рендерере RDG. Надеюсь, это сэкономит вам десятки часов!',
    authorName: 'Александр Громов',
    authorEmail: 'gromov@vfxart.ru',
    authorRole: 'developer',
    category: 'Technical_Optimization',
    createdAt: '2026-06-01T10:00:00Z',
    commentsCount: 3,
    likes: 42,
    likedBy: ['n.volkov@unrealdev.ru'],
    views: 312,
    type: 'article',
    tags: ['Optimization', 'Mobile', 'GPU', 'UE5']
  },
  {
    id: 'post_2',
    title: 'Почему мы отказались от чистых Блупринтов в мультиплеере крупного шутера',
    content: 'Хочу поднять дискуссионный вопрос. Начали проект 2 года назад, прототипировали на Blueprints. Все было супер, пока пинг в тестах не перевалил за 100мс. Обнаружилось, что сериализация массивов в BP NetMulticast RPC создавала огромный оверхед, плюс сложная сетевая физика на чертежах работала непредсказуемо. Перевели ключевую репликационную логику на C++ структуры и применили TSharedPtr для оптимизации памяти. Давайте обсудим, у кого какой опыт миграции?',
    authorName: 'Николай Волков',
    authorEmail: 'n.volkov@unrealdev.ru',
    authorRole: 'developer',
    category: 'Programming_Multiplayer',
    createdAt: '2026-06-04T15:30:00Z',
    commentsCount: 5,
    likes: 29,
    likedBy: [],
    views: 184,
    type: 'discussion',
    tags: ['Multiplayer', 'C++', 'Blueprints', 'Network']
  },
  {
    id: 'post_3',
    title: 'Использование Enhanced Input System для поддержки динамической смены управления',
    content: 'Заметка о том, как реализовать на лету смену схем управления (например, при посадке пехотинца в бронетехнику) с помощью Input Mapping Contexts. Система намного превосходит старый Input Manager из UE4, позволяя комбинировать контексты с разными приоритетами и обрабатывать сложные жесты зажатий и кликов без лагов.',
    authorName: 'Мария Савельева',
    authorEmail: 'maria.s@gametech.io',
    authorRole: 'developer',
    category: 'Programming_Gameplay',
    createdAt: '2026-06-06T09:15:00Z',
    commentsCount: 1,
    likes: 18,
    likedBy: ['admin@unreal-prof-union.ru'],
    views: 95,
    type: 'article',
    tags: ['Gameplay', 'Input', 'UE5', 'Unreal Engine 5']
  }
];

export const INITIAL_PROPOSALS: CriteriaProposal[] = [
  {
    id: 'prop_1',
    title: 'Добавить GAS (Gameplay Ability System) в обязательный стек грейда Senior Developer',
    problemDescription: 'На сегодняшний день GAS является отраслевым стандартом разработки AAA и крупных мобильных RPG на Unreal Engine. Однако в текущей карте компетенций Senior-разработчика GAS числится лишь как рекомендация второго плана. Из-за этого рекрутеры пропускают кандидатов, сильных в чистой архитектуре, но не знающих GAS вообще, либо нанимают людей без этого критического навыка для проектов, где он обязателен.',
    suggestedChange: 'Перенести критерий "Практическое использование GAS" из вариативных в раздел обязательных архитектурных требований для Senior Unreal Engine Developer.',
    materials: 'Документация Epic Games на GAS, примеры профилей вакансий Saber Interactive, CD Projekt Red.',
    authorName: 'Константин Лысенко',
    authorEmail: 'lysenko@cyberstudio.games',
    targetGrade: 'Senior',
    status: 'Discussion',
    upvotes: 24,
    downvotes: 3,
    votedBy: { 'n.volkov@unrealdev.ru': 'up', 'gromov@vfxart.ru': 'up' },
    createdAt: '2026-05-28T14:00:00Z',
    commentsCount: 2
  },
  {
    id: 'prop_2',
    title: 'Выделить владение Unreal Insights в отдельный пункт для Middle-разработчиков',
    problemDescription: 'Обычно умение пользоваться профайлером просят у Senior специалистов. Но на практике Middle разработчик часто компилирует тяжелый спагетти-код на Blueprints, который просаживает FPS, и не умеет даже открыть Insights, чтобы локализовать зависший поток.',
    suggestedChange: 'Включить базовое владение Unreal Insights (запись трассировок, чтение CPU каналов) в квалификационные тесты и список критериев Middle Developer.',
    authorName: 'Николай Волков',
    authorEmail: 'n.volkov@unrealdev.ru',
    targetGrade: 'Middle',
    status: 'Pending',
    upvotes: 15,
    downvotes: 1,
    votedBy: { 'admin@unreal-prof-union.ru': 'up' },
    createdAt: '2026-06-05T11:20:00Z',
    commentsCount: 0
  }
];

export const FORUM_COMMENTS_DATA = [
  {
    id: 'com_1',
    postId: 'post_1',
    authorName: 'Егор Романов',
    authorEmail: 'romanov.egor@gaming.ru',
    authorRole: 'developer' as const,
    content: 'Зачетный разбор! Подскажи, делал ли замеры с включенным Nanite и без? Насколько Nanite увеличивает накладные расходы на вызовы отрисовки на старых видеокартах?',
    createdAt: '2026-06-01T12:00:00Z',
    likes: 5,
    isUseful: true
  },
  {
    id: 'com_2',
    postId: 'post_1',
    authorName: 'Александр Громов',
    authorEmail: 'gromov@vfxart.ru',
    authorRole: 'developer' as const,
    content: 'Да, тестировал на GTX 1060. С Nanite общие задержки кадра чуть выросли из-за программного растеризатора, но количество Draw Calls упало почти в 4 раза на лесных локациях. Пакетная обрезка геометрии окупает себя.',
    createdAt: '2026-06-01T13:10:00Z',
    likes: 8,
    parentId: 'com_1'
  },
  {
    id: 'com_3',
    postId: 'post_2',
    authorName: 'Сергей Кравченко',
    authorEmail: 'kravchenko@cyberstudio.games',
    authorRole: 'employer' as const,
    content: 'Полезная тема Николай. Мы в студии пришли к правилу "C++ для основы данных и репликации + BP для навешивания UI и визуальных эффектов". Это экономит нервы СТО.',
    createdAt: '2026-06-04T16:15:00Z',
    likes: 12,
    isUseful: true
  }
];

export const MOCK_COMPANIES: Company[] = [
  {
    id: 'comp_1',
    name: 'CyberStudio Games',
    logo: '🎮',
    description: 'Ведущий независимый разработчик мобильных и ПК игр в жанре RPG и шутер. Создатели хита "Edge of Unreal". Команда из более чем 100 специалистов.',
    website: 'https://cyberstudio.games',
    rating: 4.6,
    employeesCount: '100-250 сотрудников'
  },
  {
    id: 'comp_2',
    name: 'Dynamic Interactive',
    logo: '🚀',
    description: 'Инновационная студия интерактивных медиа решений и кинематических тренажеров на базе Unreal Engine 5. Обслуживаем международных заказчиков.',
    website: 'https://dynamic-inter.ru',
    rating: 3.8,
    employeesCount: '20-50 сотрудников'
  },
  {
    id: 'comp_3',
    name: 'Saber Unreal Team',
    logo: '⚔️',
    description: 'Выделенный филиал международного гиганта в сфере разработки высокобюджетных игр (AAA). Разрабатываем движковые системы, физику разрушений и сетевой мультиплеер.',
    website: 'https://saber.games',
    rating: 4.8,
    employeesCount: '250-500 сотрудников'
  }
];

export const MOCK_COMPANY_REVIEWS: CompanyReview[] = [
  {
    id: 'rev_1',
    companyId: 'comp_1',
    createdAt: '2026-04-15T10:00:00Z',
    authorName: 'Middle C++ Developer',
    authorGrade: 'Middle',
    rating: 5,
    pros: 'Отличный сильный коллектив, регулярные созвоны разработчиков Unreal Engine для обмена опытом. Есть оплачиваемое обучение и конференции. Процессы выстроены на уровне, СТО сам бывший программист.',
    cons: 'Иногда случаются авралы перед релизами обновлений (кранчи, но их оплачивают). Офис далековато от метро.',
    salaryTransparency: 'high',
    recommendation: true,
    isApproved: true
  },
  {
    id: 'rev_2',
    companyId: 'comp_2',
    createdAt: '2026-05-10T12:00:00Z',
    authorName: 'Junior UE Developer',
    authorGrade: 'Junior',
    rating: 3,
    pros: 'Быстрый старт для новичков, дают задачи прямо на "боевом" билде. Отличная возможность набить руку на технологиях UE 5 и потрогать Blueprints.',
    cons: 'Нет системы наставничества. Отношение вечно спешащее, документации нет. Зарплату задерживали на неделю пару раз. Приходится разбираться во всем самому по ночам.',
    salaryTransparency: 'medium',
    recommendation: false,
    isApproved: true
  },
  {
    id: 'rev_3',
    companyId: 'comp_3',
    createdAt: '2026-05-20T14:30:00Z',
    authorName: 'Lead Gameplay Architect',
    authorGrade: 'Lead',
    rating: 5,
    pros: 'Вершина инженерной мысли в плане организации пайплайнов UE. Огромный бюджет на оптимизацию, собственные кастомные инструменты автоматизации поверх стандартного UnrealBuildTool.',
    cons: 'Сложная бюрократическая система согласований, чтобы внести новый плагин в проект — нужно пройти круги ада.',
    salaryTransparency: 'high',
    recommendation: true,
    isApproved: true
  }
];

export const MOCK_VACANCIES: Vacancy[] = [
  {
    id: 'vac_1',
    companyId: 'comp_1',
    companyName: 'CyberStudio Games',
    title: 'Senior C++ Unreal Engine Developer (Gameplay)',
    grade: 'Senior',
    salaryMin: 250000,
    salaryMax: 350000,
    salaryCurrency: '₽',
    remote: 'hybrid',
    country: 'Россия',
    city: 'Москва',
    description: 'Мы ищем опытного разработчика игрового процесса для расширения команды разработки экшн-РПГ. Вам предстоит проектировать боевую систему, интегрировать GAS и оптимизировать физику коллизий персонажа.',
    stack: ['C++', 'GAS', 'Multiplayer', 'Unreal Insights', 'Chaos Physics'],
    createdAt: '2026-06-05T09:00:00Z',
    applicantsCount: 7,
    appliedEmails: []
  },
  {
    id: 'vac_2',
    companyId: 'comp_3',
    companyName: 'Saber Unreal Team',
    title: 'Middle Multiplayer Unreal Engine Engineer',
    grade: 'Middle',
    salaryMin: 150000,
    salaryMax: 220000,
    salaryCurrency: '₽',
    remote: 'remote',
    country: 'Россия',
    city: 'Санкт-Петербург',
    description: 'Ищем специалиста, увлекающегося разработкой состязательных сетевых игр. Основной фокус на предсказании движения игроков, оптимизации репликации переменных и интеграции подсистем матчмейкинга.',
    stack: ['C++', 'Blueprints', 'Multiplayer Replication', 'RPCs', 'EOS'],
    createdAt: '2026-06-06T11:00:00Z',
    applicantsCount: 14,
    appliedEmails: []
  },
  {
    id: 'vac_3',
    companyId: 'comp_2',
    companyName: 'Dynamic Interactive',
    title: 'Junior Unreal Engine Generalist (Blueprints)',
    grade: 'Junior',
    salaryMin: 70000,
    salaryMax: 100000,
    salaryCurrency: '₽',
    remote: 'office',
    country: 'Россия',
    city: 'Новосибирск',
    description: 'Отличная вакансия для молодого разработчика. Задачи по сборке уровней, написанию интерактивных объектов на Blueprints и верстке интерфейсов в UMG по макетам из Figma.',
    stack: ['Blueprints', 'UMG Widget', 'Git', 'Level Assembly'],
    createdAt: '2026-06-07T10:00:00Z',
    applicantsCount: 3,
    appliedEmails: []
  }
];
