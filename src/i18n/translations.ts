export type Language = 'en' | 'de' | 'uk'

export interface Translations {
  auth: {
    loginTitle: string
    loginSubtitle: string
    registerTitle: string
    registerSubtitle: string
    namePlaceholder: string
    emailPlaceholder: string
    passwordPlaceholder: string
    confirmPasswordPlaceholder: string
    loginButton: string
    registerButton: string
    noAccount: string
    hasAccount: string
    registerLink: string
    loginLink: string
    passwordMismatch: string
    loginError: string
    registerError: string
    genericError: string
    logout: string
  }
  checkout: {
    title: string
    subtitle: string
    selectedPlan: string
    billingCycle: string
    monthly: string
    yearly: string
    cardNumber: string
    expiryDate: string
    cvv: string
    nameOnCard: string
    payButton: string
    processing: string
    success: string
    successMessage: string
    close: string
    securePayment: string
  }
  dashboard: {
    title: string
    overview: string
    storage: string
    activity: string
    planFeatures: string
    apiKey: string
    apiKeyNote: string
    storageUsage: string
    yourFiles: string
    sync: string
    storageNote: string
    recentChanges: string
    openDashboard: string
  }
  nav: {
    features: string
    pricing: string
    about: string
    contact: string
    signIn: string
    startTrial: string
  }
  hero: {
    badge: string
    title1: string
    title2: string
    title3: string
    subtitle: string
    cta1: string
    cta2: string
    happyTeams: string
  }
  trustedBy: {
    title: string
  }
  features: {
    title: string
    subtitle: string
    learnMore: string
    items: {
      title: string
      description: string
    }[]
  }
  howItWorks: {
    title: string
    subtitle: string
    steps: {
      title: string
      description: string
    }[]
  }
  productShowcase: {
    title: string
    subtitle: string
    tabs: string[]
  }
  pricing: {
    title: string
    subtitle: string
    monthly: string
    yearly: string
    save: string
    popular: string
    cta: string
    contact: string
    custom: string
    note: string
    plans: {
      name: string
      price: string
      period: string
      description: string
      features: string[]
    }[]
  }
  testimonials: {
    title: string
    subtitle: string
  }
  stats: {
    users: string
    tasks: string
    uptime: string
    rating: string
  }
  cta: {
    badge: string
    title1: string
    title2: string
    subtitle: string
    cta1: string
    cta2: string
    note: string
  }
  footer: {
    description: string
    newsletter: string
    placeholder: string
    product: string
    company: string
    resources: string
    legal: string
    copyright: string
    links: {
      product: string[]
      company: string[]
      resources: string[]
      legal: string[]
    }
  }
}

const en: Translations = {
  auth: {
    loginTitle: 'Welcome Back',
    loginSubtitle: 'Sign in to your account to continue',
    registerTitle: 'Create Account',
    registerSubtitle: 'Start your free trial today',
    namePlaceholder: 'Full name',
    emailPlaceholder: 'Email address',
    passwordPlaceholder: 'Password',
    confirmPasswordPlaceholder: 'Confirm password',
    loginButton: 'Sign In',
    registerButton: 'Create Account',
    noAccount: "Don't have an account?",
    hasAccount: 'Already have an account?',
    registerLink: 'Sign up',
    loginLink: 'Sign in',
    passwordMismatch: 'Passwords do not match',
    loginError: 'Invalid email or password',
    registerError: 'Registration failed. Please try again.',
    genericError: 'Something went wrong. Please try again.',
    logout: 'Logout',
  },
  checkout: {
    title: 'Complete Your Purchase',
    subtitle: 'Enter your payment details to start your subscription',
    selectedPlan: 'Selected Plan',
    billingCycle: 'Billing Cycle',
    monthly: 'Monthly',
    yearly: 'Yearly',
    cardNumber: 'Card Number',
    expiryDate: 'MM/YY',
    cvv: 'CVV',
    nameOnCard: 'Name on Card',
    payButton: 'Pay Now',
    processing: 'Processing...',
    success: 'Payment Successful!',
    successMessage: 'Your subscription is now active. Welcome to NexusAI!',
    close: 'Close',
    securePayment: 'Secure payment powered by Stripe',
  },
  dashboard: {
    title: 'Dashboard',
    overview: 'Overview',
    storage: 'Storage',
    activity: 'Activity',
    planFeatures: 'Plan Features',
    apiKey: 'API Key',
    apiKeyNote: 'Use this key to access storage and API endpoints',
    storageUsage: 'Storage Usage',
    yourFiles: 'Your Files',
    sync: 'Sync',
    storageNote: 'Connect your storage via API to manage files',
    recentChanges: 'Recent Changes',
    openDashboard: 'Open Dashboard',
  },
  nav: {
    features: 'Features',
    pricing: 'Pricing',
    about: 'About',
    contact: 'Contact',
    signIn: 'Sign In',
    startTrial: 'Start Free Trial',
  },
  hero: {
    badge: 'Now with GPT-4 Integration',
    title1: 'Manage Projects',
    title2: 'Smarter',
    title3: 'with AI',
    subtitle: 'Automate tasks, predict deadlines, and boost productivity with artificial intelligence. The future of project management is here.',
    cta1: 'Start Free Trial',
    cta2: 'Watch Demo',
    happyTeams: 'Happy teams',
  },
  trustedBy: {
    title: 'Trusted by innovative teams worldwide',
  },
  features: {
    title: 'Powerful Features',
    subtitle: 'Everything you need to manage projects efficiently with AI-powered automation',
    learnMore: 'Learn more',
    items: [
      { title: 'AI Task Automation', description: 'Automatically assign and prioritize tasks using machine learning algorithms' },
      { title: 'Smart Analytics', description: 'Real-time insights and predictive analytics to keep projects on track' },
      { title: 'Team Collaboration', description: 'Seamless communication and file sharing for distributed teams' },
      { title: 'Time Tracking', description: 'Automatic time logging with AI-powered productivity insights' },
      { title: 'Resource Planning', description: 'Optimize team workload with intelligent resource allocation' },
      { title: 'Integration Hub', description: 'Connect with 100+ tools including Slack, GitHub, and Jira' },
    ],
  },
  howItWorks: {
    title: 'How It Works',
    subtitle: 'Get started in minutes with our simple 3-step process',
    steps: [
      { title: 'Create Your Workspace', description: 'Sign up and set up your team workspace in under 2 minutes' },
      { title: 'Import Your Projects', description: 'Easily import existing projects or create new ones with AI templates' },
      { title: 'Let AI Optimize', description: 'Watch as our AI automates tasks and provides smart recommendations' },
    ],
  },
  productShowcase: {
    title: 'See It In Action',
    subtitle: 'Experience the power of AI-driven project management',
    tabs: ['Dashboard', 'Analytics', 'Team View'],
  },
  pricing: {
    title: 'Simple, Transparent Pricing',
    subtitle: 'Choose the plan that fits your team size',
    monthly: 'Monthly',
    yearly: 'Yearly',
    save: 'Save 20%',
    popular: 'Most Popular',
    cta: 'Get Started',
    contact: 'Contact Sales',
    custom: 'Custom',
    note: 'All prices in USD. Taxes may apply.',
    plans: [
      {
        name: 'Starter',
        price: '$9',
        period: '/user/month',
        description: 'Perfect for small teams getting started',
        features: ['Up to 10 team members', '5 projects', 'Basic AI features', 'Email support', '5GB storage'],
      },
      {
        name: 'Professional',
        price: '$29',
        period: '/user/month',
        description: 'For growing teams that need more power',
        features: ['Unlimited team members', 'Unlimited projects', 'Advanced AI automation', 'Priority support', '100GB storage', 'Custom integrations', 'Advanced analytics'],
      },
      {
        name: 'Enterprise',
        price: '$99',
        period: '/user/month',
        description: 'For large organizations with custom needs',
        features: ['Everything in Professional', 'Dedicated account manager', 'Custom AI training', 'SLA guarantee', 'Unlimited storage', 'On-premise option', 'SSO & SAML'],
      },
    ],
  },
  testimonials: {
    title: 'Loved by Teams Worldwide',
    subtitle: 'See what our customers have to say about NexusAI',
  },
  stats: {
    users: 'Active Users',
    tasks: 'Tasks Completed',
    uptime: 'Uptime',
    rating: 'Average Rating',
  },
  cta: {
    badge: 'Limited Time: 20% off all plans',
    title1: 'Ready to Transform',
    title2: 'Your Workflow?',
    subtitle: 'Join thousands of teams already using NexusAI to manage projects smarter, faster, and more efficiently.',
    cta1: 'Start Your Free Trial',
    cta2: 'Schedule a Demo',
    note: 'No credit card required • 14-day free trial • Cancel anytime',
  },
  footer: {
    description: 'AI-powered project management that helps teams work smarter, not harder.',
    newsletter: 'Subscribe to our newsletter',
    placeholder: 'Enter your email',
    product: 'Product',
    company: 'Company',
    resources: 'Resources',
    legal: 'Legal',
    copyright: '© 2026 NexusAI. All rights reserved.',
    links: {
      product: ['Features', 'Pricing', 'Integrations', 'Changelog'],
      company: ['About', 'Blog', 'Careers', 'Contact'],
      resources: ['Documentation', 'Help Center', 'API', 'Community'],
      legal: ['Privacy Policy', 'Terms of Service', 'Security'],
    },
  },
}

const de: Translations = {
  auth: {
    loginTitle: 'Willkommen zurück',
    loginSubtitle: 'Melden Sie sich bei Ihrem Konto an',
    registerTitle: 'Konto erstellen',
    registerSubtitle: 'Starten Sie noch heute Ihre kostenlose Testversion',
    namePlaceholder: 'Vollständiger Name',
    emailPlaceholder: 'E-Mail-Adresse',
    passwordPlaceholder: 'Passwort',
    confirmPasswordPlaceholder: 'Passwort bestätigen',
    loginButton: 'Anmelden',
    registerButton: 'Konto erstellen',
    noAccount: 'Noch kein Konto?',
    hasAccount: 'Bereits ein Konto?',
    registerLink: 'Registrieren',
    loginLink: 'Anmelden',
    passwordMismatch: 'Passwörter stimmen nicht überein',
    loginError: 'Ungültige E-Mail oder Passwort',
    registerError: 'Registrierung fehlgeschlagen. Bitte versuchen Sie es erneut.',
    genericError: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.',
    logout: 'Abmelden',
  },
  checkout: {
    title: 'Kauf abschließen',
    subtitle: 'Geben Sie Ihre Zahlungsdaten ein, um Ihr Abonnement zu starten',
    selectedPlan: 'Ausgewählter Plan',
    billingCycle: 'Abrechnungszeitraum',
    monthly: 'Monatlich',
    yearly: 'Jährlich',
    cardNumber: 'Kartennummer',
    expiryDate: 'MM/JJ',
    cvv: 'CVV',
    nameOnCard: 'Name auf der Karte',
    payButton: 'Jetzt bezahlen',
    processing: 'Verarbeitung...',
    success: 'Zahlung erfolgreich!',
    successMessage: 'Ihr Abonnement ist jetzt aktiv. Willkommen bei NexusAI!',
    close: 'Schließen',
    securePayment: 'Sichere Zahlung mit Stripe',
  },
  dashboard: {
    title: 'Dashboard',
    overview: 'Übersicht',
    storage: 'Speicher',
    activity: 'Aktivität',
    planFeatures: 'Plan-Funktionen',
    apiKey: 'API-Schlüssel',
    apiKeyNote: 'Verwenden Sie diesen Schlüssel für Speicher- und API-Zugriff',
    storageUsage: 'Speichernutzung',
    yourFiles: 'Ihre Dateien',
    sync: 'Synchronisieren',
    storageNote: 'Verbinden Sie Ihren Speicher über die API',
    recentChanges: 'Letzte Änderungen',
    openDashboard: 'Dashboard öffnen',
  },
  nav: {
    features: 'Funktionen',
    pricing: 'Preise',
    about: 'Über uns',
    contact: 'Kontakt',
    signIn: 'Anmelden',
    startTrial: 'Kostenlos testen',
  },
  hero: {
    badge: 'Jetzt mit GPT-4 Integration',
    title1: 'Projekte verwalten',
    title2: 'Intelligenter',
    title3: 'mit KI',
    subtitle: 'Automatisieren Sie Aufgaben, prognostizieren Sie Termine und steigern Sie die Produktivität mit künstlicher Intelligenz. Die Zukunft des Projektmanagements ist da.',
    cta1: 'Kostenlos testen',
    cta2: 'Demo ansehen',
    happyTeams: 'Zufriedene Teams',
  },
  trustedBy: {
    title: 'Vertrauen von innovativen Teams weltweit',
  },
  features: {
    title: 'Leistungsstarke Funktionen',
    subtitle: 'Alles, was Sie für effizientes Projektmanagement mit KI-gestützter Automatisierung benötigen',
    learnMore: 'Mehr erfahren',
    items: [
      { title: 'KI-Aufgabenautomatisierung', description: 'Automatische Zuweisung und Priorisierung von Aufgaben mit Machine Learning' },
      { title: 'Intelligente Analysen', description: 'Echtzeit-Einblicke und prädiktive Analysen für Projektüberwachung' },
      { title: 'Team-Zusammenarbeit', description: 'Nahtlose Kommunikation und Dateifreigabe für verteilte Teams' },
      { title: 'Zeiterfassung', description: 'Automatische Zeitprotokollierung mit KI-gestützten Produktivitätseinblicken' },
      { title: 'Ressourcenplanung', description: 'Optimieren Sie die Teamauslastung mit intelligenter Ressourcenverteilung' },
      { title: 'Integration Hub', description: 'Verbinden Sie sich mit über 100 Tools wie Slack, GitHub und Jira' },
    ],
  },
  howItWorks: {
    title: 'So funktioniert es',
    subtitle: 'Starten Sie in wenigen Minuten mit unserem einfachen 3-Schritte-Prozess',
    steps: [
      { title: 'Workspace erstellen', description: 'Registrieren Sie sich und richten Sie Ihren Team-Workspace in unter 2 Minuten ein' },
      { title: 'Projekte importieren', description: 'Importieren Sie bestehende Projekte oder erstellen Sie neue mit KI-Vorlagen' },
      { title: 'KI optimieren lassen', description: 'Sehen Sie zu, wie unsere KI Aufgaben automatisiert und intelligente Empfehlungen gibt' },
    ],
  },
  productShowcase: {
    title: 'Erleben Sie es in Aktion',
    subtitle: 'Entdecken Sie die Kraft des KI-gesteuerten Projektmanagements',
    tabs: ['Dashboard', 'Analysen', 'Team-Ansicht'],
  },
  pricing: {
    title: 'Einfache, transparente Preise',
    subtitle: 'Wählen Sie den Plan, der zu Ihrer Teamgröße passt',
    monthly: 'Monatlich',
    yearly: 'Jährlich',
    save: '20% sparen',
    popular: 'Am beliebtesten',
    cta: 'Loslegen',
    contact: 'Vertrieb kontaktieren',
    custom: 'Individuell',
    note: 'Alle Preise in EUR. Steuern können anfallen.',
    plans: [
      {
        name: 'Starter',
        price: '9€',
        period: '/Nutzer/Monat',
        description: 'Perfekt für kleine Teams zum Einstieg',
        features: ['Bis zu 10 Teammitglieder', '5 Projekte', 'Basis-KI-Funktionen', 'E-Mail-Support', '5GB Speicher'],
      },
      {
        name: 'Professional',
        price: '29€',
        period: '/Nutzer/Monat',
        description: 'Für wachsende Teams mit mehr Anforderungen',
        features: ['Unbegrenzte Teammitglieder', 'Unbegrenzte Projekte', 'Erweiterte KI-Automatisierung', 'Prioritäts-Support', '100GB Speicher', 'Eigene Integrationen', 'Erweiterte Analysen'],
      },
      {
        name: 'Enterprise',
        price: '99€',
        period: '/Nutzer/Monat',
        description: 'Für große Organisationen mit individuellen Anforderungen',
        features: ['Alles aus Professional', 'Dedizierter Account Manager', 'Individuelles KI-Training', 'SLA-Garantie', 'Unbegrenzter Speicher', 'On-Premise Option', 'SSO & SAML'],
      },
    ],
  },
  testimonials: {
    title: 'Weltweit von Teams geliebt',
    subtitle: 'Sehen Sie, was unsere Kunden über NexusAI sagen',
  },
  stats: {
    users: 'Aktive Nutzer',
    tasks: 'Erledigte Aufgaben',
    uptime: 'Verfügbarkeit',
    rating: 'Durchschnittsbewertung',
  },
  cta: {
    badge: 'Zeitlich begrenzt: 20% Rabatt auf alle Pläne',
    title1: 'Bereit, Ihren',
    title2: 'Workflow zu transformieren?',
    subtitle: 'Schließen Sie sich Tausenden von Teams an, die NexusAI bereits nutzen, um Projekte intelligenter, schneller und effizienter zu verwalten.',
    cta1: 'Kostenlose Testversion starten',
    cta2: 'Demo vereinbaren',
    note: 'Keine Kreditkarte erforderlich • 14 Tage kostenlos • Jederzeit kündbar',
  },
  footer: {
    description: 'KI-gestütztes Projektmanagement, das Teams hilft, intelligenter zu arbeiten.',
    newsletter: 'Newsletter abonnieren',
    placeholder: 'E-Mail eingeben',
    product: 'Produkt',
    company: 'Unternehmen',
    resources: 'Ressourcen',
    legal: 'Rechtliches',
    copyright: '© 2026 NexusAI. Alle Rechte vorbehalten.',
    links: {
      product: ['Funktionen', 'Preise', 'Integrationen', 'Änderungsprotokoll'],
      company: ['Über uns', 'Blog', 'Karriere', 'Kontakt'],
      resources: ['Dokumentation', 'Hilfezentrum', 'API', 'Community'],
      legal: ['Datenschutz', 'Nutzungsbedingungen', 'Sicherheit'],
    },
  },
}

const uk: Translations = {
  auth: {
    loginTitle: 'З поверненням',
    loginSubtitle: 'Увійдіть у свій обліковий запис',
    registerTitle: 'Створити акаунт',
    registerSubtitle: 'Почніть безкоштовний пробний період сьогодні',
    namePlaceholder: 'Повне ім\'я',
    emailPlaceholder: 'Email адреса',
    passwordPlaceholder: 'Пароль',
    confirmPasswordPlaceholder: 'Підтвердіть пароль',
    loginButton: 'Увійти',
    registerButton: 'Створити акаунт',
    noAccount: 'Немає акаунту?',
    hasAccount: 'Вже є акаунт?',
    registerLink: 'Зареєструватись',
    loginLink: 'Увійти',
    passwordMismatch: 'Паролі не співпадають',
    loginError: 'Невірний email або пароль',
    registerError: 'Реєстрація не вдалася. Спробуйте ще раз.',
    genericError: 'Щось пішло не так. Спробуйте ще раз.',
    logout: 'Вийти',
  },
  checkout: {
    title: 'Завершити покупку',
    subtitle: 'Введіть платіжні дані для активації підписки',
    selectedPlan: 'Обраний план',
    billingCycle: 'Період оплати',
    monthly: 'Щомісячно',
    yearly: 'Щорічно',
    cardNumber: 'Номер картки',
    expiryDate: 'ММ/РР',
    cvv: 'CVV',
    nameOnCard: 'Ім\'я на картці',
    payButton: 'Оплатити',
    processing: 'Обробка...',
    success: 'Оплата успішна!',
    successMessage: 'Ваша підписка активована. Ласкаво просимо до NexusAI!',
    close: 'Закрити',
    securePayment: 'Безпечна оплата через Stripe',
  },
  dashboard: {
    title: 'Панель керування',
    overview: 'Огляд',
    storage: 'Сховище',
    activity: 'Активність',
    planFeatures: 'Можливості плану',
    apiKey: 'API ключ',
    apiKeyNote: 'Використовуйте цей ключ для доступу до сховища та API',
    storageUsage: 'Використання сховища',
    yourFiles: 'Ваші файли',
    sync: 'Синхронізувати',
    storageNote: 'Підключіть сховище через API для керування файлами',
    recentChanges: 'Останні зміни',
    openDashboard: 'Відкрити панель',
  },
  nav: {
    features: 'Функції',
    pricing: 'Ціни',
    about: 'Про нас',
    contact: 'Контакти',
    signIn: 'Увійти',
    startTrial: 'Почати безкоштовно',
  },
  hero: {
    badge: 'Тепер з інтеграцією GPT-4',
    title1: 'Керуйте проєктами',
    title2: 'Розумніше',
    title3: 'з ШІ',
    subtitle: 'Автоматизуйте завдання, прогнозуйте дедлайни та підвищуйте продуктивність за допомогою штучного інтелекту. Майбутнє управління проєктами вже тут.',
    cta1: 'Почати безкоштовно',
    cta2: 'Дивитись демо',
    happyTeams: 'Задоволених команд',
  },
  trustedBy: {
    title: 'Нам довіряють інноваційні команди по всьому світу',
  },
  features: {
    title: 'Потужні функції',
    subtitle: 'Все необхідне для ефективного управління проєктами з автоматизацією на основі ШІ',
    learnMore: 'Дізнатись більше',
    items: [
      { title: 'ШІ-автоматизація завдань', description: 'Автоматичне призначення та пріоритизація завдань за допомогою машинного навчання' },
      { title: 'Розумна аналітика', description: 'Аналітика в реальному часі та прогнозування для контролю проєктів' },
      { title: 'Командна співпраця', description: 'Безперебійна комунікація та обмін файлами для розподілених команд' },
      { title: 'Облік часу', description: 'Автоматичний облік часу з аналітикою продуктивності на основі ШІ' },
      { title: 'Планування ресурсів', description: 'Оптимізуйте навантаження команди з інтелектуальним розподілом ресурсів' },
      { title: 'Центр інтеграцій', description: 'Підключайтесь до 100+ інструментів, включаючи Slack, GitHub та Jira' },
    ],
  },
  howItWorks: {
    title: 'Як це працює',
    subtitle: 'Почніть за лічені хвилини з нашим простим 3-кроковим процесом',
    steps: [
      { title: 'Створіть робочий простір', description: 'Зареєструйтесь і налаштуйте робочий простір команди менш ніж за 2 хвилини' },
      { title: 'Імпортуйте проєкти', description: 'Легко імпортуйте існуючі проєкти або створюйте нові з ШІ-шаблонами' },
      { title: 'Дозвольте ШІ оптимізувати', description: 'Спостерігайте, як наш ШІ автоматизує завдання та надає розумні рекомендації' },
    ],
  },
  productShowcase: {
    title: 'Подивіться в дії',
    subtitle: 'Відчуйте силу управління проєктами на основі ШІ',
    tabs: ['Панель керування', 'Аналітика', 'Вигляд команди'],
  },
  pricing: {
    title: 'Прості, прозорі ціни',
    subtitle: 'Оберіть план, що підходить вашій команді',
    monthly: 'Щомісячно',
    yearly: 'Щорічно',
    save: 'Економія 20%',
    popular: 'Найпопулярніший',
    cta: 'Розпочати',
    contact: 'Зв\'язатись з відділом продажів',
    custom: 'Індивідуально',
    note: 'Всі ціни в USD. Можуть застосовуватись податки.',
    plans: [
      {
        name: 'Starter',
        price: '$9',
        period: '/користувач/місяць',
        description: 'Ідеально для невеликих команд на старті',
        features: ['До 10 учасників', '5 проєктів', 'Базові функції ШІ', 'Підтримка по email', '5ГБ сховища'],
      },
      {
        name: 'Professional',
        price: '$29',
        period: '/користувач/місяць',
        description: 'Для команд, що ростуть і потребують більше',
        features: ['Необмежена кількість учасників', 'Необмежена кількість проєктів', 'Розширена ШІ-автоматизація', 'Пріоритетна підтримка', '100ГБ сховища', 'Власні інтеграції', 'Розширена аналітика'],
      },
      {
        name: 'Enterprise',
        price: '$99',
        period: '/користувач/місяць',
        description: 'Для великих організацій з особливими потребами',
        features: ['Все з Professional', 'Персональний менеджер', 'Індивідуальне навчання ШІ', 'SLA гарантія', 'Необмежене сховище', 'On-premise опція', 'SSO та SAML'],
      },
    ],
  },
  testimonials: {
    title: 'Нас люблять команди по всьому світу',
    subtitle: 'Дізнайтесь, що говорять наші клієнти про NexusAI',
  },
  stats: {
    users: 'Активних користувачів',
    tasks: 'Виконаних завдань',
    uptime: 'Час роботи',
    rating: 'Середній рейтинг',
  },
  cta: {
    badge: 'Обмежений час: 20% знижка на всі плани',
    title1: 'Готові трансформувати',
    title2: 'свій робочий процес?',
    subtitle: 'Приєднуйтесь до тисяч команд, які вже використовують NexusAI для розумнішого, швидшого та ефективнішого управління проєктами.',
    cta1: 'Почати безкоштовну пробну версію',
    cta2: 'Запланувати демо',
    note: 'Без кредитної картки • 14 днів безкоштовно • Скасування в будь-який час',
  },
  footer: {
    description: 'Управління проєктами на основі ШІ, що допомагає командам працювати розумніше.',
    newsletter: 'Підпишіться на нашу розсилку',
    placeholder: 'Введіть email',
    product: 'Продукт',
    company: 'Компанія',
    resources: 'Ресурси',
    legal: 'Правова інформація',
    copyright: '© 2026 NexusAI. Всі права захищені.',
    links: {
      product: ['Функції', 'Ціни', 'Інтеграції', 'Журнал змін'],
      company: ['Про нас', 'Блог', "Кар'єра", 'Контакти'],
      resources: ['Документація', 'Центр допомоги', 'API', 'Спільнота'],
      legal: ['Політика конфіденційності', 'Умови використання', 'Безпека'],
    },
  },
}

export const translations: Record<Language, Translations> = { en, de, uk }
