import type { HelperRole, Lang, LinkedInPostItem } from '../types';

export const LINKEDIN_POSTS: LinkedInPostItem[] = [
  {
    id: 'post-1',
    urn: 'urn:li:ugcPost:7533082515784474624',
    iframeSrc: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7533082515784474624?compact=1',
    postUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7533082515784474624/',
    titleEn: 'LinkedIn update by Juliya Olishevskaya: Petryk and Pavlyk must be ready for their chance',
    titleUk: 'Допис Юлії Олішевської у LinkedIn: Петрик і Павлик мають бути готовими до свого шансу!',
    tagEn: 'Recent update',
    tagUk: 'Свіжий допис',
    excerptEn: '“Петрик і Павлик мають бути готовими до свого шансу!” — a reflection on preparing two boys, Petryk and Pavlyk, for every opportunity ahead.',
    excerptUk: '«Петрик і Павлик мають бути готовими до свого шансу!» — історія про підтримку двох хлопчиків, Петрика і Павлика, на шляху до їхніх можливостей.',
  },
  {
    id: 'post-2',
    urn: 'urn:li:ugcPost:7531681518503718912',
    iframeSrc: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7531681518503718912?compact=1',
    postUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7531681518503718912/',
    titleEn: 'LinkedIn update by Juliya Olishevskaya on donor relations and community projects',
    titleUk: 'Допис Юлії Олішевської у LinkedIn про взаємодію з донорами та проєкти',
    tagEn: 'Community & Donors',
    tagUk: 'Спільнота і донори',
    excerptEn: 'Connecting businesses, donors, and partners with Ukrainian charity initiatives supporting children and families in need.',
    excerptUk: 'Поєднуємо бізнес, благодійників і партнерів із українськими ініціативами допомоги дітям та родинам.',
  },
  {
    id: 'post-3',
    urn: 'urn:li:ugcPost:7531285213570822144',
    iframeSrc: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7531285213570822144?compact=1',
    postUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7531285213570822144/',
    titleEn: 'LinkedIn update by Juliya Olishevskaya on corporate partnerships and social impact',
    titleUk: 'Допис Юлії Олішевської у LinkedIn про корпоративні партнерства',
    tagEn: 'Partnerships',
    tagUk: 'Партнерства',
    excerptEn: 'Building meaningful corporate social responsibility initiatives that bring steady, dignified care to vulnerable people.',
    excerptUk: 'Розвиваємо програми корпоративної соціальної відповідальності, що дарують людям стабільну й гідну підтримку.',
  },
  {
    id: 'post-4',
    urn: 'urn:li:ugcPost:7530629488536326159',
    iframeSrc: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7530629488536326159?compact=1',
    postUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7530629488536326159/',
    titleEn: 'LinkedIn update by Juliya Olishevskaya from Country of Good Deeds in Kyiv',
    titleUk: 'Допис Юлії Олішевської у LinkedIn про роботу проєкту «Країна добрих справ»',
    tagEn: 'Country of Good Deeds',
    tagUk: 'Країна добрих справ',
    excerptEn: 'Over 10 years of dedicated work in Kyiv and across Ukraine — helping children, families, pensioners, social centres, and shelters.',
    excerptUk: 'Понад 10 років щоденної праці в Києві та по всій Україні — заради дітей, родин, літніх людей, соціальних центрів і притулків.',
  },
];

export interface CopyBundle {
  a11y: {
    skipToContent: string;
    toolbarToggle: string;
    toolbarLabel: string;
    decreaseFont: string;
    increaseFont: string;
    highContrast: string;
    readableFont: string;
    pauseAnimations: string;
    reset: string;
  };
  header: {
    brand: string;
    navAbout: string;
    navHelp: string;
    navStory: string;
    navWays: string;
    navFeed: string;
    navContact: string;
    ctaGive: string;
    langLabel: string;
  };
  hero: {
    projectHeadline: string;
    h1Line1: string;
    h1Highlight: string;
    h1Line2: string;
    subline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    handNote: string;
    pillars: [string, string, string];
    yearsBadge: string;
    portraitCaption: string;
  };
  meetJuliya: {
    kicker: string;
    heading: string;
    name: string;
    role: string;
    location: string;
    bannerQuote: string;
    aboutText: string;
    experienceLabel: string;
    experienceText: string;
    educationLabel: string;
    educationValue: string;
    numeralValue: string;
    numeralCaption: string;
  };
  whoWeHelp: {
    kicker: string;
    heading: string;
    intro: string;
    tiles: Array<{
      id: string;
      title: string;
      sentence: string;
      revealNote: string;
    }>;
  };
  festiveMoment: {
    posterKicker: string;
    posterHeadline: string;
    posterSubline: string;
    storyKicker: string;
    storyHeading: string;
    storyParagraph: string;
    videoCaption: string;
    videoPlayLabel: string;
    videoCloseLabel: string;
    videoComingSoonTitle: string;
    videoComingSoonText: string;
    videoTrackLabel: string;
    candleHeading: string;
    candlePrompt: string;
    candleButtonOff: string;
    candleButtonOn: string;
    candleThankYou: string;
  };
  waysToHelp: {
    kicker: string;
    heading: string;
    intro: string;
    cards: Array<{
      id: string;
      title: string;
      description: string;
      actionLabel: string;
      role?: HelperRole;
      isShare?: boolean;
    }>;
    shareCopied: string;
    selectorTitle: string;
    selectorSubtitle: string;
    roles: Record<HelperRole, {
      label: string;
      stepNote: string;
      ctaText: string;
      topicValue: string;
    }>;
  };
  feed: {
    kicker: string;
    heading: string;
    intro: string;
    featuredQuote: string;
    featuredContext: string;
    prevLabel: string;
    nextLabel: string;
    playLabel: string;
    pauseLabel: string;
    autoplayStatusOn: string;
    autoplayStatusOff: string;
    slideAnnouncement: (current: number, total: number) => string;
    fallbackAction: string;
    fallbackNote: string;
  };
  transparency: {
    kicker: string;
    heading: string;
    intro: string;
    steps: Array<{
      number: string;
      title: string;
      body: string;
    }>;
    ctaLabel: string;
    topicValue: string;
  };
  faq: {
    kicker: string;
    heading: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  contact: {
    kicker: string;
    heading: string;
    intro: string;
    phoneLabel: string;
    phoneDisplay: string;
    addressLabel: string;
    addressDisplay: string;
    emailLabel: string;
    emailDisplay: string;
    kyivCardTitle: string;
    kyivCardSubtitle: string;
    kyivCardNote: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    roleLabel: string;
    roleOptions: Record<HelperRole, string>;
    messageLabel: string;
    messagePlaceholder: string;
    consentLabel: string;
    submitLabel: string;
    mailtoFallbackLabel: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
  };
  footer: {
    wordmark: string;
    tagline: string;
    navHeading: string;
    contactHeading: string;
    credit: string;
  };
}

export const COPY: Record<Lang, CopyBundle> = {
  en: {
    a11y: {
      skipToContent: 'Skip to main content',
      toolbarToggle: 'Accessibility options',
      toolbarLabel: 'Accessibility tools',
      decreaseFont: 'A−',
      increaseFont: 'A+',
      highContrast: 'High contrast',
      readableFont: 'Readable font',
      pauseAnimations: 'Pause animations',
      reset: 'Reset',
    },
    header: {
      brand: 'Country of Good Deeds',
      navAbout: 'About',
      navHelp: 'Who we help',
      navStory: 'Campaign',
      navWays: 'Ways to help',
      navFeed: 'Updates',
      navContact: 'Contact',
      ctaGive: 'Give this season',
      langLabel: 'Language switcher',
    },
    hero: {
      projectHeadline: "ALL-UKRAINIAN INTERNET PROJECT 'COUNTRY OF GOOD DEEDS'",
      h1Line1: 'Generosity peaks at the',
      h1Highlight: 'festive season',
      h1Line2: '— let’s meet that moment together.',
      subline:
        'Connecting businesses, donors, and partners with Ukrainian charity projects supporting children, families, lonely pensioners, and shelters across Ukraine.',
      ctaPrimary: 'Give this season',
      ctaSecondary: 'Partner with us',
      handNote: 'Warmth shared from Kyiv across Ukraine',
      pillars: ['Corporate Partnerships', 'Donor Relations', 'Social Impact'],
      yearsBadge: '10+ years serving Ukraine',
      portraitCaption: 'Juliya Olishevskaya · Kyiv, Ukraine',
    },
    meetJuliya: {
      kicker: 'Coordinator & Point of Contact',
      heading: 'Meet Juliya Olishevskaya',
      name: 'Juliya Olishevskaya',
      role: 'Volunteer & Charity Project Coordinator',
      location: 'Mykhailivka-Rubezhivka, Kyiv, Ukraine',
      bannerQuote:
        'Connecting businesses, donors and partners with Ukrainian charity projects to support children and families in need.',
      aboutText:
        'Volunteer & Charity Project Coordinator with experience in fundraising, donor relations and corporate partnerships. I coordinate charitable projects supporting children and families in Ukraine, build relationships with businesses and donors, and help connect resources with people who need support. Open to meaningful partnerships, corporate social responsibility initiatives and opportunities to create positive social impact.',
      experienceLabel: 'Experience · Feb 2020 – present, Kyiv',
      experienceText:
        "Volunteer at the Charity Project 'Country of Good Deeds'. For over 10 years, we have been working fruitfully in Ukraine, providing assistance to seriously ill children, orphanage pupils, and large families. Our foundation also actively supports lonely pensioners, people with disabilities, social centres, cultural projects, and animal shelters.",
      educationLabel: 'Education',
      educationValue: 'Drahomanov Pedagogical University',
      numeralValue: '10+',
      numeralCaption: 'years working fruitfully across Ukraine',
    },
    whoWeHelp: {
      kicker: 'Who We Help',
      heading: 'Seven communities held in steady care',
      intro:
        'Every partnership and holiday gift reaches real people coordinated directly through our Kyiv-based network across Ukraine.',
      tiles: [
        {
          id: 'ill-children',
          title: 'Seriously ill children',
          sentence: 'Standing beside families with timely medical care and quiet strength.',
          revealNote: 'Coordinated support for treatment & recovery essentials',
        },
        {
          id: 'orphanages',
          title: 'Orphanage pupils',
          sentence: 'Helping young people like Petryk and Pavlyk feel ready for every chance.',
          revealNote: 'Educational, festive & personal development care',
        },
        {
          id: 'large-families',
          title: 'Large families',
          sentence: 'Bringing practical household warmth and holiday joy to busy parents.',
          revealNote: 'Seasonal parcels & everyday family essentials',
        },
        {
          id: 'pensioners',
          title: 'Lonely pensioners',
          sentence: 'Making sure older neighbours are remembered, visited, and never left alone.',
          revealNote: 'Warm visits, care baskets & attentive company',
        },
        {
          id: 'disabilities',
          title: 'People with disabilities',
          sentence: 'Supporting dignity, mobility, and respectful inclusion in daily life.',
          revealNote: 'Tailored aid shaped around real individual needs',
        },
        {
          id: 'social-cultural',
          title: 'Social centres & cultural projects',
          sentence: 'Strengthening community spaces where learning, creativity, and healing grow.',
          revealNote: 'Resources for local hubs & Ukrainian cultural life',
        },
        {
          id: 'animal-shelters',
          title: 'Animal shelters',
          sentence: 'Extending kindness to rescued animals waiting safely through the winter.',
          revealNote: 'Food, warmth & shelter care coordinated with volunteers',
        },
      ],
    },
    festiveMoment: {
      posterKicker: 'Festive Season Campaign',
      posterHeadline: 'TURN GOODWILL INTO REAL SUPPORT THIS SEASON',
      posterSubline:
        'When generosity peaks, clear storytelling and direct coordination ensure support reaches the people who need it most.',
      storyKicker: 'The Campaign Film & Story',
      storyHeading: 'A story film built to carry warmth further',
      storyParagraph:
        'During the festive season, people want to help — they simply need to see the faces, hear the truth, and trust where their kindness goes. Our upcoming campaign story film is designed to turn seasonal goodwill into lasting support.',
      videoCaption: 'The campaign story film, coming soon.',
      videoPlayLabel: 'Preview campaign film slot',
      videoCloseLabel: 'Close preview',
      videoComingSoonTitle: 'Campaign Story Film — Coming Soon',
      videoComingSoonText:
        'This video slot is ready for the final MP4 or YouTube campaign film with full English and Ukrainian captions.',
      videoTrackLabel: 'English & Ukrainian captions track ready',
      candleHeading: 'Light a candle of kindness',
      candlePrompt:
        'Share a quiet moment of warmth for children, families, and neighbours across Ukraine.',
      candleButtonOff: 'Light a candle',
      candleButtonOn: 'Candle lit with warmth',
      candleThankYou:
        'Thank you for lighting a candle of kindness. When you are ready to turn warmth into action, you can reach Juliya directly below.',
    },
    waysToHelp: {
      kicker: 'Ways to Help',
      heading: 'Every role strengthens the circle',
      intro:
        'Whether you are giving as an individual, aligning a company’s social responsibility program, or lending your hands as a volunteer, there is a clear path forward.',
      cards: [
        {
          id: 'give',
          title: 'Give',
          description: 'Request official giving details directly from Juliya for a festive contribution.',
          actionLabel: 'Request giving details',
          role: 'individual',
        },
        {
          id: 'partner',
          title: 'Partner as a company',
          description: 'Co-create CSR initiatives, holiday drives, or matched employee giving.',
          actionLabel: 'Explore CSR partnership',
          role: 'company',
        },
        {
          id: 'volunteer',
          title: 'Volunteer',
          description: 'Offer time, logistics, creative skills, or hands-on support in Kyiv and beyond.',
          actionLabel: 'Join as a volunteer',
          role: 'volunteer',
        },
        {
          id: 'share',
          title: 'Share the story',
          description: 'Send this campaign to colleagues and friends so goodwill finds Country of Good Deeds.',
          actionLabel: 'Copy campaign link',
          isShare: true,
        },
      ],
      shareCopied: 'Campaign link copied — thank you for sharing.',
      selectorTitle: 'How would you like to help?',
      selectorSubtitle: 'Choose your path in three quick steps to tailor your inquiry below.',
      roles: {
        individual: {
          label: 'Individual',
          stepNote: 'Step 1 of 3 · Personal festive gift: receive verified details directly from our coordinator.',
          ctaText: 'Continue as an individual donor',
          topicValue: 'Individual festive contribution',
        },
        company: {
          label: 'Company',
          stepNote: 'Step 2 of 3 · Corporate social responsibility: connect your team with Ukrainian projects.',
          ctaText: 'Start a corporate partnership',
          topicValue: 'Corporate Social Responsibility (CSR) partnership',
        },
        volunteer: {
          label: 'Volunteer',
          stepNote: 'Step 3 of 3 · Hands-on care: share your availability and skills with the Kyiv team.',
          ctaText: 'Apply to volunteer with us',
          topicValue: 'Volunteering & community support',
        },
      },
    },
    feed: {
      kicker: "From Juliya's Feed",
      heading: 'Recent stories & reflections',
      intro:
        'Follow Juliya’s ongoing updates from Kyiv — including her recent story about two boys, Petryk and Pavlyk, preparing to seize their chance.',
      featuredQuote: '“Петрик і Павлик мають бути готовими до свого шансу!”',
      featuredContext: 'Featured LinkedIn topic — Petryk and Pavlyk',
      prevLabel: 'Previous post',
      nextLabel: 'Next post',
      playLabel: 'Start auto-slide',
      pauseLabel: 'Pause auto-slide',
      autoplayStatusOn: 'Auto-slide on',
      autoplayStatusOff: 'Auto-slide off',
      slideAnnouncement: (current, total) => `Showing LinkedIn post ${current} of ${total}`,
      fallbackAction: 'View on LinkedIn',
      fallbackNote: 'Embedded preview unavailable in this browser view — open the original post directly on LinkedIn.',
    },
    transparency: {
      kicker: 'How Your Gift Reaches People',
      heading: 'Clear coordination, human accountability',
      intro:
        'We do not publish speculative promises or unverified payment links online. Every contribution is coordinated personally and transparently.',
      steps: [
        {
          number: '01',
          title: 'You reach out & give',
          body: 'You contact Juliya directly to receive verified giving details or agree on a corporate or in-kind contribution.',
        },
        {
          number: '02',
          title: 'We coordinate with projects',
          body: 'Resources are matched directly with verified needs across children’s wards, orphanages, families, pensioners, social centres, and shelters.',
        },
        {
          number: '03',
          title: 'We report back',
          body: 'Donors and partner companies receive clear, honest updates showing how their support reached the people and projects involved.',
        },
      ],
      ctaLabel: 'Request giving details',
      topicValue: 'Request giving details',
    },
    faq: {
      kicker: 'Frequently Asked Questions',
      heading: 'Honest answers before you give',
      items: [
        {
          question: 'How can I make a donation this festive season?',
          answer:
            'Because we verify every contribution personally, please use the "Request giving details" button or contact Juliya directly by phone (+38 097 716 47 97) or email (active@marketing.ua) to receive current, verified requisites.',
        },
        {
          question: 'How can our company build a CSR partnership with Country of Good Deeds?',
          answer:
            'Businesses can sponsor seasonal gift initiatives, support specific social centres or children’s needs, or organize employee-giving campaigns. Select "Company" in the contact form and Juliya will prepare a tailored partnership conversation.',
        },
        {
          question: 'Can I volunteer my time or professional skills?',
          answer:
            'Yes. Volunteers help with project coordination, logistics, communications, cultural events, and seasonal deliveries in Kyiv and across partner regions. Choose "Volunteer" below to tell us how you would like to contribute.',
        },
        {
          question: 'Do you accept in-kind gifts such as warm clothes, food, or supplies?',
          answer:
            'Yes, when matched to current requests from orphanages, large families, pensioners, or animal shelters. Reach out first so we can confirm exact sizes, items, and delivery coordination to Obukhivske Shose 2 in Kyiv.',
        },
        {
          question: 'How do donors and partners receive reports on their support?',
          answer:
            'Juliya coordinates directly with each partner and donor to share transparent updates and documentation on how resources were delivered to the designated project.',
        },
        {
          question: 'What is the fastest way to reach Juliya directly?',
          answer:
            'You can call +38 097 716 47 97, email active@marketing.ua, or submit the contact form on this page.',
        },
      ],
    },
    contact: {
      kicker: 'Direct Contact',
      heading: 'Connect with Juliya in Kyiv',
      intro:
        'Ready to support a festive initiative, request giving details, or discuss a corporate partnership? Reach out directly.',
      phoneLabel: 'Work phone',
      phoneDisplay: '+38 097 716 47 97',
      addressLabel: 'Office address',
      addressDisplay: 'Kyiv, Obukhivske Shose 2',
      emailLabel: 'Email',
      emailDisplay: 'active@marketing.ua',
      kyivCardTitle: 'Kyiv · Obukhivske Shose 2',
      kyivCardSubtitle: 'Mykhailivka-Rubezhivka & Kyiv Coordination Hub',
      kyivCardNote:
        'All-Ukrainian internet charity project supporting communities across Ukraine for more than 10 years.',
      formTitle: 'Send a message to Juliya',
      nameLabel: 'Your name',
      namePlaceholder: 'Olena Kovalenko',
      emailFieldLabel: 'Your email',
      emailPlaceholder: 'olena@company.ua',
      roleLabel: 'I am a',
      roleOptions: {
        individual: 'Individual donor',
        company: 'Company / CSR partner',
        volunteer: 'Volunteer',
      },
      messageLabel: 'How would you like to connect?',
      messagePlaceholder:
        'Tell us if you are requesting giving details, proposing a corporate partnership, or offering volunteer help...',
      consentLabel: 'I agree that Juliya Olishevskaya may reply to my email regarding this inquiry.',
      submitLabel: 'Send message',
      mailtoFallbackLabel: 'Open in your email app instead',
      successTitle: 'Thank you — your message is ready',
      successBody:
        'We have validated your details below. Because this campaign site runs without storing personal data on a server, click below if your mail client did not open automatically, or email active@marketing.ua directly.',
      sendAnother: 'Edit or write another message',
    },
    footer: {
      wordmark: 'Країна добрих справ · Country of Good Deeds',
      tagline: 'All-Ukrainian Internet Charity Project · Kyiv, Ukraine',
      navHeading: 'Explore',
      contactHeading: 'Contact',
      credit: 'Concept campaign site designed by Michael',
    },
  },
  uk: {
    a11y: {
      skipToContent: 'Перейти до основного змісту',
      toolbarToggle: 'Налаштування доступності',
      toolbarLabel: 'Панель доступності',
      decreaseFont: 'A−',
      increaseFont: 'A+',
      highContrast: 'Високий контраст',
      readableFont: 'Читабельний шрифт',
      pauseAnimations: 'Вимкнути анімацію',
      reset: 'Скинути',
    },
    header: {
      brand: 'Країна добрих справ',
      navAbout: 'Про проєкт',
      navHelp: 'Кому допомагаємо',
      navStory: 'Кампанія',
      navWays: 'Як долучитися',
      navFeed: 'Дописи',
      navContact: 'Контакти',
      ctaGive: 'Підтримати зараз',
      langLabel: 'Перемикач мови',
    },
    hero: {
      projectHeadline: 'ВСЕУКРАЇНСЬКИЙ ІНТЕРНЕТ-ПРОЄКТ «КРАЇНА ДОБРИХ СПРАВ»',
      h1Line1: 'У святковий час щирість людей',
      h1Highlight: 'розквітає найсильніше',
      h1Line2: '— перетворімо її на живу підтримку.',
      subline:
        'Поєднуємо бізнес, благодійників і партнерів із українськими ініціативами допомоги дітям, родинам, самотнім пенсіонерам та притулкам по всій Україні.',
      ctaPrimary: 'Підтримати зараз',
      ctaSecondary: 'Стати партнером',
      handNote: 'Тепло з Києва для всієї України',
      pillars: ['Корпоративні партнерства', 'Відносини з донорами', 'Соціальний вплив'],
      yearsBadge: 'Понад 10 років допомоги Україні',
      portraitCaption: 'Юлія Олішевська · Київ, Україна',
    },
    meetJuliya: {
      kicker: 'Координаторка проєкту',
      heading: 'Знайомтеся: Юлія Олішевська',
      name: 'Юлія Олішевська',
      role: 'Волонтерка та координаторка благодійних проєктів',
      location: 'Михайлівка-Рубежівка, Київ, Україна',
      bannerQuote:
        'Поєдную бізнес, донорів і партнерів із українськими благодійними проєктами задля підтримки дітей і родин, які цього потребують.',
      aboutText:
        'Координаторка волонтерських і благодійних проєктів із досвідом у фандрейзингу, роботі з донорами та корпоративному партнерстві. Я координую благодійні ініціативи на підтримку дітей та родин в Україні, вибудовую взаємини з бізнесом і благодійниками та допомагаю поєднувати ресурси з тими, хто потребує підтримки. Відкрита до змістовних партнерств, програм корпоративної соціальної відповідальності та можливостей творити відчутний соціальний вплив.',
      experienceLabel: 'Досвід · Лют 2020 – наразі, Київ',
      experienceText:
        'Волонтер Благодійного проекту «Країна добрих справ», Лют 2020 – наразі, Київ. Вже понад 10 років ми плідно працюємо в Україні, надаючи допомогу тяжкохворим дітям, вихованцям дитячих будинків, багатодітним родинам. Також наш фонд активно підтримує самотніх пенсіонерів, інвалідів, соціальні центри, культурні проєкти, притулки для тварин.',
      educationLabel: 'Освіта',
      educationValue: 'Педагогічний університет ім. М. П. Драгоманова',
      numeralValue: '10+',
      numeralCaption: 'років плідної праці в Україні',
    },
    whoWeHelp: {
      kicker: 'Кому ми допомагаємо',
      heading: 'Сім напрямків турботи, що триває щодня',
      intro:
        'Кожне партнерство та святковий внесок спрямовуються на реальну адресну підтримку через нашу київську мережу координації.',
      tiles: [
        {
          id: 'ill-children',
          title: 'Тяжкохворі діти',
          sentence: 'Поруч із родинами у складні дні — з вчасною підтримкою лікування та турботою.',
          revealNote: 'Координація допомоги для лікування й відновлення',
        },
        {
          id: 'orphanages',
          title: 'Вихованці дитячих будинків',
          sentence: 'Допомагаємо таким хлопцям, як Петрик і Павлик, бути готовими до свого шансу.',
          revealNote: 'Підтримка розвитку, навчання й святкового тепла',
        },
        {
          id: 'large-families',
          title: 'Багатодітні родини',
          sentence: 'Приносимо побутову опору та відчуття свята у великі українські сім’ї.',
          revealNote: 'Сезонні набори та необхідні речі для дому',
        },
        {
          id: 'pensioners',
          title: 'Самотні пенсіонери',
          sentence: 'Дбаємо, щоб літні люди не почувалися забутими і мали поруч уважне плече.',
          revealNote: 'Теплі візити, пакунки турботи й жива увага',
        },
        {
          id: 'disabilities',
          title: 'Люди з інвалідністю',
          sentence: 'Підтримуємо гідність, мобільність і рівну участь у повсякденному житті громади.',
          revealNote: 'Адресна допомога відповідно до реальних потреб',
        },
        {
          id: 'social-cultural',
          title: 'Соціальні центри й культурні проєкти',
          sentence: 'Підсилюємо простори, де оживають спільноти, творчість і взаємна підтримка.',
          revealNote: 'Ресурси для локальних центрів і культури',
        },
        {
          id: 'animal-shelters',
          title: 'Притулки для тварин',
          sentence: 'Простягаємо руку доброти врятованим тваринам, які зимують під опікою волонтерів.',
          revealNote: 'Корм, утеплення та підтримка волонтерських притулків',
        },
      ],
    },
    festiveMoment: {
      posterKicker: 'Святкова благодійна кампанія',
      posterHeadline: 'ПЕРЕТВОРІМО СВЯТКОВЕ ДОБРО НА РЕАЛЬНУ ОПОРУ',
      posterSubline:
        'Коли серця відкриті до допомоги, щира історія та чітка координація спрямовують підтримку саме туди, де на неї чекають.',
      storyKicker: 'Відеоісторія кампанії',
      storyHeading: 'Фільм, що допомагає добру знайти шлях',
      storyParagraph:
        'У святковий період люди прагнуть підтримати інших — їм важливо побачити живі історії й розуміти, кому саме вони допомагають. Майбутній відеоролик кампанії створений, аби перетворювати добрі наміри на відчутну підтримку.',
      videoCaption: 'Відеоісторія кампанії — незабаром.',
      videoPlayLabel: 'Переглянути слот відеоісторії',
      videoCloseLabel: 'Закрити попередній перегляд',
      videoComingSoonTitle: 'Відеоісторія кампанії — незабаром',
      videoComingSoonText:
        'Цей плеєр готовий для фінального MP4-файлу або YouTube-відео з субтитрами українською та англійською мовами.',
      videoTrackLabel: 'Підтримка субтитрів (UA / EN)',
      candleHeading: 'Запаліть свічку доброти',
      candlePrompt:
        'Подаруйте тиху мить тепла дітям, родинам і людям поважного віку в Україні.',
      candleButtonOff: 'Запалити свічку',
      candleButtonOn: 'Свічка тепла запалена',
      candleThankYou:
        'Дякуємо, що запалили свічку доброти. Коли будете готові перетворити тепло на дію — зв’яжіться з Юлією нижче.',
    },
    waysToHelp: {
      kicker: 'Як можна допомогти',
      heading: 'Кожен внесок зміцнює спільну справу',
      intro:
        'Оберіть зручний формат участі — приватна підтримка, корпоративне партнерство або волонтерська допомога в Києві та онлайн.',
      cards: [
        {
          id: 'give',
          title: 'Зробити внесок',
          description: 'Отримайте перевірені реквізити для святкової підтримки безпосередньо від Юлії.',
          actionLabel: 'Запитати реквізити',
          role: 'individual',
        },
        {
          id: 'partner',
          title: 'Партнерство для бізнесу',
          description: 'Створіть спільну програму КСВ, корпоративний збір або адресну підтримку проєкту.',
          actionLabel: 'Обговорити партнерство',
          role: 'company',
        },
        {
          id: 'volunteer',
          title: 'Стати волонтером',
          description: 'Допоможіть часом, логістикою, професійними навичками або участю в подіях.',
          actionLabel: 'Долучитися як волонтер',
          role: 'volunteer',
        },
        {
          id: 'share',
          title: 'Поширити історію',
          description: 'Поділіться сторінкою з колегами та друзями, щоб про проєкт дізналися більше людей.',
          actionLabel: 'Скопіювати посилання',
          isShare: true,
        },
      ],
      shareCopied: 'Посилання скопійовано — дякуємо за підтримку!',
      selectorTitle: 'Як саме ви хотіли б допомогти?',
      selectorSubtitle: 'Оберіть роль у три кроки, і форма нижче автоматично підлаштується під ваш запит.',
      roles: {
        individual: {
          label: 'Приватна особа',
          stepNote: 'Крок 1 з 3 · Особистий внесок: отримайте офіційні реквізити напряму від координаторки.',
          ctaText: 'Продовжити як благодійник',
          topicValue: 'Приватний святковий внесок',
        },
        company: {
          label: 'Компанія',
          stepNote: 'Крок 2 з 3 · Корпоративна соціальна відповідальність: поєднайте команду з українськими проєктами.',
          ctaText: 'Запропонувати партнерство бізнесу',
          topicValue: 'Корпоративне партнерство (КСВ)',
        },
        volunteer: {
          label: 'Волонтер',
          stepNote: 'Крок 3 з 3 · Волонтерська участь: розкажіть про свій час та навички команді в Києві.',
          ctaText: 'Заповнити заявку волонтера',
          topicValue: 'Волонтерська допомога',
        },
      },
    },
    feed: {
      kicker: 'Зі стрічки Юлії',
      heading: 'Останні дописи та історії',
      intro:
        'Слідкуйте за живими новинами Юлії з Києва — зокрема за недавнім дописом про двох хлопчиків, Петрика й Павлика.',
      featuredQuote: '«Петрик і Павлик мають бути готовими до свого шансу!»',
      featuredContext: 'Актуальна тема у LinkedIn — Петрик і Павлик',
      prevLabel: 'Попередній допис',
      nextLabel: 'Наступний допис',
      playLabel: 'Увімкнути автопрокрутку',
      pauseLabel: 'Пауза автопрокрутки',
      autoplayStatusOn: 'Автопрокрутку увімкнено',
      autoplayStatusOff: 'Автопрокрутку вимкнено',
      slideAnnouncement: (current, total) => `Показано допис у LinkedIn ${current} з ${total}`,
      fallbackAction: 'Відкрити у LinkedIn',
      fallbackNote: 'Вбудований перегляд недоступний у цьому вікні — відкрийте допис безпосередньо в LinkedIn.',
    },
    transparency: {
      kicker: 'Як ваша допомога доходить до людей',
      heading: 'Прозора координація та жива звітність',
      intro:
        'Ми не розміщуємо неперевірених платіжних посилань чи гучних цифр. Кожен внесок узгоджується особисто й прозоро.',
      steps: [
        {
          number: '01',
          title: 'Ви звертаєтесь і підтримуєте',
          body: 'Ви зв’язуєтеся з Юлією напряму, щоб отримати актуальні реквізити або узгодити корпоративну чи речову допомогу.',
        },
        {
          number: '02',
          title: 'Ми координуємо передачу',
          body: 'Ресурси спрямовуються на підтверджені запити лікарень, дитбудинків, родин, літніх людей, соціальних центрів і притулків.',
        },
        {
          number: '03',
          title: 'Ми звітуємо про результат',
          body: 'Благодійники та компанії-партнери отримують чесний зворотний зв’язок про те, як саме їхня підтримка допомогла людям.',
        },
      ],
      ctaLabel: 'Запитати реквізити для допомоги',
      topicValue: 'Запит реквізитiв для допомоги',
    },
    faq: {
      kicker: 'Часті запитання',
      heading: 'Чесні відповіді перед тим, як підтримати',
      items: [
        {
          question: 'Як зробити благодійний внесок у цей святковий сезон?',
          answer:
            'Ми координуємо кожен внесок особисто, тож натисніть «Запитати реквізити для допомоги» або зверніться до Юлії за телефоном +38 097 716 47 97 чи поштою active@marketing.ua.',
        },
        {
          question: 'Як бізнес може налагодити корпоративне партнерство?',
          answer:
            'Компанії можуть підтримати святкові збори, взяти шефство над соціальним центром чи конкретним напрямком або залучити команду працівників. Оберіть варіант «Компанія» у формі нижче.',
        },
        {
          question: 'Чи можна долучитися як волонтер?',
          answer:
            'Так. Волонтери допомагають із координацією, логістикою, комунікаціями, культурними подіями та святковими передачами в Києві й партнерських громадах.',
        },
        {
          question: 'Чи приймаєте ви натуральну допомогу (речі, продукти, корми)?',
          answer:
            'Так, відповідно до актуальних запитів від дитбудинків, багатодітних родин, пенсіонерів і притулків для тварин. Попередньо зв’яжіться з нами, щоб узгодити перелік і передачу на Обухівське шосе, 2 у Києві.',
        },
        {
          question: 'Як благодійники та партнери отримують звітність?',
          answer:
            'Юлія підтримує прямий зв’язок із кожним партнером і благодійником та ділиться прозорим підтвердженням переданої допомоги.',
        },
        {
          question: 'Як найшвидше зв’язатися з Юлією напряму?',
          answer:
            'Зателефонуйте на +38 097 716 47 97, напишіть на active@marketing.ua або скористайтеся контактною формою на цій сторінці.',
        },
      ],
    },
    contact: {
      kicker: 'Прямі контакти',
      heading: 'Зв’яжіться з Юлією у Києві',
      intro:
        'Готові підтримати святкову ініціативу, запросити реквізити чи обговорити корпоративне партнерство? Напишіть або зателефонуйте напряму.',
      phoneLabel: 'Робочий телефон',
      phoneDisplay: '+38 097 716 47 97',
      addressLabel: 'Адреса',
      addressDisplay: 'Київ, Обухівське шосе 2',
      emailLabel: 'Електронна пошта',
      emailDisplay: 'active@marketing.ua',
      kyivCardTitle: 'Київ · Обухівське шосе, 2',
      kyivCardSubtitle: 'Михайлівка-Рубежівка та київський координаційний осередок',
      kyivCardNote:
        'Всеукраїнський інтернет-проєкт, що вже понад 10 років об’єднує небайдужих людей для допомоги по всій Україні.',
      formTitle: 'Написати повідомлення Юлії',
      nameLabel: 'Ваше ім’я',
      namePlaceholder: 'Олена Коваленко',
      emailFieldLabel: 'Електронна пошта',
      emailPlaceholder: 'olena@company.ua',
      roleLabel: 'Хто ви',
      roleOptions: {
        individual: 'Приватний благодійник',
        company: 'Компанія / КСВ-партнер',
        volunteer: 'Волонтер',
      },
      messageLabel: 'Чим ви хочете допомогти або про що запитати?',
      messagePlaceholder:
        'Напишіть, чи потрібні вам реквізити, плануєте корпоративну ініціативу або готові стати волонтером...',
      consentLabel: 'Погоджуюсь, щоб Юлія Олішевська відповіла мені на вказану пошту щодо цього звернення.',
      submitLabel: 'Надіслати звернення',
      mailtoFallbackLabel: 'Відкрити у поштовому клієнті',
      successTitle: 'Дякуємо — ваше звернення підготовлено',
      successBody:
        'Дані перевірено. Оскільки сайт працює без серверного збереження заявок, скористайтеся кнопкою нижче для надсилання через ваш поштовий клієнт або напишіть на active@marketing.ua.',
      sendAnother: 'Редагувати або написати ще раз',
    },
    footer: {
      wordmark: 'Країна добрих справ · Country of Good Deeds',
      tagline: 'Всеукраїнський інтернет-проєкт благодійності · Київ, Україна',
      navHeading: 'Розділи',
      contactHeading: 'Контакти',
      credit: 'Concept campaign site designed by Michael',
    },
  },
};
