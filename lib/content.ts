import type { Bi } from './i18n';

export const site = {
  name: { en: 'Waha Stays', ar: 'واحة للإقامة' } as Bi,
  place: { en: 'Alexandria, Egypt', ar: 'الإسكندرية، مصر' } as Bi,
  tagline: {
    en: 'A small hotel and a trip desk, two streets from the sea.',
    ar: 'فندق صغير ومكتب رحلات، على شارعين من البحر.',
  } as Bi,
  address: { en: '2 Sample Road, Alexandria (fictional)', ar: '2 طريق المثال، الإسكندرية (وهمي)' } as Bi,
  phone: '+20 100 000 0004',
  email: 'hello@example.com',
  desk: {
    en: 'Front desk open 24 hours\nTrip desk 8:00 to 20:00',
    ar: 'الاستقبال مفتوح 24 ساعة\nمكتب الرحلات 8:00 إلى 20:00',
  } as Bi,
  nav: [
    { href: '/rooms', label: { en: 'Rooms', ar: 'الغرف' } as Bi },
    { href: '/packages', label: { en: 'Trip desk', ar: 'مكتب الرحلات' } as Bi },
    { href: '/about', label: { en: 'The house', ar: 'البيت' } as Bi },
    { href: '/inquiry', label: { en: 'Inquiry', ar: 'استفسار' } as Bi },
  ],
};

export const money = (n: number, locale: 'en' | 'ar') =>
  locale === 'ar' ? `${n.toLocaleString('en-US')} ج.م` : `EGP ${n.toLocaleString('en-US')}`;

export type Room = {
  slug: string;
  img: string;
  tag: Bi;
  title: Bi;
  text: Bi;
  rate: number;
  sleeps: number;
  size: string;
  view: Bi;
  paras: Bi[];
  includes: Bi[];
  gallery: { src: string; alt: Bi }[];
};

export const rooms: Room[] = [
  {
    slug: 'twin-room',
    img: '/img/r4.jpg',
    tag: { en: 'Sleeps 2 · Garden side', ar: 'تتسع 2 · ناحية الحديقة' },
    title: { en: 'Twin room', ar: 'غرفة بسريرين' },
    text: {
      en: 'Two single beds, a writing desk under the window, and the quiet side of the building.',
      ar: 'سريران مفردان ومكتب تحت الشباك، في الجهة الهادئة من المبنى.',
    },
    rate: 3400,
    sleeps: 2,
    size: '24 m²',
    view: { en: 'Garden', ar: 'الحديقة' },
    paras: [
      {
        en: 'The twin rooms sit along the garden wall, where the street noise stops at the hedge. Beds are set apart with a shared reading lamp between them, and the desk faces the one window that takes the morning light.',
        ar: 'تقع الغرف ذات السريرين على امتداد سور الحديقة، حيث يتوقف ضجيج الشارع عند السياج. الأسرّة متباعدة وبينها مصباح قراءة مشترك، والمكتب في مواجهة الشباك الوحيد الذي يستقبل ضوء الصباح.',
      },
      {
        en: 'The bathroom is small and tiled in the original green, with a walk-in shower. Breakfast, Wi-Fi and the pool are included, and an extra bed fits under the window if you ask when booking.',
        ar: 'الحمام صغير ومبلط باللون الأخضر الأصلي، مع دش بدون حواجز. الإفطار والواي فاي والمسبح مشمولة، ويمكن إضافة سرير تحت الشباك إذا طلبته عند الحجز.',
      },
    ],
    includes: [
      { en: 'Breakfast on the terrace', ar: 'الإفطار على التراس' },
      { en: 'Air conditioning', ar: 'تكييف' },
      { en: 'Walk-in shower', ar: 'دش بدون حواجز' },
      { en: 'Writing desk', ar: 'مكتب كتابة' },
      { en: 'Blackout shutters', ar: 'أبواب إغلاق معتمة' },
      { en: 'Wi-Fi throughout', ar: 'واي فاي في كل المبنى' },
    ],
    gallery: [
      { src: '/img/r4.jpg', alt: { en: 'Twin beds by the garden window', ar: 'سريران بجانب شباك الحديقة' } },
      { src: '/img/r5.jpg', alt: { en: 'Lobby lounge downstairs', ar: 'ردهة الاستقبال بالأسفل' } },
      { src: '/img/hero.jpg', alt: { en: 'The pool at the back of the house', ar: 'المسبح خلف البيت' } },
    ],
  },
  {
    slug: 'canopy-suite',
    img: '/img/r2.jpg',
    tag: { en: 'Sleeps 3 · Pool side', ar: 'تتسع 3 · ناحية المسبح' },
    title: { en: 'Canopy suite', ar: 'جناح بسرير مظلل' },
    text: {
      en: 'A canopy bed, a sitting room, and shutters that open onto the pool terrace.',
      ar: 'سرير مظلل وغرفة جلوس وشبابيك تفتح على تراس المسبح.',
    },
    rate: 5900,
    sleeps: 3,
    size: '38 m²',
    view: { en: 'Pool', ar: 'المسبح' },
    paras: [
      {
        en: 'The suite takes the corner of the first floor: a canopy bed in the sleeping room, a sitting room with two armchairs and a long table, and shutters that fold back onto the pool terrace.',
        ar: 'يشغل الجناح ركن الطابق الأول: سرير مظلل في غرفة النوم، وغرفة جلوس بمقعدين وطاولة طويلة، وشبابيك تُفتح على تراس المسبح.',
      },
      {
        en: 'It is the room we give guests who arrive late and leave late. Breakfast can be served on the terrace outside the door, and the sofa opens into a third bed for a child.',
        ar: 'هي الغرفة التي نخصصها للنزلاء الذين يصلون متأخرين ويغادرون متأخرين. يمكن تقديم الإفطار على التراس خارج الباب، والأريكة تتحول إلى سرير ثالث لطفل.',
      },
    ],
    includes: [
      { en: 'Separate sitting room', ar: 'غرفة جلوس منفصلة' },
      { en: 'Private terrace access', ar: 'مدخل مباشر إلى التراس' },
      { en: 'Breakfast served in the room', ar: 'الإفطار في الغرفة' },
      { en: 'Coffee tray and kettle', ar: 'صينية قهوة وغلاية' },
      { en: 'Air conditioning', ar: 'تكييف' },
      { en: 'Late checkout on request', ar: 'مغادرة متأخرة عند الطلب' },
    ],
    gallery: [
      { src: '/img/r2.jpg', alt: { en: 'The canopy bed', ar: 'السرير المظلل' } },
      { src: '/img/hero.jpg', alt: { en: 'Pool terrace below the suite', ar: 'تراس المسبح أسفل الجناح' } },
      { src: '/img/r1.jpg', alt: { en: 'Breakfast room', ar: 'غرفة الإفطار' } },
    ],
  },
];

export type Trip = {
  slug: string;
  img: string;
  nights: number;
  title: Bi;
  text: Bi;
  price: number;
  meta: Bi;
  intro: Bi;
  includes: Bi[];
  days: { label: Bi; title: Bi; text: Bi }[];
};

export const trips: Trip[] = [
  {
    slug: 'siwa-oasis',
    img: '/img/k1.jpg',
    nights: 3,
    title: { en: 'Siwa oasis escape', ar: 'هروب إلى واحة سيوة' },
    text: {
      en: 'Salt lakes, palm shade and a night under the stars at the edge of the Great Sand Sea.',
      ar: 'بحيرات ملح وظل نخيل وليلة تحت النجوم على حافة البحر الرملي الكبير.',
    },
    price: 6900,
    meta: { en: '3 nights · guide and transfers', ar: '3 ليالٍ · مرشد وتنقلات' },
    intro: {
      en: 'We leave Alexandria early, drive west along the coast and reach Siwa by the afternoon. Three nights in a small lodge of mud and salt, with a guide who grew up in the oasis and a full day in the sand sea at the end.',
      ar: 'نغادر الإسكندرية باكراً، ونسير غرباً بمحاذاة الساحل حتى نصل سيوة بعد الظهر. ثلاث ليالٍ في نُزل صغير من الطين والملح، مع مرشد نشأ في الواحة ويوم كامل في البحر الرملي في النهاية.',
    },
    includes: [
      { en: 'Return transfer from the hotel', ar: 'تنقل ذهاباً وعودة من الفندق' },
      { en: 'Three nights, breakfast and dinner', ar: 'ثلاث ليالٍ مع الإفطار والعشاء' },
      { en: 'Local guide, Arabic and English', ar: 'مرشد محلي بالعربية والإنجليزية' },
      { en: 'Salt lake and temple visits', ar: 'زيارة بحيرات الملح والمعابد' },
      { en: 'One desert day with a 4x4', ar: 'يوم صحراوي بسيارة دفع رباعي' },
    ],
    days: [
      {
        label: { en: 'Day 1', ar: 'اليوم 1' },
        title: { en: 'Coast road and first evening', ar: 'طريق الساحل وأول مساء' },
        text: {
          en: 'Departure at 7:00, a stop in Marsa Matruh for lunch, arrival in Siwa by late afternoon. Dinner at the lodge.',
          ar: 'الانطلاق 7:00، توقف في مرسى مطروح للغداء، والوصول إلى سيوة بعد العصر. العشاء في النُزل.',
        },
      },
      {
        label: { en: 'Day 2', ar: 'اليوم 2' },
        title: { en: 'Springs, salt lakes, the old town', ar: 'العيون وبحيرات الملح والبلدة القديمة' },
        text: {
          en: 'Cleopatra spring in the morning, a salt lake swim in the afternoon, and Shali fort at sunset with the guide.',
          ar: 'عين كليوباترا صباحاً، وسباحة في بحيرة ملح بعد الظهر، وقلعة شالي عند الغروب مع المرشد.',
        },
      },
      {
        label: { en: 'Day 3', ar: 'اليوم 3' },
        title: { en: 'The sand sea', ar: 'البحر الرملي' },
        text: {
          en: 'A full day by 4x4: hot springs, sandboarding on the big dunes, dinner in the desert and back to the lodge at night.',
          ar: 'يوم كامل بسيارة دفع رباعي: عيون ساخنة وتزحلق على الكثبان الكبيرة وعشاء في الصحراء والعودة ليلاً إلى النُزل.',
        },
      },
      {
        label: { en: 'Day 4', ar: 'اليوم 4' },
        title: { en: 'Slow morning, drive back', ar: 'صباح هادئ والعودة' },
        text: {
          en: 'Breakfast, a last walk through the palm groves, then the drive back to Alexandria, arriving around 19:00.',
          ar: 'إفطار ومشي أخير بين بساتين النخيل، ثم العودة إلى الإسكندرية والوصول حوالي 19:00.',
        },
      },
    ],
  },
  {
    slug: 'luxor-temples',
    img: '/img/k2.jpg',
    nights: 2,
    title: { en: 'Luxor temples', ar: 'معابد الأقصر' },
    text: {
      en: 'Two days on the east and west banks with an Egyptologist, timed around the heat.',
      ar: 'يومان بين البر الشرقي والغربي مع عالم آثار، بمواعيد تراعي الحرارة.',
    },
    price: 5200,
    meta: { en: '2 nights · Egyptologist guide', ar: 'ليلتان · مرشد آثار' },
    intro: {
      en: 'A short flight south and two nights on the river. We work the days around the heat: temples at first light, the valley early in the morning, and the afternoons left for the pool and the corniche.',
      ar: 'رحلة طيران قصيرة إلى الجنوب وليلتان على النيل. نرتب الأيام حسب الحرارة: المعابد مع أول الضوء، والوادي في الصباح الباكر، وبعد الظهر للمسبح والكورنيش.',
    },
    includes: [
      { en: 'Return flights from Alexandria', ar: 'تذاكر طيران ذهاباً وعودة من الإسكندرية' },
      { en: 'Two nights on the east bank', ar: 'ليلتان في البر الشرقي' },
      { en: 'Egyptologist guide, both days', ar: 'مرشد آثار في اليومين' },
      { en: 'Karnak and Luxor temples', ar: 'معبدا الكرنك والأقصر' },
      { en: 'Valley of the Kings and Hatshepsut', ar: 'وادي الملوك ومعبد حتشبسوت' },
    ],
    days: [
      {
        label: { en: 'Day 1', ar: 'اليوم 1' },
        title: { en: 'Karnak at first light', ar: 'الكرنك مع أول الضوء' },
        text: {
          en: 'Morning flight, check-in, then Karnak in the late afternoon light and the avenue of sphinxes at closing time.',
          ar: 'طيران صباحي وتسجيل وصول، ثم الكرنك في ضوء العصر وممر أبو الهول عند الإغلاق.',
        },
      },
      {
        label: { en: 'Day 2', ar: 'اليوم 2' },
        title: { en: 'The west bank', ar: 'البر الغربي' },
        text: {
          en: 'Crossing at 6:00, the Valley of the Kings before the crowds, Hatshepsut after, and the Colossi on the way back.',
          ar: 'العبور 6:00، وادي الملوك قبل الزحام، ثم حتشبسوت، وتمثالا ممنون في طريق العودة.',
        },
      },
      {
        label: { en: 'Day 3', ar: 'اليوم 3' },
        title: { en: 'Luxor temple, then home', ar: 'معبد الأقصر ثم العودة' },
        text: {
          en: 'Luxor temple in the morning, a late lunch by the river, then the afternoon flight back.',
          ar: 'معبد الأقصر صباحاً، وغداء متأخر على النيل، ثم طيران العودة بعد الظهر.',
        },
      },
    ],
  },
  {
    slug: 'red-sea-snorkel',
    img: '/img/k3.jpg',
    nights: 5,
    title: { en: 'Red Sea snorkel week', ar: 'أسبوع غطس في البحر الأحمر' },
    text: {
      en: 'Five nights on the reef, two boat days, and a dive instructor on call.',
      ar: 'خمس ليالٍ على الشعاب، ويومان بالقارب، ومدرب غوص تحت الطلب.',
    },
    price: 7800,
    meta: { en: '5 nights · two boat days', ar: '5 ليالٍ · يومان بالقارب' },
    intro: {
      en: 'The south end of the gulf has the clearest water within driving distance of the hotel. We book a small place on the reef, two boat days with a snorkel guide, and leave the rest of the week open.',
      ar: 'طرف الخليج الجنوبي فيه أصفى مياه يمكن الوصول إليها بالسيارة من الفندق. نحجز مكاناً صغيراً على الشعاب، ويومين بالقارب مع مرشد غطس، ونترك باقي الأسبوع مفتوحاً.',
    },
    includes: [
      { en: 'Transfer both ways', ar: 'تنقل في الاتجاهين' },
      { en: 'Five nights half board', ar: 'خمس ليالٍ بنظام نصف إقامة' },
      { en: 'Two boat days with a guide', ar: 'يومان بالقارب مع مرشد' },
      { en: 'Mask, fins and vest', ar: 'نظارة وزعانف وسترة' },
      { en: 'Intro dive on request', ar: 'غوص تعريفي عند الطلب' },
    ],
    days: [
      {
        label: { en: 'Day 1', ar: 'اليوم 1' },
        title: { en: 'Drive south, first swim', ar: 'الطريق جنوباً وأول سباحة' },
        text: {
          en: 'Leave after breakfast, reach the coast by early afternoon, and a shore snorkel before dinner.',
          ar: 'المغادرة بعد الإفطار والوصول إلى الساحل بعد الظهر، وغطس من الشاطئ قبل العشاء.',
        },
      },
      {
        label: { en: 'Day 2', ar: 'اليوم 2' },
        title: { en: 'Boat day one', ar: 'أول يوم بالقارب' },
        text: {
          en: 'Two reef stops in the morning, lunch on board, and a shallow bay in the afternoon.',
          ar: 'محطتان على الشعاب صباحاً، وغداء على القارب، وخليج ضحل بعد الظهر.',
        },
      },
      {
        label: { en: 'Day 3', ar: 'اليوم 3' },
        title: { en: 'Free day', ar: 'يوم حر' },
        text: {
          en: 'Nothing scheduled. The reef is a two minute walk from the rooms.',
          ar: 'لا شيء في البرنامج. الشعاب على بعد دقيقتين مشي من الغرف.',
        },
      },
      {
        label: { en: 'Day 4', ar: 'اليوم 4' },
        title: { en: 'Boat day two', ar: 'ثاني يوم بالقارب' },
        text: {
          en: 'Out to the outer reef, a drift along the wall, and back by sunset.',
          ar: 'إلى الشعاب الخارجية، وانسياق بمحاذاة الحائط، والعودة عند الغروب.',
        },
      },
      {
        label: { en: 'Day 5', ar: 'اليوم 5' },
        title: { en: 'Last swim, drive back', ar: 'آخر سباحة والعودة' },
        text: {
          en: 'Early snorkel, breakfast, then the drive back to Alexandria, arriving in the evening.',
          ar: 'غطس مبكر وإفطار، ثم العودة إلى الإسكندرية والوصول مساءً.',
        },
      },
    ],
  },
  {
    slug: 'alexandria-weekend',
    img: '/img/k4.jpg',
    nights: 1,
    title: { en: 'Alexandria weekend', ar: 'ويك إند الإسكندرية' },
    text: {
      en: 'A corniche walk, the old town, a seafood dinner and a late checkout on Sunday.',
      ar: 'مشي على الكورنيش والمدينة القديمة وعشاء بحري ومغادرة متأخرة يوم الأحد.',
    },
    price: 2400,
    meta: { en: '1 night · dinner included', ar: 'ليلة · العشاء مشمول' },
    intro: {
      en: 'For guests already in the city who want one organised day. We start on the corniche before the traffic, walk the old town with a guide, and finish with dinner at a fish restaurant we have been going to for years.',
      ar: 'للنزلاء الموجودين في المدينة بالفعل ويريدون يوماً منظماً. نبدأ من الكورنيش قبل الزحام، ونمشي في المدينة القديمة مع مرشد، وننتهي بعشاء في مطعم سمك نذهب إليه منذ سنوات.',
    },
    includes: [
      { en: 'Guided old town walk', ar: 'جولة مرشدة في المدينة القديمة' },
      { en: 'Seafood dinner for two', ar: 'عشاء بحري لشخصين' },
      { en: 'Late checkout at 15:00', ar: 'مغادرة متأخرة 15:00' },
      { en: 'Breakfast both mornings', ar: 'الإفطار في الصباحين' },
    ],
    days: [
      {
        label: { en: 'Saturday', ar: 'السبت' },
        title: { en: 'Corniche and the old town', ar: 'الكورنيش والمدينة القديمة' },
        text: {
          en: 'Walk from the hotel at 9:00, the corniche to the library, lunch in the old town, dinner at the fish restaurant at 20:00.',
          ar: 'المشي من الفندق 9:00، الكورنيش حتى المكتبة، غداء في المدينة القديمة، عشاء في مطعم السمك 20:00.',
        },
      },
      {
        label: { en: 'Sunday', ar: 'الأحد' },
        title: { en: 'Slow morning', ar: 'صباح هادئ' },
        text: {
          en: 'Breakfast until 11:00, the pool, and checkout at 15:00.',
          ar: 'إفطار حتى 11:00، ثم المسبح، والمغادرة 15:00.',
        },
      },
    ],
  },
];

export const notes: { quote: Bi; who: Bi; role: Bi }[] = [
  {
    quote: {
      en: 'Quiet, clean, and the desk arranged our Siwa trip in a single day.',
      ar: 'هادئ ونظيف، ومكتب الرحلات رتب رحلة سيوة في يوم واحد.',
    },
    who: { en: 'Sample guest', ar: 'نزيل تجريبي' },
    role: { en: 'Siwa trip · March', ar: 'رحلة سيوة · مارس' },
  },
  {
    quote: {
      en: 'Breakfast on the terrace was the best part of the week.',
      ar: 'الإفطار على التراس كان أجمل ما في الأسبوع.',
    },
    who: { en: 'Sample guest', ar: 'نزيل تجريبي' },
    role: { en: 'Canopy suite · May', ar: 'جناح · مايو' },
  },
  {
    quote: {
      en: 'Good value for the location, and they kept our bags after checkout.',
      ar: 'قيمة جيدة مقابل الموقع، واحتفظوا بحقائبنا بعد المغادرة.',
    },
    who: { en: 'Sample guest', ar: 'نزيل تجريبي' },
    role: { en: 'Twin room · October', ar: 'غرفة بسريرين · أكتوبر' },
  },
];

export const facts: { title: Bi; text: Bi }[] = [
  {
    title: { en: 'Breakfast', ar: 'الإفطار' },
    text: { en: 'On the terrace, 7:00 to 10:30. Local and continental.', ar: 'على التراس، من 7:00 إلى 10:30. محلي وقاري.' },
  },
  {
    title: { en: 'Wi-Fi', ar: 'واي فاي' },
    text: { en: 'Fibre through the building. Ask at the desk for the code.', ar: 'ألياف في كل المبنى. اطلب الكود من الاستقبال.' },
  },
  {
    title: { en: 'Airport pickup', ar: 'استقبال المطار' },
    text: { en: 'Borg el Arab, 45 minutes. Book it with your inquiry.', ar: 'برج العرب، 45 دقيقة. احجزه مع استفسارك.' },
  },
  {
    title: { en: 'Pool', ar: 'المسبح' },
    text: { en: 'Open daily from 8:00 until sunset. Towels at the desk.', ar: 'مفتوح يومياً من 8:00 حتى الغروب. المناشف عند الاستقبال.' },
  },
  {
    title: { en: 'Late checkout', ar: 'مغادرة متأخرة' },
    text: { en: 'Until 15:00 when the room is free that day.', ar: 'حتى 15:00 إذا كانت الغرفة متاحة في اليوم نفسه.' },
  },
  {
    title: { en: 'Laundry', ar: 'غسيل' },
    text: { en: 'Same day if it is handed in before 10:00.', ar: 'في اليوم نفسه إذا سُلم قبل 10:00.' },
  },
];

export const numbers: { value: string; label: Bi }[] = [
  { value: '24', label: { en: 'Rooms', ar: 'غرفة' } },
  { value: '1932', label: { en: 'House built', ar: 'سنة البناء' } },
  { value: '18', label: { en: 'People on staff', ar: 'فرد في الفريق' } },
  { value: '4.7', label: { en: 'Sample rating', ar: 'تقييم تجريبي' } },
];

export const rules: Bi[] = [
  { en: 'Check-in from 15:00, checkout by 12:00.', ar: 'الوصول من 15:00 والمغادرة حتى 12:00.' },
  { en: 'No smoking inside the rooms or the lobby.', ar: 'التدخين ممنوع داخل الغرف والردهة.' },
  { en: 'Quiet after 23:00 in the courtyard and by the pool.', ar: 'الهدوء بعد 23:00 في الفناء وعند المسبح.' },
  { en: 'Children are welcome, and cots are free.', ar: 'الأطفال مرحب بهم، وأسرّة الأطفال مجانية.' },
  { en: 'Small pets by arrangement.', ar: 'الحيوانات الصغيرة بالترتيب.' },
  { en: 'Free cancellation up to 3 days before arrival.', ar: 'إلغاء مجاني حتى 3 أيام قبل الوصول.' },
];

export const faqs: { q: Bi; a: Bi }[] = [
  {
    q: { en: 'Can I cancel?', ar: 'هل يمكنني الإلغاء؟' },
    a: {
      en: 'Free up to 3 days before arrival. Inside 3 days we charge the first night (sample policy).',
      ar: 'مجاناً حتى 3 أيام قبل الوصول. خلال الثلاثة أيام نحسب الليلة الأولى (سياسة تجريبية).',
    },
  },
  {
    q: { en: 'How far is the sea?', ar: 'كم يبعد البحر؟' },
    a: { en: 'Two streets, about a six minute walk to the corniche.', ar: 'شارعان، حوالي ست دقائق مشي إلى الكورنيش.' },
  },
  {
    q: { en: 'Do you take trips for guests not staying here?', ar: 'هل تنظمون رحلات لغير النزلاء؟' },
    a: {
      en: 'Yes, the trip desk takes outside bookings when there is space. Ask through the inquiry form.',
      ar: 'نعم، مكتب الرحلات يقبل حجوزات من خارج الفندق عند توفر أماكن. اسأل من خلال نموذج الاستفسار.',
    },
  },
  {
    q: { en: 'Is parking available?', ar: 'هل يوجد موقف سيارات؟' },
    a: { en: 'Four spaces in the courtyard, free for guests, first come.', ar: 'أربعة أماكن في الفناء، مجانية للنزلاء، حسب الأسبقية.' },
  },
];

export const credits: { file: string; title: string; author: string; license: string; url: string }[] = [
  {
    file: 'hero.jpg',
    title: 'Swimming Pool in a hotel in Tamil Nadu 03',
    author: 'Kritzolina',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Swimming_Pool_in_a_hotel_in_Tamil_Nadu_03.jpg',
  },
  {
    file: 'r1.jpg',
    title: 'Restaurant room of Amantaka luxury Resort & Hotel in Luang Prabang Laos',
    author: 'Basile Morin',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Restaurant_room_of_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg',
  },
  {
    file: 'r2.jpg',
    title: 'Canopy bed of Amantaka Suite in Amantaka luxury Resort & Hotel in Luang Prabang Laos',
    author: 'Basile Morin',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Canopy_bed_of_Amantaka_Suite_in_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg',
  },
  {
    file: 'r4.jpg',
    title: 'Cypress building guest room at Asilomar grounds, California',
    author: 'Wonderlane (modified by Gazebo)',
    license: 'CC BY 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:Cypress-building-guest-room-at-Asilomar-grounds-CA.jpg',
  },
  {
    file: 'r5.jpg',
    title: 'Lobby hall with couches and chandelier at The Fullerton Bay Hotel Singapore',
    author: 'Basile Morin',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Lobby_hall_with_couches_and_chandelier_at_The_Fullerton_Bay_Hotel_Singapore.jpg',
  },
  {
    file: 'k1.jpg',
    title: "Siwa Oasis, Cleopatra's Bath, Egypt",
    author: 'Vyacheslav Argenberg',
    license: 'CC BY 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Siwa_Oasis,_Cleopatra%27s_Bath,_Egypt.jpg',
  },
  {
    file: 'k2.jpg',
    title: 'Luxor Temple R04',
    author: 'Marc Ryckaert',
    license: 'CC BY 3.0',
    url: 'https://commons.wikimedia.org/wiki/File:Luxor_Temple_R04.jpg',
  },
  {
    file: 'k3.jpg',
    title: 'Morey Eel in Red Sea, Naama Bay, Sharm-el-Sheikh',
    author: '74papa',
    license: 'CC BY 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Morey_Eel_in_Red_Sea,_Naama_Bay,_Sharm-el-Sheikh.jpg',
  },
  {
    file: 'k4.jpg',
    title: 'Alexandria Corniche (cropped)',
    author: 'Wing045',
    license: 'CC BY-SA 3.0',
    url: 'https://commons.wikimedia.org/wiki/File:Alexandria_Corniche_(cropped).jpeg',
  },
];
