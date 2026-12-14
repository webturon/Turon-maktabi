import type { Dict } from './uz'

/** English dictionary. Same keys as uz.ts; program details are sample copy. */
export const en: Dict = {
  meta: {
    title: 'Turon Odob-ilm Private School — Uzbekistan District branch',
    description:
      'Turon Odob-ilm Private School: modern education and moral upbringing under one roof. Primary, middle and high school, foreign languages, admissions and contacts.',
    ogLocale: 'en_US',
    keywords: [
      'Turon Odob-ilm',
      'private school',
      'school in Uzbekistan District',
      'Yaypan school',
      'private school Fergana',
      'school admissions',
    ],
  },

  school: {
    fullName: 'Turon Odob-ilm Private School',
    subtitle: 'private school',
    branch: 'Uzbekistan District branch',
    // from TZ §4 (English section)
    address1: '94 Ziyokor Street, Yaypan-guzar MFY',
    address2: 'Uzbekistan District, Fergana Region',
    locality: 'Uzbekistan District',
    region: 'Fergana Region',
    hours: [
      { days: 'Monday – Friday', time: '09:00 – 17:00' },
      { days: 'Saturday', time: '09:00 – 12:00' },
    ],
  },

  ui: {
    quoteOpen: '“',
    quoteClose: '”',
    skip: 'Skip to main content',
    home: 'Turon Odob-ilm — home',
    logoAlt: 'Turon Odob-ilm Private School logo',
    mainNav: 'Main menu',
    mobileNav: 'Mobile menu',
    menu: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    stages: 'School stages',
    enlarge: 'enlarge',
    gallery: 'Gallery',
    close: 'Close',
    prev: 'Previous photo',
    next: 'Next photo',
    linkSoon: 'link coming soon',
  },

  nav: [
    { href: '#maktab', label: 'About' },
    { href: '#tamoyillar', label: 'Values', wideOnly: true },
    { href: '#talim', label: 'Programs' },
    { href: '#afzalliklar', label: 'Why us' },
    { href: '#jamoa', label: 'Team' },
    { href: '#galereya', label: 'Gallery' },
    { href: '#aloqa', label: 'Contact' },
  ],

  cta: { href: '#qabul', label: 'Apply now' },

  hero: {
    kicker: 'Private school · Uzbekistan District',
    title: ['Character and knowledge —', 'two wings', 'for the future'],
    lead: 'At Turon Odob-ilm, your child gains deep knowledge together with good character, independent thinking and a sense of responsibility. We spark a love of learning and help every child grow into a good person.',
    secondary: { href: '#maktab', label: 'About the school' },
    image: { src: '/images/hero-writing', alt: 'A pupil writing carefully in a notebook' },
    caption: 'Every lesson is a step into the future',
    seal: 'TURON ODOB-ILM · PRIVATE SCHOOL · ',
    pillars: [
      { title: 'Character', text: 'good manners and respect' },
      { title: 'Knowledge', text: 'deep, solid learning' },
      { title: 'Upbringing', text: 'moral and spiritual growth' },
      { title: 'Modern education', text: 'skills for a new age' },
    ],
  },

  about: {
    kicker: 'About the school',
    title: 'We teach knowledge and raise good people',
    lead: 'Turon Odob-ilm is a private school that combines modern education with national and moral upbringing. Our belief is simple: knowledge ennobles a person only when it goes hand in hand with good character.',
    body: 'Our branch in Uzbekistan District aims to be a place parents can trust and a warm, safe home for children. We give every pupil individual attention, treat every lesson with responsibility and work closely with families.',
    mission: 'Our goal is to raise an educated, well-mannered generation that serves its country.',
    missionLabel: 'Our mission',
    image: { src: '/images/teacher-reading', alt: 'A teacher reading a book with a pupil' },
    pillars: [
      {
        title: 'Character',
        text: 'Respect, modesty and good manners are the foundation of every school day.',
      },
      {
        title: 'Knowledge',
        text: 'Studying subjects in depth, with a culture of asking questions and thinking.',
      },
      {
        title: 'Upbringing',
        text: 'Caring for each child’s moral growth together with the family.',
      },
      {
        title: 'Modern education',
        text: 'New teaching methods, digital skills and foreign languages.',
      },
    ],
  },

  philosophy: {
    kicker: 'Our values',
    title: 'Five qualities we nurture',
    lead: 'Every lesson, conversation and event at our school rests on these values.',
    items: [
      {
        title: 'Knowledge and reflection',
        text: 'We teach understanding, not memorising. Pupils ask questions, look for evidence and reach their own conclusions.',
        image: { src: '/images/library', alt: 'A library full of bookshelves' },
      },
      {
        title: 'Manners and upbringing',
        text: 'Respect for elders, kindness to the young, honesty in word and deed. Upbringing begins at home and continues at school.',
        image: { src: '/images/family', alt: 'A father with his children' },
      },
      {
        title: 'Independent thinking',
        text: 'Children learn to speak their minds, listen to others and make sound decisions.',
        image: { src: '/images/reading-sunset', alt: 'A child reading a book at sunset' },
      },
      {
        title: 'Responsibility',
        text: 'Owning your time, your tasks and your word starts with small daily habits.',
        image: { src: '/images/students-writing', alt: 'Pupils writing during a lesson' },
      },
      {
        title: 'A modern outlook',
        text: 'Digital literacy, foreign languages and an open view of the world — without forgetting national values.',
        image: { src: '/images/coding', alt: 'A coding class on a computer' },
      },
    ],
  },

  programs: {
    kicker: 'Programs',
    title: 'A path for every age',
    lead: 'Each stage of school is shaped around the child’s age, interests and abilities.',
    stages: [
      {
        grades: 'Grades 1–4',
        title: 'Primary school',
        motto: 'The foundation years',
        text: 'Reading, writing and numeracy, discovering the world around us, and lessons in good manners. Our first task is for children to love school.',
        image: { src: '/images/primary-class', alt: 'Primary pupils raising their hands in class' },
      },
      {
        grades: 'Grades 5–9',
        title: 'Middle school',
        motto: 'The thinking years',
        text: 'Mathematics and sciences, native language and literature, foreign languages. Putting knowledge into practice through projects and experiments.',
        image: { src: '/images/middle-maps', alt: 'Pupils working together over a map' },
      },
      {
        grades: 'Grades 10–11',
        title: 'High school',
        motto: 'The years of choice',
        text: 'Advanced subjects, university preparation and guidance in choosing a career.',
        image: { src: '/images/senior-class', alt: 'High school students in class' },
      },
    ],
    tracks: [
      { title: 'Foreign languages', text: 'English and Russian, with a focus on speaking.' },
      { title: 'Ethics and values', text: 'Manners lessons, reading and national values.' },
      { title: 'Digital skills', text: 'Computer literacy and the basics of programming.' },
      { title: 'Sport and the arts', text: 'Physical education, art and clubs by interest.' },
    ],
    note: 'Ask our admissions office for the exact list of grades, subjects and clubs.',
  },

  advantages: {
    kicker: 'Why Turon?',
    title: 'We focus on what matters most for your child',
    lead: 'Choosing a school is one of the most important decisions a family makes. Here is what sets us apart:',
    image: {
      src: '/images/classroom-lesson',
      alt: 'A teacher giving a lesson while pupils listen',
    },
    quote: 'A child who loves school will love learning.',
    items: [
      {
        icon: 'person',
        title: 'Attention to every child',
        text: 'Teachers know each pupil’s strengths and needs and follow their progress.',
      },
      {
        icon: 'bulb',
        title: 'Modern teaching',
        text: 'Interactive lessons, project work and digital tools make knowledge engaging and clear.',
      },
      {
        icon: 'heart',
        title: 'Strong moral education',
        text: 'Manners, respect and honesty are not just on the timetable — they are part of every school day.',
      },
      {
        icon: 'home',
        title: 'A warm, safe environment',
        text: 'In a calm and caring atmosphere children feel free and want to learn.',
      },
      {
        icon: 'book',
        title: 'Knowledge and practice',
        text: 'Theory is reinforced by practice: experiments, projects and presentations.',
      },
      {
        icon: 'sprout',
        title: 'All-round development',
        text: 'Through sport, the arts and clubs, children discover their talents.',
      },
    ],
  },

  gallery: {
    kicker: 'School life',
    title: 'Moments from our everyday life',
    // Remove this line once real school photos replace the sample ones.
    note: 'Photos are shown as examples.',
    items: [
      { src: '/images/g-drawing', alt: 'Pupils drawing during a lesson', caption: 'In class' },
      { src: '/images/g-library', alt: 'A pupil in a library aisle', caption: 'Library' },
      { src: '/images/g-classroom', alt: 'A bright, tidy classroom', caption: 'Our classrooms' },
      {
        src: '/images/g-outdoor',
        alt: 'Children playing outdoors with a colourful parachute',
        caption: 'Outdoors',
      },
      {
        src: '/images/g-reading',
        alt: 'Children reading magazines and books together',
        caption: 'Reading hour',
      },
      { src: '/images/g-lab', alt: 'Glassware in a chemistry lab', caption: 'Science lab' },
      {
        src: '/images/g-excursion',
        alt: 'A child feeding a deer on a field trip',
        caption: 'In nature',
      },
      {
        src: '/images/g-physics',
        alt: 'Physics formulas on a blackboard',
        caption: 'Physics lesson',
      },
    ],
  },

  admission: {
    kicker: 'Admissions',
    title: 'The right choice for your child’s future!',
    lead: 'Leave a request and our admissions office will contact you with details about admission requirements, grades and visiting the school.',
    image: { src: '/images/backpacks', alt: 'Children with backpacks walking to school' },
    steps: [
      { title: 'Leave a request', text: 'Fill in the form and send it via Telegram.' },
      { title: 'We talk', text: 'Our admissions office contacts you and answers your questions.' },
      { title: 'Visit the school', text: 'Meet the classrooms and teachers in person.' },
    ],
    callLabel: 'Or call us',
    message: {
      greeting: 'Hello! Admission request:',
      parent: 'Parent',
      phone: 'Phone',
      child: 'Child',
      note: 'Comment',
      via: '(sent from the Turon Odob-ilm website)',
    },
    form: {
      title: 'Admission request',
      intro:
        'Your details are not stored on this site — they only appear in the message you send in Telegram.',
      fields: {
        parentName: { label: 'Parent’s name', placeholder: 'e.g. Dilnoza Karimova' },
        phone: { label: 'Phone number', placeholder: '+998 90 123 45 67' },
        childName: { label: 'Child’s name', placeholder: 'e.g. Aziza' },
        note: {
          label: 'Question or comment',
          optional: 'optional',
          placeholder: 'e.g. What are the admission requirements for grade 3?',
        },
      },
      errors: {
        parentName: 'Please enter your name.',
        phone: 'Please enter the full phone number, e.g. +998 90 123 45 67.',
        childName: 'Please enter your child’s name.',
      },
      submit: 'Send via Telegram',
      hint: 'Telegram opens with the message ready to send.',
      opened: {
        title: 'Telegram is open',
        chat: 'Your message is typed in the chat. Press “Send” in Telegram to deliver it to the school.',
        share: 'In the window that opened, choose the school chat and send the message.',
        copied: 'The message was also copied: if it does not appear in Telegram, paste it.',
        reopen: 'Open Telegram again',
        copy: 'Copy text',
        copyDone: 'Copied',
        edit: 'Edit request',
      },
      blockedTitle: 'Telegram did not open',
      blocked:
        'Your browser blocked the new window. Open Telegram with the button below, or copy the text and send it.',
    },
  },

  contact: {
    kicker: 'Contact',
    title: 'Get in touch',
    lead: 'Have a question? Call us, write on Telegram or visit the school.',
    labels: {
      address: 'Address',
      phone: 'Phone',
      hours: 'Opening hours',
      telegram: 'Telegram',
      instagram: 'Instagram',
    },
    actions: { call: 'Call', write: 'Write on Telegram', map: 'Open map' },
    mapTitle: 'Branch location',
    google: 'Google Maps',
    yandex: 'Yandex Maps',
  },

  team: {
    kicker: 'Our team',
    title: 'Leadership and teachers',
    lead: 'The people who lead the school and work with your children every day.',
    leadersTitle: 'Leadership',
    teachersTitle: 'Teachers',
    pending: 'Details coming soon',
    note: 'Names, photos and details of the leadership and teachers will be added once the school confirms them.',
    leaders: [
      { name: '', role: 'Director', bio: '', photo: '' },
      { name: '', role: 'Deputy Director for Academic Affairs', bio: '', photo: '' },
      { name: '', role: 'Deputy Director for Moral and Educational Work', bio: '', photo: '' },
    ],
    teachers: [
      { name: '', subject: 'Uzbek language and literature', role: 'Senior teacher', photo: '' },
      { name: '', subject: 'Mathematics', role: 'Senior teacher', photo: '' },
      { name: '', subject: 'English', role: 'Senior teacher', photo: '' },
      { name: '', subject: 'Russian', role: 'Senior teacher', photo: '' },
      { name: '', subject: 'Physics', role: 'Senior teacher', photo: '' },
      { name: '', subject: 'Primary school', role: 'Senior teacher', photo: '' },
    ],
  },

  assistant: {
    open: 'Ask a question',
    openLabel: 'Open the assistant',
    title: 'Turon assistant',
    subtitle: 'Answers from the information on this site',
    close: 'Close the assistant',
    greeting:
      'Hello! I answer questions about the school using the information on this site: address, opening hours, admission, classes and more. If I can’t find an answer, I’ll help you contact the administrator.',
    placeholder: 'Type your question…',
    send: 'Send',
    you: 'You',
    bot: 'Assistant',
    typing: 'Typing…',
    suggestionsLabel: 'Quick questions',
    suggestions: [
      'Where is the school?',
      'Opening hours?',
      'How does admission work?',
      'Which grades do you teach?',
      'How much are the fees?',
    ],
    fallback:
      'Sorry, the site has no answer to this question. The administrator can tell you exactly — write on Telegram or call.',
    adminTelegram: 'Message the administrator',
    adminCall: 'Call',
    adminMessage: 'Hello! A question from the website:',
    topics: {
      greeting: {
        keys: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'],
        answer:
          'Hello! How can I help? Ask about the address, opening hours, admission or classes.',
      },
      thanks: {
        keys: ['thank', 'thx'],
        answer: 'You’re welcome! Write any time you have another question.',
      },
      address: {
        keys: [
          'address',
          'where',
          'location',
          'located',
          'map',
          'directions',
          'get there',
          'find you',
        ],
        answer: 'School address: {address}.',
        actions: [{ label: 'Open map', href: '{map}' }],
      },
      hours: {
        keys: [
          'opening hours',
          'hours',
          'open',
          'schedule',
          'working time',
          'saturday',
          'sunday',
          'weekend',
          'what time',
        ],
        answer: 'Opening hours:\n{hours}',
      },
      phone: {
        keys: ['phone', 'call', 'number', 'contact', 'reach', 'talk to'],
        answer: 'Phone: {phone}\nTelegram: {telegram}',
        actions: [
          { label: 'Call', href: '{tel}' },
          { label: 'Write on Telegram', href: '{telegram}' },
        ],
      },
      price: {
        keys: ['price', 'fee', 'cost', 'tuition', 'how much', 'pay', 'discount'],
        answer:
          'The site has no information on tuition fees or discounts. The administrator will tell you the exact amount.',
        admin: true,
      },
      admission: {
        keys: [
          'admission',
          'admit',
          'apply',
          'application',
          'enrol',
          'enroll',
          'register',
          'document',
          'interview',
          'join',
          'entrance',
        ],
        answer:
          'How admission works:\n{steps}\n\nThe admissions office will explain the requirements and the documents needed.',
        actions: [{ label: 'Apply', href: '#qabul' }],
      },
      programs: {
        keys: [
          'class',
          'grade',
          'program',
          'subject',
          'curriculum',
          'primary',
          'secondary',
          'high school',
          'language',
          'club',
          'english',
          'russian',
          'math',
          'sport',
        ],
        answer:
          'Stages of study shown on the site:\n{stages}\n\nExtra tracks: {tracks}.\n\n{programsNote}',
        actions: [{ label: 'Programs', href: '#talim' }],
      },
      about: {
        keys: [
          'about the school',
          'mission',
          'goal',
          'values',
          'principle',
          'philosophy',
          'character',
          'upbringing',
        ],
        answer: '{mission}\n\nOur principles: {values}.',
        actions: [{ label: 'About the school', href: '#maktab' }],
      },
      advantages: {
        keys: ['why', 'advantage', 'benefit', 'different'],
        answer: 'What makes us different:\n{advantages}',
        actions: [{ label: 'Why us', href: '#afzalliklar' }],
      },
      team: {
        keys: ['teacher', 'staff', 'director', 'principal', 'faculty', 'team', 'leadership'],
        answer: '{teamNote}',
        actions: [{ label: 'Leadership and teachers', href: '#jamoa' }],
      },
      social: {
        keys: ['social', 'channel'],
        answer: 'Telegram: {telegram}\nInstagram: {instagram}',
        actions: [{ label: 'Write on Telegram', href: '{telegram}' }],
      },
      gallery: {
        keys: ['photo', 'gallery', 'picture', 'image', 'video'],
        answer: 'Photos of school life are in the “Gallery” section. {galleryNote}',
        actions: [{ label: 'Gallery', href: '#galereya' }],
      },
    },
  },

  footer: {
    about:
      'A private school that brings together modern education and moral upbringing. An educated, well-mannered and responsible generation is our goal.',
    motto: 'First manners, then knowledge.',
    sections: 'Sections',
    contact: 'Contact',
    social: 'Social media',
    rights: 'All rights reserved.',
    top: 'Back to top',
  },
}
