// js/db.js

export const CITIES = [
  {
    id: "riyadh",
    name: { ar: "الرياض", en: "Riyadh" },
    region: { ar: "المنطقة الوسطى", en: "Central Region" },
    description: {
      ar: "عاصمة المملكة العربية السعودية النابضة بالحياة، حيث يلتقي التراث العريق بالشرق الحداثي المتسارع.",
      en: "The vibrant capital of Saudi Arabia, where deep-rooted heritage meets fast-paced modern expansion."
    },
    image: "https://images.unsplash.com/photo-1605371924599-2d0365da1ae0?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: 24.7136, lng: 46.6753 }
  },
  {
    id: "jeddah",
    name: { ar: "جدة", en: "Jeddah" },
    region: { ar: "المنطقة الغربية", en: "Western Region" },
    description: {
      ar: "بوابة الحرمين الشريفين وعروس البحر الأحمر، تتميز بتراث البلد التاريخي وواجهاتها البحرية الخلابة.",
      en: "The gateway to the Two Holy Cities and the Bride of the Red Sea, blending historic Al-Balad charm with modern waterfronts."
    },
    image: "https://images.unsplash.com/photo-1571244856002-302a8de97c29?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: 21.5433, lng: 39.1728 }
  },
  {
    id: "alula",
    name: { ar: "العلا", en: "AlUla" },
    region: { ar: "المنطقة الشمالية الغربية", en: "Northwestern Region" },
    description: {
      ar: "متحف حي مفتوح يضم أول موقع للتراث العالمي لليونسكو في المملكة، مع مناظر جبلية صحراوية ساحرة.",
      en: "A living open-air museum housing Saudi Arabia's first UNESCO World Heritage site amidst breathtaking desert rock formations."
    },
    image: "https://images.unsplash.com/photo-1641154706848-fe2685794833?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: 26.6032, lng: 37.9238 }
  },
  {
    id: "dammam",
    name: { ar: "الدمام", en: "Dammam" },
    region: { ar: "المنطقة الشرقية", en: "Eastern Region" },
    description: {
      ar: "مركز المنطقة الشرقية النابض بالصناعة والترفيه، وتضم شواطئ رائعة وواجهات بحرية عائلية هادئة.",
      en: "The bustling core of the Eastern Province, featuring quiet family waterfronts, sandy beaches, and industrial prowess."
    },
    image: "https://images.unsplash.com/photo-1542224566-6e85f2e6772f?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: 26.4207, lng: 50.0888 }
  },
  {
    id: "abha",
    name: { ar: "أبها", en: "Abha" },
    region: { ar: "المنطقة الجنوبية", en: "Southern Region" },
    description: {
      ar: "عاصمة عسير الضبابية المعلقة بين الجبال، تتميز بالطقس المعتدل صيفاً والطبيعة الخضراء الخلابة.",
      en: "The misty capital of the Asir region, nestled high in the mountains, famous for moderate summer weather and luxury green peaks."
    },
    image: "https://images.unsplash.com/photo-1625244724107-a73d34f693b7?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: 18.2164, lng: 42.5053 }
  }
];

export const CATEGORIES = [
  { id: "heritage", name: { ar: "تاريخ وتراث", en: "History & Heritage" }, icon: "castle" },
  { id: "nature", name: { ar: "طبيعة ومغامرات", en: "Nature & Adventure" }, icon: "compass" },
  { id: "food", name: { ar: "مطاعم ومقاهي", en: "Food & Cafes" }, icon: "utensils" },
  { id: "entertainment", name: { ar: "ترفيه وفعاليات", en: "Entertainment & Events" }, icon: "music" },
  { id: "shopping", name: { ar: "تسوق وترفيه", en: "Shopping & Leisure" }, icon: "shopping-bag" }
];

export const PLACES = [
  // RIYADH PLACES
  {
    id: "masmak",
    cityId: "riyadh",
    name: { ar: "قصر المصمك التاريخي", en: "Al Masmak Fortress" },
    description: {
      ar: "حصن طيني أثري يعود لعام 1895، يمثل رمز توحيد المملكة العربية السعودية ومتحفاً يروي مسيرة التأسيس.",
      en: "An iconic clay and mud-brick fortress built in 1895, representing the unification of Saudi Arabia and housing historical exhibitions."
    },
    category: "heritage",
    image: "https://images.unsplash.com/photo-1639031024345-42db5f40c74c?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    coordinates: { lat: 24.6312, lng: 46.7134 },
    address: { ar: "حي الديرة، وسط الرياض", en: "Ad Dirah District, Central Riyadh" },
    openingHours: { ar: "8:00 ص - 9:00 م", en: "8:00 AM - 9:00 PM" },
    priceRange: 1, // Free
    priceText: { ar: "دخول مجاني", en: "Free Entry" },
    googleMapsUrl: "https://maps.google.com/?q=Al+Masmak+Fortress+Riyadh",
    reviews: [
      { username: "Khaled A.", rating: 5, comment: { ar: "مكان تاريخي عظيم يروي تاريخ توحيد المملكة. رائع ومجدد بالكامل.", en: "A great historical landmark recounting Saudi history. Beautifully renovated." }, date: "2026-06-15" },
      { username: "Sarah M.", rating: 4, comment: { ar: "متحف غني بالمعلومات وصديق للعوائل. الدخول مجاني.", en: "Very informative museum and family friendly. Entry is free." }, date: "2026-05-20" }
    ],
    nearbyIds: ["diriyah", "najd_village"]
  },
  {
    id: "diriyah",
    cityId: "riyadh",
    name: { ar: "حي الطريف التاريخي بالدرعية", en: "At-Turaif District in Diriyah" },
    description: {
      ar: "موقع مدرج على قائمة اليونسكو للتراث العالمي، ويمثل مهد الدولة السعودية الأولى وقصر سلوى العريق والمبني بالطوب الطيني.",
      en: "A UNESCO World Heritage site representing the birthplace of the first Saudi state, featuring clay-built palaces and museums."
    },
    category: "heritage",
    image: "https://images.unsplash.com/photo-1627856013091-fed6e4e30025?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    coordinates: { lat: 24.7340, lng: 46.5746 },
    address: { ar: "الدرعية التاريخية، غرب الرياض", en: "Historic Diriyah, West Riyadh" },
    openingHours: { ar: "10:00 ص - 12:00 ص", en: "10:00 AM - 12:00 AM" },
    priceRange: 3,
    priceText: { ar: "تبدأ التذاكر من 50 ريال (تسترد في مطاعم البجيري)", en: "Tickets from 50 SAR (redeemable at Bujairi Terrace)" },
    googleMapsUrl: "https://maps.google.com/?q=At-Turaif+Diriyah+Riyadh",
    reviews: [
      { username: "Fahad S.", rating: 5, comment: { ar: "تصميم مذهل يجمع بين عبق الماضي والتطور الحديث. مطاعم مطل البجيري خيار ممتاز.", en: "Stunning layout combining history with modernity. Bujairi Terrace is excellent." }, date: "2026-06-25" }
    ],
    nearbyIds: ["masmak", "najd_village"]
  },
  {
    id: "edge_world",
    cityId: "riyadh",
    name: { ar: "حافة العالم (جبل فهرين)", en: "Edge of the World (Jebel Fihrayn)" },
    description: {
      ar: "مطل جرف صخري شاهق يطل على سهل شاسع ممتد، ويوفر منظراً طبيعياً خلاباً لغروب الشمس.",
      en: "A dramatic clifftop viewpoint offering endless vistas of the surrounding desert plain, perfect for hiking and sunset views."
    },
    category: "nature",
    image: "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    coordinates: { lat: 24.9431, lng: 45.9861 },
    address: { ar: "محمية جبل فهرين، شمال غرب الرياض", en: "Jebel Fihrayn Reserve, Northwest of Riyadh" },
    openingHours: { ar: "مفتوح على مدار الساعة (يفضل زيارته بالنهار)", en: "Open 24/7 (Day visits recommended)" },
    priceRange: 1,
    priceText: { ar: "دخول مجاني (يتطلب سيارة دفع رباعي)", en: "Free Entry (4x4 Vehicle required)" },
    googleMapsUrl: "https://maps.google.com/?q=Edge+of+the+World+Riyadh",
    reviews: [
      { username: "Ahmad K.", rating: 5, comment: { ar: "تجربة لا تنسى ومنظر ساحر للغروب. الطريق وعر جداً ويحتاج سيارة مرتفعة.", en: "Unforgettable experience and stunning sunset. Road is very bumpy, requires a 4x4." }, date: "2026-06-10" }
    ],
    nearbyIds: []
  },
  {
    id: "najd_village",
    cityId: "riyadh",
    name: { ar: "مطعم القرية النجدية", en: "Najd Village Restaurant" },
    description: {
      ar: "مطعم تقليدي فريد مبني على الطراز المعماري لنجد القديمة، يقدم أشهى الأطباق التراثية كالمطازيز والكبسة والجرش.",
      en: "A unique theme restaurant built in historic Najdi architectural style, serving authentic traditional dishes like Kabsa and Jareesh."
    },
    category: "food",
    image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 24.7088, lng: 46.6852 },
    address: { ar: "شارع التخصصي، حي العليا، الرياض", en: "Takhassusi St, Al Olaya District, Riyadh" },
    openingHours: { ar: "12:00 م - 12:00 ص", en: "12:00 PM - 12:00 AM" },
    priceRange: 2,
    priceText: { ar: "متوسط (40 - 90 ريال للشخص)", en: "Moderate (40 - 90 SAR per person)" },
    googleMapsUrl: "https://maps.google.com/?q=Najd+Village+Riyadh",
    reviews: [
      { username: "Ryan O.", rating: 5, comment: { ar: "أخير مكان لتجربة الطعام السعودي التقليدي في جو نجدي أصيل.", en: "The best venue to experience traditional Saudi food in an authentic Najdi atmosphere." }, date: "2026-06-20" }
    ],
    nearbyIds: ["masmak", "diriyah", "globe_restaurant"]
  },
  {
    id: "globe_restaurant",
    cityId: "riyadh",
    name: { ar: "مطعم البلورة (ذا جلوب)", en: "The Globe Restaurant" },
    description: {
      ar: "مطعم فاخر يقع داخل الكرة الزجاجية أعلى برج الفيصلية، ويقدم قائمة مأكولات راقية مع إطلالة 360 درجة على الرياض.",
      en: "A fine dining restaurant located inside the glass sphere atop Al Faisaliah Tower, offering premium cuisine with 360 views."
    },
    category: "food",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    coordinates: { lat: 24.6901, lng: 46.6839 },
    address: { ar: "أعلى برج الفيصلية، طريق الملك فهد، الرياض", en: "Top of Al Faisaliah Tower, King Fahd Rd, Riyadh" },
    openingHours: { ar: "7:00 م - 11:30 م", en: "7:00 PM - 11:30 PM" },
    priceRange: 4,
    priceText: { ar: "فاخر جداً (350+ ريال للشخص)", en: "Luxury (350+ SAR per person)" },
    googleMapsUrl: "https://maps.google.com/?q=The+Globe+Restaurant+Al+Faisaliah+Riyadh",
    reviews: [
      { username: "Mona T.", rating: 5, comment: { ar: "منظر ساحر لا مثيل له وخدمة فاخرة ممتازة، ومناسب للمناسبات الخاصة.", en: "Breathtaking views and luxurious service, perfect for special occasions." }, date: "2026-05-12" }
    ],
    nearbyIds: ["najd_village", "boulevard_city"]
  },
  {
    id: "boulevard_city",
    cityId: "riyadh",
    name: { ar: "بوليفارد سيتي", en: "Boulevard City" },
    description: {
      ar: "الوجهة الترفيهية الأكبر في العاصمة، تضم سينمات ومسارح ومطاعم عالمية ومجسمات مستوحاة من معالم عالمية.",
      en: "The largest entertainment hub in Riyadh, offering cinemas, theaters, global restaurants, and sub-zones inspired by world capitals."
    },
    category: "entertainment",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    coordinates: { lat: 24.7712, lng: 46.6289 },
    address: { ar: "حي حطين، شمال الرياض", en: "Hittin District, North Riyadh" },
    openingHours: { ar: "4:00 م - 2:00 ص", en: "4:00 PM - 2:00 AM" },
    priceRange: 3,
    priceText: { ar: "دخول مجاني (تتطلب بعض الفعاليات تذاكر)", en: "Free entry to zone (events require separate tickets)" },
    googleMapsUrl: "https://maps.google.com/?q=Boulevard+City+Riyadh",
    reviews: [
      { username: "Yousef B.", rating: 5, comment: { ar: "مكان مبهر وجميل وممتلئ بالحياة ليلاً. أنصح بزيارته بشدة في المساء.", en: "Amazing place, full of energy at night. Strongly recommend visiting in the evening." }, date: "2026-06-29" }
    ],
    nearbyIds: ["globe_restaurant", "nakheel_mall"]
  },
  {
    id: "nakheel_mall",
    cityId: "riyadh",
    name: { ar: "النخيل مول", en: "Al Nakheel Mall" },
    description: {
      ar: "أحد أرقى المجمعات التجارية في الرياض، يضم علامات تجارية عالمية وصالة ألعاب عائلية وساحة مطاعم ضخمة.",
      en: "One of Riyadh's premier malls, featuring luxury brands, a large family arcade, and a massive food court."
    },
    category: "shopping",
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    coordinates: { lat: 24.7578, lng: 46.7142 },
    address: { ar: "مخرج 9، طريق عثمان بن عفان، الرياض", en: "Exit 9, Othman Bin Affan Rd, Riyadh" },
    openingHours: { ar: "9:30 ص - 11:00 م", en: "9:30 AM - 11:00 PM" },
    priceRange: 2,
    priceText: { ar: "أسعار تجارية متنوعة", en: "Various retail prices" },
    googleMapsUrl: "https://maps.google.com/?q=Al+Nakheel+Mall+Riyadh",
    reviews: [
      { username: "Hessa F.", rating: 4, comment: { ar: "تسوق رائع ويتوفر به جميع الماركات الشهيرة ومواقف واسعة.", en: "Great shopping experience, all top brands available, spacious parking." }, date: "2026-04-10" }
    ],
    nearbyIds: ["boulevard_city"]
  },

  // JEDDAH PLACES
  {
    id: "albalad",
    cityId: "jeddah",
    name: { ar: "منطقة البلد التاريخية", en: "Historic Al-Balad" },
    description: {
      ar: "قلب جدة التاريخي وموقع لليونسكو للتراث، يشتهر ببيوته الحجازية التراثية المتميزة بالرواشين الخشبية البديعة.",
      en: "The historic heart of Jeddah and a UNESCO World Heritage site, famous for its ancient coral-stone houses and detailed wooden Rowashin balconies."
    },
    category: "heritage",
    image: "https://images.unsplash.com/photo-1616190810558-f87243ad4cd8?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    coordinates: { lat: 21.4851, lng: 39.1865 },
    address: { ar: "وسط البلد، جدة", en: "Downtown Al-Balad, Jeddah" },
    openingHours: { ar: "9:00 ص - 10:00 م", en: "9:00 AM - 10:00 PM" },
    priceRange: 1,
    priceText: { ar: "دخول مجاني", en: "Free Entry" },
    googleMapsUrl: "https://maps.google.com/?q=Al+Balad+Historic+Jeddah",
    reviews: [
      { username: "Omar N.", rating: 5, comment: { ar: "السير في حواري البلد يشعرك بعمق التاريخ والتراث الحجازي الجميل.", en: "Walking through Al-Balad's alleyways makes you feel the depth of Hijazi history." }, date: "2026-06-18" }
    ],
    nearbyIds: ["section_b"]
  },
  {
    id: "jeddah_corniche",
    cityId: "jeddah",
    name: { ar: "كورنيش جدة والواجهة البحرية", en: "Jeddah Corniche & Waterfront" },
    description: {
      ar: "شريط ساحلي ممتد على البحر الأحمر، يضم ممشى للياقة وبحيرات اصطناعية ومجسمات فنية رائعة، بالقرب من نافورة الملك فهد.",
      en: "A scenic coastal strip along the Red Sea featuring fitness tracks, artificial lagoons, open-air sculptures, and views of King Fahd's Fountain."
    },
    category: "nature",
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    coordinates: { lat: 21.5173, lng: 39.1129 },
    address: { ar: "كورنيش جدة، حي الشاطئ، جدة", en: "Jeddah Corniche, Al Shati District, Jeddah" },
    openingHours: { ar: "مفتوح على مدار الساعة", en: "Open 24/7" },
    priceRange: 1,
    priceText: { ar: "دخول مجاني", en: "Free Access" },
    googleMapsUrl: "https://maps.google.com/?q=Jeddah+Corniche+Waterfront",
    reviews: [
      { username: "Layla M.", rating: 5, comment: { ar: "مكان جميل لمشاهدة الغروب، والممشى نظيف وواسع ومناسب للعوائل.", en: "Lovely place for sunset views, clean and wide walking path, perfect for families." }, date: "2026-06-22" }
    ],
    nearbyIds: ["red_sea_mall"]
  },
  {
    id: "section_b",
    cityId: "jeddah",
    name: { ar: "مطعم سيكشن بي (برجر)", en: "Section-B Burger Restaurant" },
    description: {
      ar: "أحد أشهر مطاعم البرجر المحلية في جدة، يقدم لحم برجر طازج ومبتكر في أجواء عصرية شبابية مفعمة بالحيوية.",
      en: "One of Jeddah's most famous homegrown burger concepts, serving fresh, gourmet sliders in a lively, modern urban setting."
    },
    category: "food",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 21.5471, lng: 39.1415 },
    address: { ar: "شارع حراء، حي الشاطئ، جدة", en: "Hira St, Al Shati District, Jeddah" },
    openingHours: { ar: "12:00 م - 1:30 ص", en: "12:00 PM - 1:30 AM" },
    priceRange: 2,
    priceText: { ar: "متوسط (40 - 70 ريال للشخص)", en: "Moderate (40 - 70 SAR per person)" },
    googleMapsUrl: "https://maps.google.com/?q=Section+B+Burger+Jeddah",
    reviews: [
      { username: "Tariq K.", rating: 5, comment: { ar: "البرجر ممتاز والبطاطس مقرمشة. من أفضل مطاعم البرجر في المملكة.", en: "Burgers are outstanding, and the fries are crispy. One of the best burger joints in KSA." }, date: "2026-05-30" }
    ],
    nearbyIds: ["albalad", "jeddah_corniche"]
  },
  {
    id: "red_sea_mall",
    cityId: "jeddah",
    name: { ar: "رد سي مول", en: "Red Sea Mall" },
    description: {
      ar: "أحد أكبر المجمعات التجارية بجدة، يضم مئات المحلات وصالات السينما ومجموعة من المطاعم العالمية والأنشطة الترفيهية.",
      en: "A massive, premier shopping mall in North Jeddah, offering hundreds of retail outlets, cinemas, and dining lounges."
    },
    category: "shopping",
    image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 21.6272, lng: 39.1105 },
    address: { ar: "طريق الملك عبدالعزيز، حي الشاطئ، جدة", en: "King Abdulaziz Rd, Al Shati District, Jeddah" },
    openingHours: { ar: "10:00 ص - 11:00 م", en: "10:00 AM - 11:00 PM" },
    priceRange: 2,
    priceText: { ar: "أسعار تجارية متنوعة", en: "Various retail prices" },
    googleMapsUrl: "https://maps.google.com/?q=Red+Sea+Mall+Jeddah",
    reviews: [
      { username: "Maliha S.", rating: 4, comment: { ar: "مول كبير جداً ويوجد به كل شيء، وموقعه ممتاز وقريب من الكورنيش.", en: "Very large mall with everything inside. Great location close to the waterfront." }, date: "2026-06-05" }
    ],
    nearbyIds: ["jeddah_corniche"]
  },

  // ALULA PLACES
  {
    id: "hegra",
    cityId: "alula",
    name: { ar: "الحجر (مدائن صالح)", en: "Hegra (Mada'in Salih)" },
    description: {
      ar: "أول موقع سعودي يدرج في اليونسكو، ويضم مقابر نبطية منحوتة في الصخور الرملية تعود لقرون طويلة.",
      en: "First UNESCO World Heritage site in KSA, featuring monumental Nabataean tombs carved into towering sandstone cliffs."
    },
    category: "heritage",
    image: "https://images.unsplash.com/photo-1629815049061-e0c2534a66e4?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    coordinates: { lat: 26.7915, lng: 37.9512 },
    address: { ar: "محمية الحجر، العلا", en: "Hegra Reserve, AlUla" },
    openingHours: { ar: "9:00 ص - 5:00 م", en: "9:00 AM - 5:00 PM" },
    priceRange: 3,
    priceText: { ar: "95 ريال للبالغين تشمل الجولة بالباص", en: "95 SAR for adults, includes bus tour guide" },
    googleMapsUrl: "https://maps.google.com/?q=Hegra+Madain+Salih+AlUla",
    reviews: [
      { username: "Elena V.", rating: 5, comment: { ar: "مكان ساحر يفوق الخيال، ومنحوتات نبطية تحكي عظمة حضارة عريقة.", en: "A magical place beyond imagination, Nabataean carvings reflecting a great civilization." }, date: "2026-06-27" }
    ],
    nearbyIds: ["elephant_rock", "pink_camel"]
  },
  {
    id: "elephant_rock",
    cityId: "alula",
    name: { ar: "جبل الفيل", en: "Elephant Rock (Jabal AlFil)" },
    description: {
      ar: "تكوين صخري طبيعي مذهل يشبه الفيل، محاط بجلسات رملية دافئة ومقاهٍ تقدم تجربة استرخاء تحت النجوم.",
      en: "An astonishing natural sandstone rock formation shaped like an elephant, with outdoor sand seating and cozy cafes."
    },
    category: "nature",
    image: "https://images.unsplash.com/photo-1641154706848-fe2685794833?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    coordinates: { lat: 26.6262, lng: 37.9942 },
    address: { ar: "طريق حائل، العلا", en: "Hail Road, AlUla" },
    openingHours: { ar: "4:00 م - 12:00 ص", en: "4:00 PM - 12:00 AM" },
    priceRange: 1,
    priceText: { ar: "دخول مجاني (تتطلب المقاهي شراء مأكولات)", en: "Free entry (cafes require orders)" },
    googleMapsUrl: "https://maps.google.com/?q=Elephant+Rock+AlUla",
    reviews: [
      { username: "Nasser M.", rating: 5, comment: { ar: "أجواء خرافية ومريحة جداً بالمساء، وتصميم الجلسات الأرضية جميل.", en: "Incredible vibes and very relaxing at night. The floor seating is beautiful." }, date: "2026-06-12" }
    ],
    nearbyIds: ["hegra", "pink_camel"]
  },
  {
    id: "pink_camel",
    cityId: "alula",
    name: { ar: "مقهى الجمل الوردي", en: "Pink Camel Pastry Boutique" },
    description: {
      ar: "مقهى ومخبز يقع في واحة العلا الخضراء بين مزارع النخيل، يقدم ألذ الحلويات الفرنسية والقهوة المختصة.",
      en: "A boutique pastry cafe nestled within AlUla's green oasis palm groves, serving French sweets and specialty coffee."
    },
    category: "food",
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    coordinates: { lat: 26.6225, lng: 37.9250 },
    address: { ar: "طريق الواحة، العلا", en: "Oasis Road, AlUla" },
    openingHours: { ar: "8:00 ص - 6:00 م", en: "8:00 AM - 6:00 PM" },
    priceRange: 2,
    priceText: { ar: "متوسط (30 - 60 ريال للشخص)", en: "Moderate (30 - 60 SAR per person)" },
    googleMapsUrl: "https://maps.google.com/?q=Pink+Camel+AlUla",
    reviews: [
      { username: "John D.", rating: 4, comment: { ar: "الجلسة تحت النخيل رائعة وتارت التوت لذيذ جداً وأنصح به.", en: "Sitting under the palms is wonderful. The raspberry tart is delicious." }, date: "2026-05-18" }
    ],
    nearbyIds: ["hegra", "elephant_rock"]
  },

  // DAMMAM PLACES
  {
    id: "half_moon",
    cityId: "dammam",
    name: { ar: "شاطئ نصف القمر (الهاف مون)", en: "Half Moon Bay Beach" },
    description: {
      ar: "أحد أشهر شواطئ المنطقة الشرقية، يتميز بمياهه الهادئة الضحلة وأنشطة ركوب الدبابات البحرية والخيول.",
      en: "A renowned sandy crescent beach in the Eastern Province, popular for calm shallow waters, jet-skiing, and horseback riding."
    },
    category: "nature",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    coordinates: { lat: 26.1666, lng: 50.1833 },
    address: { ar: "طريق هاف مون، الخبر/الدمام", en: "Half Moon Rd, Khobar/Dammam" },
    openingHours: { ar: "مفتوح على مدار الساعة", en: "Open 24/7" },
    priceRange: 1,
    priceText: { ar: "دخول مجاني لشاطئ البلدية", en: "Free entry to municipal beach" },
    googleMapsUrl: "https://maps.google.com/?q=Half+Moon+Bay+Dammam",
    reviews: [
      { username: "Sultan A.", rating: 5, comment: { ar: "ممتاز للسباحة والأطفال والأنشطة البحرية متوفرة بكثرة.", en: "Perfect for swimming and kids. Water activities are highly available." }, date: "2026-06-21" }
    ],
    nearbyIds: []
  },

  // ABHA PLACES
  {
    id: "green_mountain",
    cityId: "abha",
    name: { ar: "الجبل الأخضر (جبل ذرة)", en: "Green Mountain" },
    description: {
      ar: "جبل شاهق يضاء ليلاً باللون الأخضر المميز، ويوفر مطلّاً رائعاً وتلفريك ينقل الزوار فوق مدينة أبها المرتفعة.",
      en: "A scenic peak illuminated in vibrant green at night, offering panoramic vistas and a cable car system overlooking Abha city."
    },
    category: "nature",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 18.2141, lng: 42.5028 },
    address: { ar: "حي ذرة، وسط أبها", en: "Dharah District, Central Abha" },
    openingHours: { ar: "2:00 م - 12:00 ص", en: "2:00 PM - 12:00 AM" },
    priceRange: 2,
    priceText: { ar: "تذاكر التلفريك 80 ريال للشخص", en: "Cable car tickets: 80 SAR per person" },
    googleMapsUrl: "https://maps.google.com/?q=Green+Mountain+Abha",
    reviews: [
      { username: "Rawan S.", rating: 5, comment: { ar: "الطقس بارد ومنعش جداً والإطلالة خلابة خاصة مع السحاب.", en: "Very cold and refreshing weather. Breathtaking views especially with the clouds." }, date: "2026-06-24" }
    ],
    nearbyIds: []
  }
];

export const EVENTS = [
  {
    id: "riyadh_season",
    cityId: "riyadh",
    name: { ar: "موسم الرياض", en: "Riyadh Season" },
    description: {
      ar: "مهرجان ترفيهي سنوي عالمي يضم مئات الأنشطة والمسرحيات والقرى الترفيهية والتحديات الرياضية الكبرى.",
      en: "An annual global entertainment festival featuring hundreds of events, theatrical shows, theme parks, and major sports challenges."
    },
    category: "entertainment",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    coordinates: { lat: 24.7712, lng: 46.6289 },
    googleMapsUrl: "https://maps.google.com/?q=Boulevard+City+Riyadh",
    price: { ar: "تتراوح حسب الفعالية", en: "Varies depending on zone/show" },
    startDate: "2026-10-01",
    endDate: "2027-03-15",
    openingHours: { ar: "4:00 م - 2:00 ص", en: "4:00 PM - 2:00 AM" }
  },
  {
    id: "alula_skies",
    cityId: "alula",
    name: { ar: "مهرجان العلا لسماء المدينة", en: "AlUla Skies Festival" },
    description: {
      ar: "مهرجان سنوي مبهر يتيح للزوار ركوب المناطيد الملونة وتجربة مراقبة النجوم في صحراء العلا الصافية ليلاً.",
      en: "An annual festival allowing visitors to fly in hot-air balloons and experience stargazing in AlUla's clear night desert skies."
    },
    category: "entertainment",
    image: "https://images.unsplash.com/photo-1507508011991-846837ec01ac?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    coordinates: { lat: 26.6262, lng: 37.9942 },
    googleMapsUrl: "https://maps.google.com/?q=Elephant+Rock+AlUla",
    price: { ar: "تبدأ تذاكر المنطاد من 150 ريال", en: "Balloon tickets start from 150 SAR" },
    startDate: "2026-09-10",
    endDate: "2026-09-25",
    openingHours: { ar: "5:00 ص - 11:00 م", en: "5:00 AM - 11:00 PM" }
  },
  {
    id: "jeddah_yacht",
    cityId: "jeddah",
    name: { ar: "فعاليات نادي اليخوت بجدة", en: "Jeddah Yacht Club Events" },
    description: {
      ar: "موسم صيفي يضم عروض القوارب الفاخرة، والرياضات المائية، وتشكيلة من أفخم المطاعم والمقاهي المطلة على البحر.",
      en: "A summer season offering luxury yacht shows, marine sports, and a selection of premium seaside cafes and restaurants."
    },
    category: "entertainment",
    image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    coordinates: { lat: 21.6158, lng: 39.1022 },
    googleMapsUrl: "https://maps.google.com/?q=Jeddah+Yacht+Club",
    price: { ar: "تبدأ التذاكر من 75 ريال للمطاعم", en: "Tickets start from 75 SAR for entry/reservations" },
    startDate: "2026-07-01",
    endDate: "2026-08-31",
    openingHours: { ar: "2:00 م - 12:00 ص", en: "2:00 PM - 12:00 AM" }
  }
];
