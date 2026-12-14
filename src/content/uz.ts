/**
 * Uzbek (Latin) dictionary — the reference for the shape of every language.
 * ru.ts and en.ts must have exactly the same keys (TypeScript checks this).
 *
 * Uzbek letters use the typographic marks: o‘ g‘ (U+2018) and the
 * apostrophe ’ (U+2019) as in ta’lim, mas’uliyat.
 *
 * Program details and advantages are editable sample copy: the school's
 * technical specification does not list exact programs. Check them with the
 * school before launch (in all three languages).
 */

/** One thing the site assistant can answer. */
export type AssistantTopic = {
  /**
   * Words that point to this topic. Matched at the start of a word in the
   * visitor's question, so a stem ("manzil") also finds "manzili".
   * Apostrophes are ignored (o‘ = o' = o). Keys of all three languages are
   * used on every page, the answer is in the page's language.
   */
  keys: string[]
  /**
   * {address} {hours} {phone} {telegram} {instagram} {steps} {stages} {tracks}
   * {programsNote} {mission} {values} {advantages} {teamNote} {galleryNote}
   * are filled in from the rest of the site, so facts live in one place.
   */
  answer: string
  /** Buttons under the answer. href: "#section", "{map}", "{tel}", "{telegram}". */
  actions?: { label: string; href: string }[]
  /** Also offer to contact the administrator (the site has no answer). */
  admin?: boolean
}

/** Keeps the topic ids, so ru/en must define the same topics. */
const topics = <T extends Record<string, AssistantTopic>>(
  t: T
): { [K in keyof T]: AssistantTopic } => t

export const uz = {
  meta: {
    title: 'Turon Odob-ilm xususiy maktabi — O‘zbekiston tumani filiali',
    description:
      'Turon Odob-ilm xususiy maktabi: zamonaviy ta’lim va milliy-ma’naviy tarbiya bir maskanda. Boshlang‘ich, o‘rta va yuqori sinflar, xorijiy tillar, qabul va aloqa ma’lumotlari.',
    ogLocale: 'uz_UZ',
    keywords: [
      'Turon Odob-ilm',
      'xususiy maktab',
      'O‘zbekiston tumani maktab',
      'Yaypan maktab',
      'Farg‘ona xususiy maktab',
      'maktabga qabul',
    ],
  },

  school: {
    fullName: 'Turon Odob-ilm xususiy maktabi',
    subtitle: 'xususiy maktabi',
    branch: 'O‘zbekiston tumani filiali',
    // from TZ §4
    address1: 'Yaypan-guzar MFY, Ziyokor ko‘chasi, 94-uy',
    address2: 'O‘zbekiston tumani, Farg‘ona viloyati',
    locality: 'O‘zbekiston tumani',
    region: 'Farg‘ona viloyati',
    hours: [
      { days: 'Dushanba – Juma', time: '09:00 – 17:00' },
      { days: 'Shanba', time: '09:00 – 12:00' },
    ],
  },

  ui: {
    quoteOpen: '«',
    quoteClose: '»',
    skip: 'Asosiy mazmunga o‘tish',
    home: 'Turon Odob-ilm — bosh sahifa',
    logoAlt: 'Turon Odob-ilm xususiy maktabi logotipi',
    mainNav: 'Asosiy menyu',
    mobileNav: 'Mobil menyu',
    menu: 'Menyu',
    openMenu: 'Menyuni ochish',
    closeMenu: 'Menyuni yopish',
    language: 'Til',
    stages: 'Ta’lim bosqichlari',
    enlarge: 'kattalashtirish',
    gallery: 'Galereya',
    close: 'Yopish',
    prev: 'Oldingi surat',
    next: 'Keyingi surat',
    linkSoon: 'havola tez orada',
  },

  nav: [
    { href: '#maktab', label: 'Maktab haqida' },
    // wideOnly: left out of the desktop header below 1536px, where it does not fit.
    { href: '#tamoyillar', label: 'Tamoyillar', wideOnly: true },
    { href: '#talim', label: 'Ta’lim' },
    { href: '#afzalliklar', label: 'Afzalliklar' },
    { href: '#jamoa', label: 'Ustozlar' },
    { href: '#galereya', label: 'Galereya' },
    { href: '#aloqa', label: 'Aloqa' },
  ],

  cta: { href: '#qabul', label: 'Qabulga yozilish' },

  hero: {
    kicker: 'Xususiy maktab · O‘zbekiston tumani filiali',
    title: ['Odob va ilm —', 'kelajakka', 'ikki qanot'],
    lead: 'Turon Odob-ilm maktabida farzandingiz chuqur bilim bilan birga go‘zal xulq, mustaqil fikr va mas’uliyatni o‘rganadi. Biz har bir bolani ilmga qiziqtiramiz va yaxshi inson bo‘lib ulg‘ayishiga yordam beramiz.',
    secondary: { href: '#maktab', label: 'Maktab haqida' },
    image: { src: '/images/hero-writing', alt: 'Daftariga diqqat bilan yozayotgan o‘quvchi' },
    caption: 'Har bir dars — kelajakka qo‘yilgan qadam',
    seal: 'TURON ODOB-ILM · XUSUSIY MAKTABI · ',
    pillars: [
      { title: 'Odob', text: 'go‘zal xulq va hurmat' },
      { title: 'Ilm', text: 'chuqur va puxta bilim' },
      { title: 'Tarbiya', text: 'ma’naviy kamolot' },
      { title: 'Zamonaviy ta’lim', text: 'yangi davr ko‘nikmalari' },
    ],
  },

  about: {
    kicker: 'Maktab haqida',
    title: 'Bilim beramiz, inson tarbiyalaymiz',
    lead: 'Turon Odob-ilm — zamonaviy ta’lim va milliy-ma’naviy tarbiyani birga beradigan xususiy maktab. Ishonchimiz oddiy: ilm odob bilan birga bo‘lgandagina insonni ulug‘laydi.',
    body: 'O‘zbekiston tumanidagi filialimiz ota-onalar uchun ishonchli, bolalar uchun esa iliq va xavfsiz maskan bo‘lishni maqsad qilgan. Har bir o‘quvchiga alohida e’tibor, har bir darsga mas’uliyat bilan yondashamiz, oila bilan yelkama-yelka ishlaymiz.',
    mission: 'Maqsadimiz — ilmli, odobli va yurtiga naf keltiradigan avlodni tarbiyalash.',
    missionLabel: 'Missiyamiz',
    image: {
      src: '/images/teacher-reading',
      alt: 'Ustoz o‘quvchi qiz bilan birga kitob o‘qimoqda',
    },
    pillars: [
      {
        title: 'Odob',
        text: 'Hurmat, kamtarlik va go‘zal xulq — maktabdagi har bir kunimizning asosi.',
      },
      {
        title: 'Ilm',
        text: 'Fanlarni chuqur o‘rganish, savol berish va tafakkur qilish madaniyati.',
      },
      { title: 'Tarbiya', text: 'Oila bilan hamkorlikda bolaning ma’naviy kamolotiga e’tibor.' },
      {
        title: 'Zamonaviy ta’lim',
        text: 'Yangi o‘qitish usullari, raqamli ko‘nikmalar va xorijiy tillar.',
      },
    ],
  },

  philosophy: {
    kicker: 'Tamoyillarimiz',
    title: 'Biz tarbiyalaydigan besh fazilat',
    lead: 'Har bir dars, har bir suhbat va har bir tadbir shu tamoyillarga tayanadi.',
    items: [
      {
        title: 'Ilm va tafakkur',
        text: 'Biz yodlashni emas, tushunishni o‘rgatamiz. O‘quvchi savol beradi, dalil izlaydi va o‘z xulosasiga keladi.',
        image: { src: '/images/library', alt: 'Kitob javonlari bilan to‘la kutubxona' },
      },
      {
        title: 'Odob va tarbiya',
        text: 'Kattaga hurmat, kichikka izzat, so‘zda va ishda halollik. Tarbiya oilada boshlanadi, maktabda davom etadi.',
        image: { src: '/images/family', alt: 'Ota farzandlari bilan birga' },
      },
      {
        title: 'Mustaqil fikrlash',
        text: 'Bola o‘z fikrini erkin aytishga, boshqalarni tinglashga va to‘g‘ri qaror qabul qilishga o‘rganadi.',
        image: { src: '/images/reading-sunset', alt: 'Quyosh botayotganda kitob o‘qiyotgan bola' },
      },
      {
        title: 'Mas’uliyat',
        text: 'O‘z vaqti, vazifasi va so‘zi uchun javob berish kichik kundalik odatlardan boshlanadi.',
        image: { src: '/images/students-writing', alt: 'Dars vaqtida yozayotgan o‘quvchilar' },
      },
      {
        title: 'Zamonaviy dunyoqarash',
        text: 'Raqamli savodxonlik, xorijiy tillar va dunyoga ochiq nigoh — milliy qadriyatlarni unutmagan holda.',
        image: { src: '/images/coding', alt: 'Kompyuterda dastur yozish mashg‘uloti' },
      },
    ],
  },

  programs: {
    kicker: 'Ta’lim yo‘nalishlari',
    title: 'Har bir yoshga\u00a0— o‘z yo‘li',
    lead: 'Ta’lim bosqichlari bolaning yoshi, qiziqishi va imkoniyatlariga mos tuzilgan.',
    stages: [
      {
        grades: '1–4-sinflar',
        title: 'Boshlang‘ich ta’lim',
        motto: 'Poydevor yillari',
        text: 'O‘qish, yozish va hisob ko‘nikmalari, atrof-olamni kashf etish va odob darslari. Bola maktabni sevib qolishi — birinchi vazifamiz.',
        image: {
          src: '/images/primary-class',
          alt: 'Boshlang‘ich sinf o‘quvchilari darsda qo‘l ko‘tarmoqda',
        },
      },
      {
        grades: '5–9-sinflar',
        title: 'O‘rta ta’lim',
        motto: 'Tafakkur yillari',
        text: 'Aniq va tabiiy fanlar, ona tili va adabiyot, xorijiy tillar. Loyihalar va tajribalar orqali bilimni amalda qo‘llash.',
        image: { src: '/images/middle-maps', alt: 'O‘quvchilar xarita ustida birga ishlamoqda' },
      },
      {
        grades: '10–11-sinflar',
        title: 'Yuqori sinflar',
        motto: 'Tanlov yillari',
        text: 'Chuqurlashtirilgan fanlar, oliy ta’limga tayyorgarlik va kasb tanlashda yo‘l-yo‘riq.',
        image: { src: '/images/senior-class', alt: 'Yuqori sinf o‘quvchilari darsda' },
      },
    ],
    tracks: [
      { title: 'Xorijiy tillar', text: 'Ingliz va rus tillari, so‘zlashuv ko‘nikmasiga urg‘u.' },
      { title: 'Odob va ma’naviyat', text: 'Odob darslari, kitobxonlik, milliy qadriyatlar.' },
      { title: 'Raqamli ko‘nikmalar', text: 'Kompyuter savodxonligi va dasturlash asoslari.' },
      { title: 'Sport va ijod', text: 'Jismoniy tarbiya, san’at va qiziqishga ko‘ra to‘garaklar.' },
    ],
    note: 'Sinflar, fanlar va to‘garaklarning aniq ro‘yxatini qabul bo‘limidan bilib olishingiz mumkin.',
  },

  advantages: {
    kicker: 'Nega aynan Turon?',
    title: 'Farzandingiz uchun eng muhim narsalarga e’tibor beramiz',
    lead: 'Maktab tanlash — oilaning eng mas’uliyatli qarorlaridan biri. Bizni ajratib turadigan jihatlar:',
    image: {
      src: '/images/classroom-lesson',
      alt: 'Ustoz sinfda dars o‘tmoqda, o‘quvchilar tinglamoqda',
    },
    quote: 'Bola maktabni sevsa, ilmni ham sevadi.',
    items: [
      {
        icon: 'person',
        title: 'Har bir bolaga e’tibor',
        text: 'Ustoz har bir o‘quvchining kuchli tomoni va ehtiyojini biladi, uning o‘sishini kuzatib boradi.',
      },
      {
        icon: 'bulb',
        title: 'Zamonaviy o‘qitish',
        text: 'Interaktiv darslar, loyihaviy ish va raqamli vositalar bilimni qiziqarli va tushunarli qiladi.',
      },
      {
        icon: 'heart',
        title: 'Kuchli ma’naviy tarbiya',
        text: 'Odob, hurmat va halollik faqat dars jadvalida emas — maktabning har bir kunida.',
      },
      {
        icon: 'home',
        title: 'Iliq va xavfsiz muhit',
        text: 'Tartibli va mehribon muhitda bola o‘zini erkin his qiladi va o‘qishga intiladi.',
      },
      {
        icon: 'book',
        title: 'Bilim va amaliyot',
        text: 'Nazariya amaliyot bilan mustahkamlanadi: tajribalar, loyihalar va taqdimotlar.',
      },
      {
        icon: 'sprout',
        title: 'Har tomonlama rivojlanish',
        text: 'Sport, ijod va to‘garaklar orqali bola o‘z iste’dodini kashf etadi.',
      },
    ],
  },

  gallery: {
    kicker: 'Maktab hayoti',
    title: 'Kundalik hayotimizdan lavhalar',
    // Remove this line once real school photos replace the sample ones.
    note: 'Suratlar namuna sifatida berilgan.',
    items: [
      {
        src: '/images/g-drawing',
        alt: 'O‘quvchilar dars vaqtida rasm chizmoqda',
        caption: 'Dars jarayoni',
      },
      { src: '/images/g-library', alt: 'Kutubxona yo‘lagida o‘quvchi', caption: 'Kutubxona' },
      {
        src: '/images/g-classroom',
        alt: 'Yorug‘ va tartibli sinfxona',
        caption: 'Sinfxonalarimiz',
      },
      {
        src: '/images/g-outdoor',
        alt: 'Bolalar ochiq havoda rangli parashyut bilan o‘ynamoqda',
        caption: 'Ochiq havoda',
      },
      {
        src: '/images/g-reading',
        alt: 'Bolalar birga jurnal va kitob o‘qimoqda',
        caption: 'Kitobxonlik soati',
      },
      {
        src: '/images/g-lab',
        alt: 'Kimyo laboratoriyasidagi shisha idishlar',
        caption: 'Tajriba darsi',
      },
      {
        src: '/images/g-excursion',
        alt: 'Sayohat chog‘ida bug‘uni boqayotgan bola',
        caption: 'Tabiat qo‘ynida',
      },
      { src: '/images/g-physics', alt: 'Doskada fizika formulalari', caption: 'Fizika darsi' },
    ],
  },

  admission: {
    kicker: 'Qabul',
    title: 'Farzandingiz kelajagi uchun to‘g‘ri tanlov!',
    lead: 'Arizani qoldiring — qabul bo‘limi siz bilan bog‘lanib, qabul shartlari, sinflar va maktabga tashrif haqida batafsil ma’lumot beradi.',
    image: { src: '/images/backpacks', alt: 'Ryukzak taqqan bolalar maktab tomon yurmoqda' },
    steps: [
      { title: 'Ariza qoldiring', text: 'Formani to‘ldiring va Telegram orqali yuboring.' },
      {
        title: 'Suhbatlashamiz',
        text: 'Qabul bo‘limi siz bilan bog‘lanib, savollaringizga javob beradi.',
      },
      { title: 'Maktabga tashrif', text: 'Sinfxonalar va ustozlar bilan yaqindan tanishasiz.' },
    ],
    callLabel: 'Yoki qo‘ng‘iroq qiling',
    // Labels of the Telegram message the form prepares.
    message: {
      greeting: 'Assalomu alaykum! Qabul bo‘yicha ariza:',
      parent: 'Ota-ona',
      phone: 'Telefon',
      child: 'Farzandi',
      note: 'Izoh',
      via: '(Turon Odob-ilm sayti orqali)',
    },
    form: {
      title: 'Qabulga ariza',
      intro:
        'Ma’lumotlaringiz saytda saqlanmaydi — ular faqat siz Telegram’da yuboradigan xabarda bo‘ladi.',
      fields: {
        parentName: { label: 'Ota-onaning ismi', placeholder: 'Masalan, Dilnoza Karimova' },
        phone: { label: 'Telefon raqami', placeholder: '+998 90 123 45 67' },
        childName: { label: 'Farzandingizning ismi', placeholder: 'Masalan, Aziza' },
        note: {
          label: 'Savol yoki izoh',
          optional: 'ixtiyoriy',
          placeholder: 'Masalan: 3-sinfga qabul shartlari qanday?',
        },
      },
      errors: {
        parentName: 'Ismingizni kiriting.',
        phone: 'Telefon raqamini to‘liq kiriting, masalan +998 90 123 45 67.',
        childName: 'Farzandingizning ismini kiriting.',
      },
      submit: 'Telegram orqali yuborish',
      hint: 'Tugmani bosganingizda Telegram ochiladi va xabar tayyor holda chiqadi.',
      opened: {
        title: 'Telegram ochildi',
        chat: 'Xabaringiz chat oynasida tayyor turibdi. Uni maktabga yetkazish uchun Telegram’dagi «Yuborish» tugmasini bosing.',
        share: 'Ochilgan oynada maktab chatini tanlang va xabarni yuboring.',
        copied: 'Xabar matni nusxalandi: agar u Telegram’da ko‘rinmasa, joylashtiring (Paste).',
        reopen: 'Telegram’ni qayta ochish',
        copy: 'Matnni nusxalash',
        copyDone: 'Nusxalandi',
        edit: 'Arizani tahrirlash',
      },
      blockedTitle: 'Telegram ochilmadi',
      blocked:
        'Brauzer yangi oynani to‘sib qo‘ydi. Pastdagi tugma orqali Telegram’ni oching yoki matnni nusxalab yuboring.',
    },
  },

  contact: {
    kicker: 'Aloqa',
    title: 'Biz bilan bog‘laning',
    lead: 'Savollaringiz bo‘lsa, qo‘ng‘iroq qiling, Telegram’da yozing yoki maktabimizga keling.',
    labels: {
      address: 'Manzil',
      phone: 'Telefon',
      hours: 'Ish vaqti',
      telegram: 'Telegram',
      instagram: 'Instagram',
    },
    actions: { call: 'Qo‘ng‘iroq qilish', write: 'Telegram’da yozish', map: 'Xaritada ochish' },
    mapTitle: 'Filial joylashuvi',
    google: 'Google Maps',
    yandex: 'Yandex Maps',
  },

  team: {
    kicker: 'Jamoamiz',
    title: 'Rahbariyat va ustozlar',
    lead: 'Maktabni boshqaradigan va har kuni farzandlaringiz bilan ishlaydigan insonlar.',
    leadersTitle: 'Rahbariyat',
    teachersTitle: 'Ustozlar',
    // Shown while a person's name is empty.
    pending: 'Ma’lumot tez orada',
    note: 'Rahbariyat va ustozlarning ismi, surati va ma’lumotlari maktab tasdiqlagach joylanadi.',
    // Fill in name, bio and photo ("/images/<file>", see README) when the school sends them.
    // The role and subject lists are typical for a school and must be confirmed too.
    leaders: [
      { name: '', role: 'Direktor', bio: '', photo: '' },
      { name: '', role: 'Direktorning o‘quv ishlari bo‘yicha o‘rinbosari', bio: '', photo: '' },
      {
        name: '',
        role: 'Direktorning ma’naviy-ma’rifiy ishlar bo‘yicha o‘rinbosari',
        bio: '',
        photo: '',
      },
    ],
    teachers: [
      { name: '', subject: 'Ona tili va adabiyot', role: 'Katta o‘qituvchi', photo: '' },
      { name: '', subject: 'Matematika', role: 'Katta o‘qituvchi', photo: '' },
      { name: '', subject: 'Ingliz tili', role: 'Katta o‘qituvchi', photo: '' },
      { name: '', subject: 'Rus tili', role: 'Katta o‘qituvchi', photo: '' },
      { name: '', subject: 'Fizika', role: 'Katta o‘qituvchi', photo: '' },
      { name: '', subject: 'Boshlang‘ich sinflar', role: 'Katta o‘qituvchi', photo: '' },
    ],
  },

  // Site assistant: answers only from what the site says (TZ §8), no AI service.
  assistant: {
    open: 'Savol berish',
    openLabel: 'Yordamchini ochish',
    title: 'Turon yordamchisi',
    subtitle: 'Saytdagi ma’lumotlar asosida javob beradi',
    close: 'Yordamchini yopish',
    greeting:
      'Assalomu alaykum! Maktab haqidagi savollaringizga saytdagi ma’lumotlar asosida javob beraman: manzil, ish vaqti, qabul, sinflar va boshqalar. Javob topa olmasam, administrator bilan bog‘lab qo‘yaman.',
    placeholder: 'Savolingizni yozing…',
    send: 'Yuborish',
    you: 'Siz',
    bot: 'Yordamchi',
    typing: 'Yozmoqda…',
    suggestionsLabel: 'Tez savollar',
    suggestions: [
      'Manzil qayerda?',
      'Ish vaqti qanday?',
      'Qabul qanday bo‘ladi?',
      'Qaysi sinflar bor?',
      'To‘lov qancha?',
    ],
    fallback:
      'Kechirasiz, bu savolga saytda javob topmadim. Administrator aniq javob beradi — Telegram’da yozing yoki qo‘ng‘iroq qiling.',
    adminTelegram: 'Admin’ga yozish',
    adminCall: 'Qo‘ng‘iroq qilish',
    // First line of the Telegram message to the administrator.
    adminMessage: 'Assalomu alaykum! Saytdagi savolim:',
    topics: topics({
      greeting: {
        keys: ['salom', 'assalom', 'hayrli', 'qalaysiz'],
        answer:
          'Va alaykum assalom! Qanday yordam bera olaman? Manzil, ish vaqti, qabul yoki sinflar haqida so‘rashingiz mumkin.',
      },
      thanks: {
        keys: ['rahmat', 'raxmat', 'tashakkur'],
        answer: 'Arzimaydi! Yana savolingiz bo‘lsa, bemalol yozing.',
      },
      address: {
        keys: [
          'manzil',
          'qayerda',
          'qayer',
          'joylash',
          'lokatsiya',
          'xarita',
          'harita',
          'mo‘ljal',
          'qanday boriladi',
          'yo‘l',
        ],
        answer: 'Maktab manzili: {address}.',
        actions: [{ label: 'Xaritada ochish', href: '{map}' }],
      },
      hours: {
        keys: [
          'ish vaqt',
          'ish soat',
          'soat nech',
          'ochiq',
          'dam olish',
          'shanba',
          'yakshanba',
          'grafik',
        ],
        answer: 'Ish vaqti:\n{hours}',
      },
      phone: {
        keys: [
          'telefon',
          'raqam',
          'nomer',
          'qo‘ng‘iroq',
          'aloqa',
          'bog‘lan',
          'murojaat',
          'kontakt',
        ],
        answer: 'Telefon: {phone}\nTelegram: {telegram}',
        actions: [
          { label: 'Qo‘ng‘iroq qilish', href: '{tel}' },
          { label: 'Telegram’da yozish', href: '{telegram}' },
        ],
      },
      price: {
        keys: [
          'narx',
          'to‘lov',
          'pul',
          'summa',
          'kontrakt',
          'qancha turadi',
          'oylik',
          'chegirma',
          'badal',
        ],
        answer:
          'O‘qish narxi va chegirmalar haqida saytda ma’lumot yo‘q. Aniq miqdorni administrator aytib beradi.',
        admin: true,
      },
      admission: {
        keys: [
          'qabul',
          'ariza',
          'yozil',
          'hujjat',
          'ro‘yxat',
          'kirish',
          'o‘qishga',
          'imtihon',
          'suhbat',
        ],
        answer:
          'Qabul tartibi:\n{steps}\n\nQabul shartlari va kerakli hujjatlarni qabul bo‘limi aytib beradi.',
        actions: [{ label: 'Ariza qoldirish', href: '#qabul' }],
      },
      programs: {
        keys: [
          'sinf',
          'dastur',
          'fan',
          'bosqich',
          'boshlang‘ich',
          'o‘rta',
          'yuqori',
          'til',
          'to‘garak',
          'ingliz',
          'rus',
          'matematika',
          'sport',
        ],
        answer:
          'Saytda ko‘rsatilgan ta’lim bosqichlari:\n{stages}\n\nQo‘shimcha yo‘nalishlar: {tracks}.\n\n{programsNote}',
        actions: [{ label: 'Ta’lim bo‘limi', href: '#talim' }],
      },
      about: {
        keys: [
          'maktab haqida',
          'missiya',
          'maqsad',
          'odob',
          'tarbiya',
          'qadriyat',
          'tamoyil',
          'falsafa',
        ],
        answer: '{mission}\n\nTamoyillarimiz: {values}.',
        actions: [{ label: 'Maktab haqida', href: '#maktab' }],
      },
      advantages: {
        keys: ['afzallik', 'nega', 'nima uchun', 'ustunlik', 'farq'],
        answer: 'Bizni ajratib turadigan jihatlar:\n{advantages}',
        actions: [{ label: 'Afzalliklar', href: '#afzalliklar' }],
      },
      team: {
        keys: ['ustoz', 'o‘qituvchi', 'muallim', 'rahbar', 'direktor', 'pedagog', 'jamoa', 'xodim'],
        answer: '{teamNote}',
        actions: [{ label: 'Rahbariyat va ustozlar', href: '#jamoa' }],
      },
      social: {
        keys: ['telegram', 'instagram', 'ijtimoiy', 'kanal', 'tarmoq'],
        answer: 'Telegram: {telegram}\nInstagram: {instagram}',
        actions: [{ label: 'Telegram’da yozish', href: '{telegram}' }],
      },
      gallery: {
        keys: ['rasm', 'surat', 'foto', 'galereya', 'video'],
        answer: 'Maktab hayotidan lavhalar «Galereya» bo‘limida. {galleryNote}',
        actions: [{ label: 'Galereya', href: '#galereya' }],
      },
    }),
  },

  footer: {
    about:
      'Zamonaviy ta’lim va milliy-ma’naviy tarbiyani birlashtirgan xususiy maktab. Ilmli, odobli va mas’uliyatli avlod — bizning maqsadimiz.',
    motto: 'Avval odob, so‘ng ilm.',
    sections: 'Bo‘limlar',
    contact: 'Aloqa',
    social: 'Ijtimoiy tarmoqlar',
    rights: 'Barcha huquqlar himoyalangan.',
    top: 'Yuqoriga',
  },
}

export type Dict = typeof uz
