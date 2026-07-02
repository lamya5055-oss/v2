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
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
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
      ar: "حصن طيني أثري يعود لعام 1895، يمثل رمز توحيد المملكة العربية السعودية ومتحفاً يروي مسيرة التأسيس والبطولة.",
      en: "An iconic clay and mud-brick fortress built in 1895, representing the unification of Saudi Arabia and housing historical exhibitions."
    },
    category: "heritage",
    image: "https://images.unsplash.com/photo-1639031024345-42db5f40c74c?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    coordinates: { lat: 24.6312, lng: 46.7134 },
    address: { ar: "حي الديرة، وسط الرياض", en: "Ad Dirah District, Central Riyadh" },
    openingHours: { ar: "8:00 ص - 9:00 م", en: "8:00 AM - 9:00 PM" },
    priceRange: 1,
    priceText: { ar: "دخول مجاني", en: "Free Entry" },
    googleMapsUrl: "https://maps.google.com/?q=Al+Masmak+Fortress+Riyadh",
    reviews: [
      { username: "Khaled A.", rating: 5, comment: { ar: "مكان تاريخي عظيم يروي تاريخ توحيد المملكة. رائع ومجدد بالكامل.", en: "A great historical landmark recounting Saudi history. Beautifully renovated." }, date: "2026-06-15" },
      { username: "Sarah M.", rating: 4, comment: { ar: "متحف غني بالمعلومات وصديق للعوائل. الدخول مجاني.", en: "Very informative museum and family friendly. Entry is free." }, date: "2026-05-20" }
    ],
    nearbyIds: ["qasr_al_hukum", "muayqiliya_market", "najd_village"]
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
    nearbyIds: ["takya_restaurant", "villa_mamas", "suhail_restaurant"]
  },
  {
    id: "edge_world",
    cityId: "riyadh",
    name: { ar: "حافة العالم (جبل فهرين)", en: "Edge of the World (Jebel Fihrayn)" },
    description: {
      ar: "مطل جرف صخري شاهق يطل على سهل شاسع ممتد، ويوفر منظراً طبيعياً خلاباً لغروب الشمس ومحبي الهايكنج والمغامرة.",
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
    nearbyIds: ["thumamah_park"]
  },
  {
    id: "najd_village",
    cityId: "riyadh",
    name: { ar: "مطعم القرية النجدية", en: "Najd Village Restaurant" },
    description: {
      ar: "مطعم تقليدي فريد مبني على الطراز المعماري لنجد القديمة، يقدم أشهى الأطباق التراثية كالمطازيز والكبسة والجريش.",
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
      { username: "Ryan O.", rating: 5, comment: { ar: "أفضل مكان لتجربة الطعام السعودي التقليدي في جو نجدي أصيل.", en: "The best venue to experience traditional Saudi food in an authentic Najdi atmosphere." }, date: "2026-06-20" }
    ],
    nearbyIds: ["masmak", "faisaliah_tower", "globe_restaurant"]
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
    image: "https://images.unsplash.com/photo-1605371924599-2d0365da1ae0?auto=format&fit=crop&w=800&q=80",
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
    nearbyIds: ["faisaliah_tower", "najd_village", "centria_mall"]
  },
  {
    id: "boulevard_city",
    cityId: "riyadh",
    name: { ar: "بوليفارد سيتي", en: "Boulevard City" },
    description: {
      ar: "الوجهة الترفيهية الأكبر في العاصمة، تضم سينمات ومسارح ومطاعم عالمية ومجسمات مستوحاة من معالم عالمية وألعاب كارتنج وبولينج.",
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
    nearbyIds: ["boulevard_world", "doos_karting", "u_walk"]
  },
  {
    id: "nakheel_mall",
    cityId: "riyadh",
    name: { ar: "النخيل مول", en: "Al Nakheel Mall" },
    description: {
      ar: "أحد أرقى المجمعات التجارية في الرياض، يضم علامات تجارية عالمية وصالة ألعاب عائلية وساحة مطاعم ضخمة وصالة بولينج.",
      en: "One of Riyadh's premier malls, featuring luxury brands, a large family arcade, and a massive food court."
    },
    category: "shopping",
    image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80",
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
    nearbyIds: ["yalla_bowling", "granada_mall"]
  },
  {
    id: "national_museum",
    cityId: "riyadh",
    name: { ar: "المتحف الوطني السعودي", en: "The National Museum of Saudi Arabia" },
    description: {
      ar: "تحفة فنية معمارية وصرح ثقافي عظيم يروي تاريخ شبه الجزيرة العربية والإسلام وتأسيس الدولة السعودية عبر صالات عرض تفاعلية.",
      en: "An architectural masterpiece displaying the deep history of the Arabian Peninsula, Islam, and the Saudi state in interactive galleries."
    },
    category: "heritage",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    coordinates: { lat: 24.6648, lng: 46.7107 },
    address: { ar: "حي المربع، وسط الرياض", en: "Al Murabba District, Central Riyadh" },
    openingHours: { ar: "9:00 ص - 7:00 م", en: "9:00 AM - 7:00 PM" },
    priceRange: 1,
    priceText: { ar: "10 ريال للبالغين (مجاني للطلاب)", en: "10 SAR for adults (Free for students)" },
    googleMapsUrl: "https://maps.google.com/?q=The+National+Museum+Riyadh",
    reviews: [
      { username: "Fatimah H.", rating: 5, comment: { ar: "المعرض رائع ومنظم جداً ومناسب لقضاء يوم كامل بصحبة الأطفال.", en: "Extremely well organized and perfect for a family day with kids." }, date: "2026-06-02" }
    ],
    nearbyIds: ["murabba_palace", "historical_center", "salam_park"]
  },
  {
    id: "murabba_palace",
    cityId: "riyadh",
    name: { ar: "قصر المربع التاريخي", en: "Murabba Palace" },
    description: {
      ar: "المقر التاريخي السكني والإداري للملك المؤسس عبدالعزيز آل سعود، يعرض طرازاً معمارياً نجدياً أصيلاً ومقتنيات ملكية.",
      en: "The historic residence and administrative hub of founding King Abdulaziz, showcasing authentic Najdi architecture and royal archives."
    },
    category: "heritage",
    image: "https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    coordinates: { lat: 24.6631, lng: 46.7090 },
    address: { ar: "حي المربع، وسط الرياض", en: "Al Murabba District, Central Riyadh" },
    openingHours: { ar: "9:00 ص - 6:00 م", en: "9:00 AM - 6:00 PM" },
    priceRange: 1,
    priceText: { ar: "15 ريال للشخص", en: "15 SAR per person" },
    googleMapsUrl: "https://maps.google.com/?q=Murabba+Palace+Riyadh",
    reviews: [
      { username: "Saad U.", rating: 4, comment: { ar: "قصة تأسيس المملكة تتجلى هنا. القصر مبني من الطين والأسقف خشبية كلاسيكية.", en: "The history of Saudi Arabia shines here. Mud-brick structures with classic wooden ceilings." }, date: "2026-05-14" }
    ],
    nearbyIds: ["national_museum", "historical_center", "masmak"]
  },
  {
    id: "historical_center",
    cityId: "riyadh",
    name: { ar: "مركز الملك عبدالعزيز التاريخي", en: "King Abdulaziz Historical Center" },
    description: {
      ar: "واحة ثقافية خضراء في وسط العاصمة تضم حدائق وارفة وممرات مشي وبحيرة صناعية وقاعات مؤتمرات ومتاحف عريقة.",
      en: "A lush green cultural oasis in the city center featuring beautiful public gardens, walking paths, a lagoon, and historic museums."
    },
    category: "heritage",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 24.6645, lng: 46.7115 },
    address: { ar: "شارع الملك سعود، المربع، الرياض", en: "King Saud St, Al Murabba, Riyadh" },
    openingHours: { ar: "مفتوح على مدار الساعة (المعالم مغلقة ليلاً)", en: "Open 24/7 (Exhibitions closed at night)" },
    priceRange: 1,
    priceText: { ar: "دخول مجاني للحدائق", en: "Free entry to gardens" },
    googleMapsUrl: "https://maps.google.com/?q=King+Abdulaziz+Historical+Center+Riyadh",
    reviews: [
      { username: "Abdulrahman G.", rating: 5, comment: { ar: "من أجمل الحدائق العامة في الرياض. هادئة ومليئة بالمساحات الخضراء.", en: "One of the best public parks in Riyadh. Calm and filled with greenery." }, date: "2026-06-11" }
    ],
    nearbyIds: ["national_museum", "murabba_palace", "king_abdullah_park"]
  },
  {
    id: "sky_bridge",
    cityId: "riyadh",
    name: { ar: "جسر المشاهدة ببرج المملكة", en: "Kingdom Centre Sky Bridge" },
    description: {
      ar: "ممر زجاجي معلق على ارتفاع 300 متر أعلى برج المملكة، يوفر إطلالات بانورامية خيالية لا مثيل لها لكامل مدينة الرياض ليلاً ونهاراً.",
      en: "A suspended glass bridge 300 meters high atop Kingdom Tower, offering breathtaking panoramic views of Riyadh's skyline."
    },
    category: "heritage",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    coordinates: { lat: 24.7114, lng: 46.6744 },
    address: { ar: "برج المملكة، طريق الملك فهد، العليا", en: "Kingdom Centre, King Fahd Rd, Al Olaya" },
    openingHours: { ar: "12:00 م - 11:00 م", en: "12:00 PM - 11:00 PM" },
    priceRange: 2,
    priceText: { ar: "69 ريال للبالغين، 23 ريال للأطفال", en: "69 SAR for adults, 23 SAR for kids" },
    googleMapsUrl: "https://maps.google.com/?q=Kingdom+Centre+Sky+Bridge+Riyadh",
    reviews: [
      { username: "Majed N.", rating: 5, comment: { ar: "المنظر من الأعلى بالمساء ساحر ومخيف بنفس الوقت لمن يخاف المرتفعات!", en: "The night view is breathtaking, and a bit thrilling for those afraid of heights!" }, date: "2026-06-28" }
    ],
    nearbyIds: ["centria_mall", "riyadh_park_mall", "faisaliah_tower"]
  },
  {
    id: "faisaliah_tower",
    cityId: "riyadh",
    name: { ar: "برج الفيصلية", en: "Al Faisaliah Tower" },
    description: {
      ar: "أحد أشهر ناطحات السحاب في الرياض، يتميز بتصميمه الهرمي والكرة الزجاجية البراقة، ويحتوي على مركز تسوق فخم ومطاعم سياحية.",
      en: "An iconic pyramid-shaped skyscraper in Riyadh featuring a brilliant glass globe, luxury retail mall, and panoramic fine dining."
    },
    category: "heritage",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 24.6903, lng: 46.6853 },
    address: { ar: "طريق الملك فهد، حي العليا، الرياض", en: "King Fahd Rd, Al Olaya District, Riyadh" },
    openingHours: { ar: "10:00 ص - 11:00 م", en: "10:00 AM - 11:00 PM" },
    priceRange: 3,
    priceText: { ar: "150 ريال للوصول لمنصة المشاهدة", en: "150 SAR for viewing deck access" },
    googleMapsUrl: "https://maps.google.com/?q=Al+Faisaliah+Tower+Riyadh",
    reviews: [
      { username: "Noor S.", rating: 4, comment: { ar: "رمز من رموز الرياض وعمارة فريدة لا تشيخ. الجلسات والمطاعم فخمة.", en: "A landmark of Riyadh with timeless architecture. High-end restaurants and cafes." }, date: "2026-05-19" }
    ],
    nearbyIds: ["globe_restaurant", "sky_bridge", "najd_village"]
  },
  {
    id: "modern_art_jax",
    cityId: "riyadh",
    name: { ar: "المتحف السعودي للفن الحديث (جاكس)", en: "Saudi Museum of Modern Art at Jax" },
    description: {
      ar: "منصة فنية عصرية في حي جاكس الإبداعي بالدرعية، تعرض لوحات فنية وتماثيل تركيبية لفنانين سعوديين وعالميين معاصرين.",
      en: "A contemporary art hub located in Jax District, Diriyah, displaying masterpieces and installations by modern Saudi and global artists."
    },
    category: "heritage",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    coordinates: { lat: 24.7570, lng: 46.5290 },
    address: { ar: "حي جاكس للفنون، الدرعية التاريخية", en: "Jax District, Historic Diriyah" },
    openingHours: { ar: "4:00 م - 11:00 م (مغلق الأحد)", en: "4:00 PM - 11:00 PM (Closed Sundays)" },
    priceRange: 1,
    priceText: { ar: "دخول مجاني (يتطلب حجز مسبق عبر تطبيق فعاليات)", en: "Free Entry (Prior booking required via events app)" },
    googleMapsUrl: "https://maps.google.com/?q=Saudi+Museum+of+Modern+Art+Jax+Diriyah",
    reviews: [
      { username: "Lama W.", rating: 5, comment: { ar: "منطقة جاكس مذهلة والمتحف تحفة للروح والذهن. المعارض متجددة دائماً.", en: "Jax is awesome and this museum is food for the soul. The galleries change constantly." }, date: "2026-06-22" }
    ],
    nearbyIds: ["diriyah", "takya_restaurant"]
  },
  {
    id: "qasr_al_hukum",
    cityId: "riyadh",
    name: { ar: "ساحة قصر الحكم", en: "Qasr Al Hukum Area" },
    description: {
      ar: "القلب السياسي والتاريخي النابض لمدينة الرياض، يضم مبنى الإمارة وممرات المشاة الواسعة المحاطة بالنخيل وأبراج الساعة والأسواق التراثية.",
      en: "The historic administrative heart of Riyadh, featuring local government buildings, palm-lined avenues, clock towers, and traditional souqs."
    },
    category: "heritage",
    image: "https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 24.6300, lng: 46.7120 },
    address: { ar: "حي الديرة، وسط الرياض", en: "Ad Dirah District, Central Riyadh" },
    openingHours: { ar: "مفتوح على مدار الساعة (يفضل زيارته مساءً)", en: "Open 24/7 (Best visited in the evening)" },
    priceRange: 1,
    priceText: { ar: "دخول مجاني", en: "Free Access" },
    googleMapsUrl: "https://maps.google.com/?q=Qasr+Al+Hukum+Riyadh",
    reviews: [
      { username: "Nouf K.", rating: 4, comment: { ar: "منطقة تراثية ممتازة للمشي والتسوق في الأسواق المجاورة كالمعيقلية والزل.", en: "Great heritage district for walking and shopping at Al-Zal or Muayqiliya." }, date: "2026-04-29" }
    ],
    nearbyIds: ["masmak", "muayqiliya_market", "salam_park"]
  },
  {
    id: "muayqiliya_market",
    cityId: "riyadh",
    name: { ar: "أسواق المعيقلية التراثية", en: "Souq Al-Mu'ayqiliya" },
    description: {
      ar: "أقدم مجمع تجاري متكامل في الديرة، يشتهر ببيع دهن العود الفاخر، والبخور، والملابس التقليدية، والقهوة السعودية الأصلية.",
      en: "Riyadh's oldest retail and wholesale market, famous for authentic agarwood, incense, traditional garments, and Saudi spices."
    },
    category: "heritage",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    coordinates: { lat: 24.6305, lng: 46.7105 },
    address: { ar: "شارع الإمام تركي بن عبدالله، الديرة", en: "Imam Turki Rd, Ad Dirah, Riyadh" },
    openingHours: { ar: "9:00 ص - 11:00 م", en: "9:00 AM - 11:00 PM" },
    priceRange: 1,
    priceText: { ar: "دخول مجاني", en: "Free Entry" },
    googleMapsUrl: "https://maps.google.com/?q=Al+Muayqiliya+Market+Riyadh",
    reviews: [
      { username: "Faisal D.", rating: 5, comment: { ar: "أفضل مكان لشراء العطور الشرقية والبشوت الرجالية بأسعار مناسبة وطبيعية.", en: "Best place to buy oriental perfumes and men's Bisht at very reasonable prices." }, date: "2026-06-17" }
    ],
    nearbyIds: ["masmak", "qasr_al_hukum", "national_museum"]
  },
  {
    id: "wadi_hanifa",
    cityId: "riyadh",
    name: { ar: "منتزه وادي حنيفة", en: "Wadi Hanifa Park" },
    description: {
      ar: "ممر مائي طبيعي شاسع ممتد لمسافات طويلة، يتميز بالهدوء التام والبحيرات وقنوات الري وجلسات المشي العائلية المريحة.",
      en: "A sweeping, natural valley corridor with irrigation channels, peaceful streams, scenic walkways, and family picnic sites."
    },
    category: "nature",
    image: "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 24.6000, lng: 46.6800 },
    address: { ar: "جنوب غرب الرياض، طريق وادي حنيفة", en: "Southwest Riyadh, Wadi Hanifa Rd" },
    openingHours: { ar: "مفتوح على مدار الساعة", en: "Open 24/7" },
    priceRange: 1,
    priceText: { ar: "دخول مجاني", en: "Free Entry" },
    googleMapsUrl: "https://maps.google.com/?q=Wadi+Hanifa+Riyadh",
    reviews: [
      { username: "Yasser T.", rating: 5, comment: { ar: "مكان رائع للاستجمام والمشي في الصباح الباكر أو بعد العصر. نظيف وواسع.", en: "Superb place for walking in the early morning or late afternoon. Clean and wide." }, date: "2026-06-30" }
    ],
    nearbyIds: ["wadi_namar", "namar_lake", "salam_park"]
  },
  {
    id: "wadi_namar",
    cityId: "riyadh",
    name: { ar: "منتزه وادي نمار", en: "Wadi Namar Park" },
    description: {
      ar: "منطقة سياحية خلابة تحضن بحيرة واسعة وشلالات وممرات للجري وركوب الدراجات، بالإضافة إلى جلسات مطلة على الجرف المائي.",
      en: "A beautiful desert valley featuring a massive lake, small waterfalls, jogging tracks, cycling paths, and scenic cliffside seating."
    },
    category: "nature",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    coordinates: { lat: 24.5772, lng: 46.6736 },
    address: { ar: "طريق الدائري الجنوبي، حي نمار، الرياض", en: "Southern Ring Rd, Namar District, Riyadh" },
    openingHours: { ar: "مفتوح على مدار الساعة", en: "Open 24/7" },
    priceRange: 1,
    priceText: { ar: "دخول مجاني", en: "Free Entry" },
    googleMapsUrl: "https://maps.google.com/?q=Wadi+Namar+Riyadh",
    reviews: [
      { username: "Waleed F.", rating: 4, comment: { ar: "شلال المياه والبحيرة مبهرين ليلاً. العيب الوحيد هو الزحام في نهاية الأسبوع.", en: "The waterfall and lake look gorgeous at night. Can get crowded on weekends." }, date: "2026-05-24" }
    ],
    nearbyIds: ["namar_lake", "wadi_hanifa", "salam_park"]
  },
  {
    id: "salam_park",
    cityId: "riyadh",
    name: { ar: "منتزه سلام العائلي", en: "Salam Park" },
    description: {
      ar: "حديقة عائلية ضخمة تقع في وسط الرياض، تضم بحيرة كبيرة مع قوارب بدالات، وجزيرة نخيل، ومسارات مغطاة للمشي وملاعب للأطفال.",
      en: "A massive family park in central Riyadh featuring a boating lake, palm island, shaded jogging tracks, and multiple playgrounds."
    },
    category: "nature",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    coordinates: { lat: 24.6210, lng: 46.7125 },
    address: { ar: "حي الديرة، بجوار ساحة قصر الحكم", en: "Ad Dirah, next to Qasr Al Hukum Plaza" },
    openingHours: { ar: "3:00 م - 12:00 ص", en: "3:00 PM - 12:00 AM" },
    priceRange: 1,
    priceText: { ar: "تذكرة الدخول 5.75 ريال (مجاني لذوي الهمم)", en: "Entry ticket 5.75 SAR (Free for disabled visitors)" },
    googleMapsUrl: "https://maps.google.com/?q=Salam+Park+Riyadh",
    reviews: [
      { username: "Alanoud M.", rating: 4, comment: { ar: "منتزه ممتاز وآمن للأطفال. البحيرة والقوارب تجربة ممتعة جداً للعوائل.", en: "Excellent and safe park for kids. Boating on the lake is highly fun for families." }, date: "2026-06-19" }
    ],
    nearbyIds: ["qasr_al_hukum", "masmak", "king_abdullah_park"]
  },
  {
    id: "king_abdullah_park",
    cityId: "riyadh",
    name: { ar: "منتزه الملك عبدالله بالملز", en: "King Abdullah Park" },
    description: {
      ar: "أكبر حديقة عامة في حي الملز، وتشتهر بنافورة المياه المضيئة الراقصة وممرات المشاة الممتدة والمسطحات الخضراء الشاسعة.",
      en: "The largest public park in Al Malaz district, famous for its illuminated dancing laser fountain and wide rolling green lawns."
    },
    category: "nature",
    image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 24.6672, lng: 46.7369 },
    address: { ar: "شارع الأمين، حي الملز، الرياض", en: "Al Ameen St, Al Malaz District, Riyadh" },
    openingHours: { ar: "1:00 م - 11:00 م", en: "1:00 PM - 11:00 PM" },
    priceRange: 1,
    priceText: { ar: "تذكرة الدخول 10 ريال للبالغين", en: "Entry ticket 10 SAR for adults" },
    googleMapsUrl: "https://maps.google.com/?q=King+Abdullah+Park+Riyadh",
    reviews: [
      { username: "Ziyad O.", rating: 5, comment: { ar: "عروض النافورة الراقصة تبدأ بالمساء كل ساعة وهي رائعة وجميلة للغاية.", en: "The dancing fountain shows start in the evening every hour and are super beautiful." }, date: "2026-05-11" }
    ],
    nearbyIds: ["riyadh_zoo", "historical_center", "salam_park"]
  },
  {
    id: "dq_trail",
    cityId: "riyadh",
    name: { ar: "ممشى حي السفارات الصحراوي", en: "Diplomatic Quarter Walking Trail" },
    description: {
      ar: "ممشى فريد ومصمم على الطراز الصحراوي يلتف حول حي السفارات، يطل على وادي حنيفة ويوفر بيئة مثالية للجري والمشي الهادئ.",
      en: "A beautiful desert-scaped perimeter trail looping the DQ, offering scenic views over Wadi Hanifa and a quiet jogging space."
    },
    category: "nature",
    image: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    coordinates: { lat: 24.6780, lng: 46.6260 },
    address: { ar: "طريق وادي حنيفة، حي السفارات، الرياض", en: "Wadi Hanifa Rd, Diplomatic Quarter, Riyadh" },
    openingHours: { ar: "مفتوح على مدار الساعة", en: "Open 24/7" },
    priceRange: 1,
    priceText: { ar: "دخول مجاني", en: "Free Entry" },
    googleMapsUrl: "https://maps.google.com/?q=Diplomatic+Quarter+Trail+Riyadh",
    reviews: [
      { username: "Mariam S.", rating: 5, comment: { ar: "من أفضل المماشي في الرياض، آمن ونظيف جداً، ومناسب لمشاهدة الغروب.", en: "One of the best walking spots in Riyadh, very safe, clean, and perfect for sunsets." }, date: "2026-06-24" }
    ],
    nearbyIds: ["via_riyadh", "u_walk"]
  },
  {
    id: "king_salman_park",
    cityId: "riyadh",
    name: { ar: "مسارات المشي بحديقة الملك سلمان", en: "King Salman Park Walking Tracks" },
    description: {
      ar: "مجموعة من أحدث مسارات المشي وركوب الدراجات المهيأة بالكامل وسط المسطحات الخضراء الشاسعة ضمن مشروع حديقة الملك سلمان الكبرى.",
      en: "Modern and fully accessible walking and cycling loops nestled in expansive green spaces within the King Salman Park project."
    },
    category: "nature",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 24.7100, lng: 46.7200 },
    address: { ar: "موقع قاعدة الرياض الجوية سابقاً، الرياض", en: "Former Riyadh Airbase site, Riyadh" },
    openingHours: { ar: "6:00 ص - 12:00 ص", en: "6:00 AM - 12:00 AM" },
    priceRange: 1,
    priceText: { ar: "دخول مجاني", en: "Free Entry" },
    googleMapsUrl: "https://maps.google.com/?q=King+Salman+Park+Riyadh",
    reviews: [
      { username: "Fahad J.", rating: 4, comment: { ar: "مساحات واسعة ممتازة للجري وركوب الدراجات، والمستقبل واعد للمشروع.", en: "Huge spaces excellent for running and cycling, looking forward to the full opening." }, date: "2026-06-13" }
    ],
    nearbyIds: ["nakheel_mall", "king_abdullah_park"]
  },
  {
    id: "namar_lake",
    cityId: "riyadh",
    name: { ar: "منتزه بحيرة نمار", en: "Lake Park in Namar" },
    description: {
      ar: "ممشى ترابي وحجري يمتد لمسافة كيلومترين بمحاذاة بحيرة وادي نمار الشهيرة، محاط بأشجار النخيل والجلسات الحجرية للعائلات.",
      en: "A scenic 2km lakeside path winding along Wadi Namar, surrounded by luxury palm trees and stone-carved family picnic blocks."
    },
    category: "nature",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 24.5760, lng: 46.6720 },
    address: { ar: "طريق وادي نمار الفرعي، الرياض", en: "Wadi Namar Branch Rd, Riyadh" },
    openingHours: { ar: "مفتوح على مدار الساعة", en: "Open 24/7" },
    priceRange: 1,
    priceText: { ar: "دخول مجاني", en: "Free Entry" },
    googleMapsUrl: "https://maps.google.com/?q=Lake+Park+Namar+Riyadh",
    reviews: [
      { username: "Bader T.", rating: 4, comment: { ar: "أفضل جلسة هادئة ومطل مميز على البحيرة. ممتاز لشرب الشاي عصراً.", en: "The best calm spot with great lake views. Perfect for sipping hot tea at sunset." }, date: "2026-05-18" }
    ],
    nearbyIds: ["wadi_namar", "wadi_hanifa"]
  },
  {
    id: "thumamah_park",
    cityId: "riyadh",
    name: { ar: "منتزه الثمامة البري", en: "Thumamah National Park" },
    description: {
      ar: "المتنفس البري الأبرز لأهالي الرياض، يوفر تجربة ركوب الجمال والخيول والدراجات النارية البرية (الدبابات)، والتقاط وتأجير المخيمات الشتوية.",
      en: "Riyadh's premier desert escape, offering camel and horse riding, quad biking, dune bashing, and winter camp rentals."
    },
    category: "nature",
    image: "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    coordinates: { lat: 25.1764, lng: 46.8458 },
    address: { ar: "طريق الثمامة، شمال شرق الرياض", en: "Thumamah Rd, Northeast Riyadh" },
    openingHours: { ar: "مفتوح على مدار الساعة", en: "Open 24/7" },
    priceRange: 1,
    priceText: { ar: "دخول مجاني (استئجار الدبابات والمخيمات بمبالغ رمزية)", en: "Free entry (ATV and camp rentals are paid)" },
    googleMapsUrl: "https://maps.google.com/?q=Thumamah+National+Park+Riyadh",
    reviews: [
      { username: "Nasser A.", rating: 5, comment: { ar: "مكان مغامرات برية ممتاز بالرياض. أنصح باستئجار دبابات في التلال الرملية.", en: "Great desert adventure spot. Renting quad bikes on the dunes is highly recommended." }, date: "2026-06-08" }
    ],
    nearbyIds: ["edge_world", "shooting_club"]
  },
  {
    id: "rawdat_khuraim",
    cityId: "riyadh",
    name: { ar: "روضة خريم الطبيعية", en: "Rawdat Khuraim Reserve" },
    description: {
      ar: "محمية طبيعية وواحة خضراء وارفة تنبض بالحياة النباتية والحيوانية في مواسم المطر، وتعد خيار الكشتات المفضل في فصل الشتاء.",
      en: "A oasis, green sanctuary and wildlife reserve that blooms beautifully in the rainy season, a popular destination for desert picnics."
    },
    category: "nature",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 25.3850, lng: 47.2880 },
    address: { ar: "طريق روضة خريم، شمال شرق الرياض", en: "Rawdat Khuraim Rd, Northeast of Riyadh" },
    openingHours: { ar: "6:00 ص - 6:00 م", en: "6:00 AM - 6:00 PM" },
    priceRange: 1,
    priceText: { ar: "دخول مجاني", en: "Free Access" },
    googleMapsUrl: "https://maps.google.com/?q=Rawdat+Khuraim+Riyadh",
    reviews: [
      { username: "Tariq M.", rating: 5, comment: { ar: "جنة خضراء بعد المطر ومكان هادئ جداً بعيداً عن صخب الرياض.", en: "A green paradise after the rain. Extremely calm and far from the city noise." }, date: "2026-04-12" }
    ],
    nearbyIds: ["thumamah_park"]
  },
  {
    id: "suhail_restaurant",
    cityId: "riyadh",
    name: { ar: "مطعم سهيل السعودي الفاخر", en: "Suhail Restaurant" },
    description: {
      ar: "يقدم تجربة طعام سعودية راقية تعيد ابتكار الأكلات الشعبية برؤية عصرية وأسلوب فاخر يعكس الضيافة النجدية العريقة.",
      en: "Offers a high-end Saudi fine dining experience, reinventing traditional recipes in a luxury modern setting."
    },
    category: "food",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    coordinates: { lat: 24.7621, lng: 46.6432 },
    address: { ar: "طريق الدائري الشمالي، حي النخيل، الرياض", en: "Northern Ring Rd, Al Nakheel, Riyadh" },
    openingHours: { ar: "12:30 م - 12:00 ص", en: "12:30 PM - 12:00 AM" },
    priceRange: 3,
    priceText: { ar: "مرتفع (150 - 250 ريال للشخص)", en: "High (150 - 250 SAR per person)" },
    googleMapsUrl: "https://maps.google.com/?q=Suhail+Restaurant+Riyadh",
    reviews: [
      { username: "Deema A.", rating: 5, comment: { ar: "الجريش والتميس باللحم ممتازين، الديكورات راقية وتصميم الجلسات رائع.", en: "The Jareesh and meat dishes are fantastic. Classy decor and lovely seating." }, date: "2026-06-23" }
    ],
    nearbyIds: ["diriyah", "takya_restaurant", "riyadh_park_mall"]
  },
  {
    id: "takya_restaurant",
    cityId: "riyadh",
    name: { ar: "مطعم تكية", en: "Takya Restaurant" },
    description: {
      ar: "أول مطعم سعودي يدمج بين المطبخ التراثي المحلي وتقنيات الطهي العصرية الراقية، يطل على حي الطريف بالدرعية التاريخية.",
      en: "The first Saudi fusion restaurant blending local heritage recipes with fine dining culinary arts, overlooking At-Turaif."
    },
    category: "food",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    coordinates: { lat: 24.7335, lng: 46.5775 },
    address: { ar: "مطل البجيري، الدرعية التاريخية", en: "Bujairi Terrace, Historic Diriyah" },
    openingHours: { ar: "1:00 م - 1:00 ص", en: "1:00 PM - 1:00 AM" },
    priceRange: 3,
    priceText: { ar: "مرتفع (180 - 280 ريال للشخص)", en: "High (180 - 280 SAR per person)" },
    googleMapsUrl: "https://maps.google.com/?q=Takya+Restaurant+Bujairi+Terrace+Riyadh",
    reviews: [
      { username: "Bandar S.", rating: 5, comment: { ar: "أكل مبتكر جداً! كبسة الحاشي بطريقتهم خرافية، والخدمة تستحق 5 نجوم.", en: "Super creative food! The Hashi Kabsa is amazing, and the service is easily 5 stars." }, date: "2026-06-14" }
    ],
    nearbyIds: ["diriyah", "villa_mamas", "suhail_restaurant"]
  },
  {
    id: "shababik_restaurant",
    cityId: "riyadh",
    name: { ar: "مطعم شبابيك اللبناني", en: "Shababik Restaurant" },
    description: {
      ar: "يقدم المأكولات اللبنانية الكلاسيكية والمشويات والمقبلات الشهية في أجواء أنيقة وواسعة بحي السليمانية الراقي.",
      en: "Serves classic Lebanese grilled meats and authentic cold/hot mezze in a spacious, elegant setting in Al Sulaimaniyah."
    },
    category: "food",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    coordinates: { lat: 24.7001, lng: 46.6620 },
    address: { ar: "طريق التخصصي، حي السليمانية، الرياض", en: "Takhassusi St, Al Sulaimaniyah, Riyadh" },
    openingHours: { ar: "9:00 ص - 12:30 ص", en: "9:00 AM - 12:30 AM" },
    priceRange: 3,
    priceText: { ar: "مرتفع (100 - 180 ريال للشخص)", en: "High (100 - 180 SAR per person)" },
    googleMapsUrl: "https://maps.google.com/?q=Shababik+Restaurant+Riyadh",
    reviews: [
      { username: "Rami M.", rating: 4, comment: { ar: "مشاوي مشكلة ممتازة وتشكيلة الحمص لذيذة وممتازة. المقهى والحلويات ممتازة.", en: "Excellent mixed grills and hummus platter. Dessert and seating are wonderful." }, date: "2026-05-18" }
    ],
    nearbyIds: ["urth_caffe", "draft_cafe", "faisaliah_tower"]
  },
  {
    id: "villa_mamas",
    cityId: "riyadh",
    name: { ar: "مطعم فيلا مماس الرياض", en: "Villa Mamas Riyadh" },
    description: {
      ar: "مطعم بحريني عالمي للمبدعة رؤيا صالح، يشتهر بتقديم الأطباق الخليجية والشرق أوسطية بنكهات بيتية وتنسيق فاخر بمطل البجيري.",
      en: "A renowned restaurant by Roaya Saleh serving home-style Gulf and Middle Eastern comfort food in a luxury setting at Bujairi."
    },
    category: "food",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    coordinates: { lat: 24.7340, lng: 46.5770 },
    address: { ar: "مطل البجيري، الدرعية التاريخية", en: "Bujairi Terrace, Historic Diriyah" },
    openingHours: { ar: "12:00 م - 12:00 ص", en: "12:00 PM - 12:00 AM" },
    priceRange: 4,
    priceText: { ar: "فاخر جداً (220 - 350 ريال للشخص)", en: "Luxury (220 - 350 SAR per person)" },
    googleMapsUrl: "https://maps.google.com/?q=Villa+Mamas+Bujairi+Terrace+Riyadh",
    reviews: [
      { username: "Sarah L.", rating: 5, comment: { ar: "المجبوس لذيذ جداً كأنه مطبوخ بالمنزل. المنظر الخارجي في الشتاء خيالي.", en: "The Machboos is delicious, tastes just like home cooking. Outdoor winter views are dreamy." }, date: "2026-06-20" }
    ],
    nearbyIds: ["diriyah", "takya_restaurant", "suhail_restaurant"]
  },
  {
    id: "elixir_bunn",
    cityId: "riyadh",
    name: { ar: "إكسير البن للقهوة المختصة", en: "Elixir Bunn Coffee" },
    description: {
      ar: "أحد رواد القهوة المختصة المحليين في المملكة، يقدم خيارات قهوة إسبريسو وقهوة مقطرة ممتازة في صالة ذات تصميم رائع.",
      en: "One of Saudi's specialty coffee pioneers, serving outstanding espresso and pour-overs in a beautifully designed industrial cafe."
    },
    category: "food",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 24.7125, lng: 46.6580 },
    address: { ar: "طريق التخصصي، حي النخيل، الرياض", en: "Takhassusi Rd, Al Nakheel, Riyadh" },
    openingHours: { ar: "6:30 ص - 12:00 ص", en: "6:30 AM - 12:00 AM" },
    priceRange: 2,
    priceText: { ar: "متوسط (20 - 35 ريال للشخص)", en: "Moderate (20 - 35 SAR per person)" },
    googleMapsUrl: "https://maps.google.com/?q=Elixir+Bunn+Specialty+Coffee+Riyadh",
    reviews: [
      { username: "Khaled W.", rating: 5, comment: { ar: "القهوة المقطرة ممتازة (كولومبية) وخدمة الموظفين سريعة وودودة.", en: "The V60 pour-over (Colombian) is excellent, and the staff are fast and friendly." }, date: "2026-06-25" }
    ],
    nearbyIds: ["the_zone", "draft_cafe", "nakheel_mall"]
  },
  {
    id: "draft_cafe",
    cityId: "riyadh",
    name: { ar: "درافت كافيه", en: "Draft Cafe" },
    description: {
      ar: "مساحة مريحة ومبتكرة تجمع بين القهوة اللذيذة ومتجر هدايا قرطاسية فنية، مناسب جداً للعمل أو القراءة والهدوء.",
      en: "A cozy and creative space combining premium coffee with a boutique stationeries and art store, perfect for remote work."
    },
    category: "food",
    image: "https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    coordinates: { lat: 24.7210, lng: 46.6780 },
    address: { ar: "طريق الملك عبدالعزيز، حي السليمانية", en: "King Abdulaziz Rd, Al Sulaimaniyah, Riyadh" },
    openingHours: { ar: "7:00 ص - 1:00 ص", en: "7:00 AM - 1:00 AM" },
    priceRange: 2,
    priceText: { ar: "متوسط (25 - 45 ريال للشخص)", en: "Moderate (25 - 45 SAR per person)" },
    googleMapsUrl: "https://maps.google.com/?q=Draft+Cafe+Sulaimaniyah+Riyadh",
    reviews: [
      { username: "Reem V.", rating: 4, comment: { ar: "اللاتيه الحار وسبانش كيك لذيذين، بيئة العمل هنا مريحة وهادئة.", en: "The hot latte and spanish cake are yummy. The work environment here is quiet and cozy." }, date: "2026-05-30" }
    ],
    nearbyIds: ["shababik_restaurant", "urth_caffe", "elixir_bunn"]
  },
  {
    id: "half_million",
    cityId: "riyadh",
    name: { ar: "مقهى هاف مليون", en: "Half Million Coffee" },
    description: {
      ar: "علامة تجارية سعودية ناجحة تشتهر بالقهوة الممتازة والمبتكرة السريعة بأسعار مناسبة، وخاصة قهوة السيجنتشر الباردة.",
      en: "A highly successful Saudi homegrown brand famous for fast, high-quality specialty coffee at smart affordable prices."
    },
    category: "food",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 24.7050, lng: 46.6740 },
    address: { ar: "شارع التحلية، حي العليا، الرياض", en: "Tahlia St, Al Olaya District, Riyadh" },
    openingHours: { ar: "مفتوح 24 ساعة", en: "Open 24/7" },
    priceRange: 1,
    priceText: { ar: "اقتصادي (12 - 20 ريال للشخص)", en: "Affordable (12 - 20 SAR per person)" },
    googleMapsUrl: "https://maps.google.com/?q=Half+Million+Coffee+Tahlia+Riyadh",
    reviews: [
      { username: "Sultan D.", rating: 5, comment: { ar: "أفضل قيمة مقابل جودة. السيجنتشر البارد والحار رائعين وخطواتهم سريعة.", en: "Best value and quality. The signature drinks (hot & cold) are outstanding." }, date: "2026-06-26" }
    ],
    nearbyIds: ["najd_village", "tobys_estate", "panorama_mall"]
  },
  {
    id: "urth_caffe",
    cityId: "riyadh",
    name: { ar: "إيرث كافيه العضوي", en: "Urth Caffe" },
    description: {
      ar: "فرع المقهى الأمريكي الشهير، يقدم قهوة عضوية وشاي الماتشا الياباني وأطباقاً صحية ونباتية مبتكرة في جلسات خارجية حيوية.",
      en: "Popular LA organic cafe in Riyadh serving premium organic coffees, fine matcha green teas, and healthy farm-to-table plates."
    },
    category: "food",
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    coordinates: { lat: 24.7005, lng: 46.6730 },
    address: { ar: "شارع التحلية، السليمانية، الرياض", en: "Tahlia St, Al Sulaimaniyah, Riyadh" },
    openingHours: { ar: "7:00 ص - 1:00 ص", en: "7:00 AM - 1:00 AM" },
    priceRange: 2,
    priceText: { ar: "متوسط (40 - 75 ريال للشخص)", en: "Moderate (40 - 75 SAR per person)" },
    googleMapsUrl: "https://maps.google.com/?q=Urth+Caffe+Tahlia+Riyadh",
    reviews: [
      { username: "Dina Q.", rating: 4, comment: { ar: "كيكة العسل اللذيذة وماتشا لاتيه مميزين جداً، والجلسة ممتعة ومكتملة دائماً.", en: "Honey cake and matcha latte are very distinct. The place is always buzzing." }, date: "2026-06-03" }
    ],
    nearbyIds: ["shababik_restaurant", "draft_cafe", "half_million"]
  },
  {
    id: "tobys_estate",
    cityId: "riyadh",
    name: { ar: "توبيز إستيت للقهوة المختصة", en: "Toby's Estate" },
    description: {
      ar: "مقهى أسترالي فاخر يتميز بتصميمات داخلية أنيقة وجريئة، ويقدم تشكيلة فريدة من أنواع حبوب البن الحصرية والكرواسون الطازج.",
      en: "An upscale Australian cafe with beautiful, bold interiors, offering premium single-origin beans and freshly baked pastries."
    },
    category: "food",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 24.7680, lng: 46.6450 },
    address: { ar: "طريق التخصصي، حي المحمدية، الرياض", en: "Takhassusi Rd, Al Mohammadiyah, Riyadh" },
    openingHours: { ar: "6:00 ص - 1:00 ص", en: "6:00 AM - 1:00 AM" },
    priceRange: 2,
    priceText: { ar: "متوسط (25 - 45 ريال للشخص)", en: "Moderate (25 - 45 SAR per person)" },
    googleMapsUrl: "https://maps.google.com/?q=Tobys+Estate+Specialty+Coffee+Riyadh",
    reviews: [
      { username: "Noura A.", rating: 5, comment: { ar: "ديكور المكان مريح والألوان جميلة جداً، فلات وايت مثالي وموزون.", en: "The decor is soothing and colors are beautiful. Flat white is absolutely spot on." }, date: "2026-06-28" }
    ],
    nearbyIds: ["the_zone", "half_million", "u_walk"]
  },
  {
    id: "boulevard_world",
    cityId: "riyadh",
    name: { ar: "بوليفارد ورلد", en: "Boulevard World" },
    description: {
      ar: "المدينة الترفيهية العالمية الأكبر من نوعها، تضم مناطق مستوحاة من عدة بلدان مختلفة، وتضم أكبر بحيرة صناعية في العالم.",
      en: "A massive multi-cultural entertainment park showcasing international zones, global cuisines, and the world's largest artificial lake."
    },
    category: "entertainment",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    coordinates: { lat: 24.7735, lng: 46.6080 },
    address: { ar: "طريق الملك خالد الفرعي، حطين، الرياض", en: "King Khalid Branch Rd, Hittin, Riyadh" },
    openingHours: { ar: "4:00 م - 12:00 ص (موسمي)", en: "4:00 PM - 12:00 AM (Seasonal)" },
    priceRange: 3,
    priceText: { ar: "التذاكر تبدأ من 29 ريال للزون وتختلف للألعاب", en: "Tickets from 29 SAR for entry (rides separate)" },
    googleMapsUrl: "https://maps.google.com/?q=Boulevard+World+Riyadh",
    reviews: [
      { username: "Hussain M.", rating: 5, comment: { ar: "رحلة حول العالم في 4 ساعات! التنظيم رائع والألعاب المائية والتجربة مبهرة.", en: "A trip around the world in 4 hours! The organization is great and water rides are amazing." }, date: "2026-06-12" }
    ],
    nearbyIds: ["boulevard_city", "doos_karting", "padel_in"]
  },
  {
    id: "riyadh_zoo",
    cityId: "riyadh",
    name: { ar: "حديقة الحيوان بالرياض", en: "Riyadh Zoo" },
    description: {
      ar: "حديقة حيوانات عريقة تم تجديدها بالكامل، تضم أكثر من 1500 حيوان من الفصائل النادرة ومناطق جذب وتجارب تفاعلية للأطفال.",
      en: "A classic city zoo fully modernized, housing over 1500 rare animals, feeding attractions, and kids interactive zones."
    },
    category: "entertainment",
    image: "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    coordinates: { lat: 24.6775, lng: 46.7380 },
    address: { ar: "شارع مصعب بن عمير، الملز، الرياض", en: "Mosaab Bin Omair St, Al Malaz, Riyadh" },
    openingHours: { ar: "9:00 ص - 5:00 م", en: "9:00 AM - 5:00 PM" },
    priceRange: 1,
    priceText: { ar: "تذكرة الكبار 11.5 ريال، الأطفال 5.75 ريال", en: "Tickets 11.5 SAR for adults, 5.75 SAR for kids" },
    googleMapsUrl: "https://maps.google.com/?q=Riyadh+Zoo+Malaz",
    reviews: [
      { username: "Mashael T.", rating: 4, comment: { ar: "التحديثات الأخيرة جعلتها رائعة وممتعة جداً. رحلة القطار جميلة للعائلة.", en: "The recent updates made it gorgeous. The train ride is awesome for families." }, date: "2026-05-09" }
    ],
    nearbyIds: ["king_abdullah_park", "historical_center", "national_museum"]
  },
  {
    id: "doos_karting",
    cityId: "riyadh",
    name: { ar: "دوس كارتنج للسباق", en: "Doos Karting" },
    description: {
      ar: "أول مضمار سباق سيارات كارتنج كهربائية مغلق ومتعدد الطوابق في الرياض، يوفر إثارة وسرعة قصوى ببيئة آمنة للمنافسة.",
      en: "Riyadh's first multi-level indoor electric go-karting arena, offering maximum speed, safety, and adrenaline rushes."
    },
    category: "entertainment",
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    coordinates: { lat: 24.7525, lng: 46.6210 },
    address: { ar: "حي حطين، شمال الرياض، طريق الدائري الشمالي", en: "Hittin District, North Riyadh, Northern Ring Rd" },
    openingHours: { ar: "4:00 م - 12:00 ص", en: "4:00 PM - 12:00 AM" },
    priceRange: 3,
    priceText: { ar: "جلسة السباق بـ 130 ريال للشخص", en: "Race session for 130 SAR per person" },
    googleMapsUrl: "https://maps.google.com/?q=Doos+Karting+Riyadh",
    reviews: [
      { username: "Osama U.", rating: 5, comment: { ar: "حماس كبير وسيارات سريعة وتجاوبها سريع، سأكرر الزيارة بالتأكيد مع أصدقائي.", en: "Awesome adrenaline rush, fast responsive karts. Definitely coming back with friends." }, date: "2026-06-27" }
    ],
    nearbyIds: ["boulevard_city", "boulevard_world", "padel_in"]
  },
  {
    id: "padel_in",
    cityId: "riyadh",
    name: { ar: "نادي بادل إن الرياض", en: "Padel In Riyadh" },
    description: {
      ar: "صالات وملاعب تنس بادل مغلقة ومكيفة ومجهزة بأحدث الأنظمة والتجهيزات الأرضية، متوفر بها استئجار مضارب وتدريب للمبتدئين.",
      en: "Premium fully air-conditioned indoor padel courts, offering equipment rentals and professional coaching for beginners."
    },
    category: "entertainment",
    image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 24.7950, lng: 46.6520 },
    address: { ar: "طريق الملك فهد، حي الصحافة، الرياض", en: "King Fahd Rd, Al Sahafah, Riyadh" },
    openingHours: { ar: "7:00 ص - 2:00 ص", en: "7:00 AM - 2:00 AM" },
    priceRange: 2,
    priceText: { ar: "تأجير الملعب 200 - 320 ريال للساعة", en: "Court rental 200 - 320 SAR per hour" },
    googleMapsUrl: "https://maps.google.com/?q=Padel+In+Riyadh",
    reviews: [
      { username: "Anas G.", rating: 4, comment: { ar: "ملاعب نظيفة والتكييف بارد وممتاز للعب في حرارة الصيف.", en: "Clean courts and very strong AC, excellent for playing in the summer heat." }, date: "2026-06-15" }
    ],
    nearbyIds: ["doos_karting", "boulevard_world", "riyadh_park_mall"]
  },
  {
    id: "shooting_club",
    cityId: "riyadh",
    name: { ar: "نادي الرماية بالرياض", en: "Riyadh Shooting Club" },
    description: {
      ar: "وجهة حافلة بالحماس للرماية بالمسدسات والبنادق الحقيقية تحت توجيه مدربين محترفين ومعايير أمنية صارمة تناسب الجميع.",
      en: "An adrenaline-fueled target shooting arena with live ammunition under direct professional coaching and maximum safety."
    },
    category: "entertainment",
    image: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    coordinates: { lat: 24.9120, lng: 46.5200 },
    address: { ar: "طريق بنبان، شمال الرياض", en: "Banban Area, North Riyadh" },
    openingHours: { ar: "4:00 م - 11:00 م", en: "4:00 PM - 11:00 PM" },
    priceRange: 3,
    priceText: { ar: "تبدأ الباقات من 150 ريال للرماية", en: "Shooting packages start from 150 SAR" },
    googleMapsUrl: "https://maps.google.com/?q=Riyadh+Top+Shooting+Club",
    reviews: [
      { username: "Yousef T.", rating: 5, comment: { ar: "تجربة رماية حماسية جداً وآمنة لأقصى حد. طاقم العمل متعاون ومنتبه.", en: "Extremely fun and safe. The staff are highly helpful and strict about safety." }, date: "2026-06-22" }
    ],
    nearbyIds: ["thumamah_park", "aghur_equestrian"]
  },
  {
    id: "aghur_equestrian",
    cityId: "riyadh",
    name: { ar: "نادي الأغور للفروسية وركوب الخيل", en: "Al-Aghur Equestrian Club" },
    description: {
      ar: "يقدم دروساً لركوب الخيل وحصص الفروسية الاحترافية وقفز الحواجز، في أجواء هادئة وتصميم ريفي رائع مع مقهى مريح.",
      en: "Offering horseback riding lessons, showjumping training, and relaxing trail rides in a beautiful ranch-style layout with a cozy cafe."
    },
    category: "entertainment",
    image: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    coordinates: { lat: 24.8110, lng: 46.5810 },
    address: { ar: "طريق صلبوخ، حي الملقا، الرياض", en: "Salbukh Rd, Al Malqa, Riyadh" },
    openingHours: { ar: "4:00 م - 10:00 م (مغلق الأحد)", en: "4:00 PM - 10:00 PM (Closed Sundays)" },
    priceRange: 3,
    priceText: { ar: "جلسة ركوب خيل حرة بـ 120 ريال لـ 45 دقيقة", en: "Leisure horse riding 120 SAR for 45 mins" },
    googleMapsUrl: "https://maps.google.com/?q=Al+Aghur+Equestrian+Club+Riyadh",
    reviews: [
      { username: "Mona R.", rating: 5, comment: { ar: "المكان رائع جداً، المدربين ممتازين والخيل هادئة ومناسبة للمبتدئين.", en: "Stunning ranch. Trainers are very good and horses are gentle for beginners." }, date: "2026-06-05" }
    ],
    nearbyIds: ["shooting_club", "boulevard_city"]
  },
  {
    id: "yalla_bowling",
    cityId: "riyadh",
    name: { ar: "يلا بولينج للتحدي", en: "Yalla! Bowling" },
    description: {
      ar: "صالة بولينج وصالة ألعاب عصرية تضم مسارات مجهزة بأحدث التقنيات وألعاب أركيد وبلياردو وعشاء خفيف.",
      en: "A vibrant, modern bowling alley and arcade featuring advanced lanes, arcade gaming, pool tables, and light dining."
    },
    category: "entertainment",
    image: "https://images.unsplash.com/photo-1538510116872-5655530fb13c?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    coordinates: { lat: 24.7575, lng: 46.7138 },
    address: { ar: "داخل النخيل مول، طريق عثمان بن عفان", en: "Inside Al Nakheel Mall, Othman Bin Affan Rd, Riyadh" },
    openingHours: { ar: "10:00 ص - 12:00 ص", en: "10:00 AM - 12:00 AM" },
    priceRange: 2,
    priceText: { ar: "45 - 60 ريال للقيم للشخص الواحد", en: "45 - 60 SAR per game per person" },
    googleMapsUrl: "https://maps.google.com/?q=Yalla+Bowling+Nakheel+Mall+Riyadh",
    reviews: [
      { username: "Abdulaziz W.", rating: 4, comment: { ar: "ممتعة جداً ومكان رائع لتحدي الأصدقاء، مسارات البولينج بحالة ممتازة.", en: "Very fun and great for challenging friends. Lanes are in top condition." }, date: "2026-05-19" }
    ],
    nearbyIds: ["nakheel_mall", "granada_mall"]
  },
  {
    id: "nabt_fen",
    cityId: "riyadh",
    name: { ar: "مساحة نبت فن لورش العمل الفنية", en: "Nabt Fen Art Space" },
    description: {
      ar: "مساحة إبداعية وحاضنة للفنون تقدم ورش عمل فنية تفاعلية للرسم، وصناعة الفخار، وتنسيق الزهور في جو ثقافي ملهم.",
      en: "A creative arts space offering workshops in painting, pottery making, flower design, and crafts in an inspiring environment."
    },
    category: "entertainment",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    coordinates: { lat: 24.7180, lng: 46.6690 },
    address: { ar: "شارع التخصصي، حي الياسمين، الرياض", en: "Takhassusi St, Al Yasmin, Riyadh" },
    openingHours: { ar: "3:00 م - 11:00 م", en: "3:00 PM - 11:00 PM" },
    priceRange: 2,
    priceText: { ar: "الورش تبدأ من 150 ريال شاملة المواد", en: "Workshops start from 150 SAR including materials" },
    googleMapsUrl: "https://maps.google.com/?q=Nabt+Fen+Riyadh",
    reviews: [
      { username: "Jana M.", rating: 5, comment: { ar: "جربت ورشة صناعة الفخار وكانت ممتعة وتعليمية للغاية. أنصح بها وبقوة.", en: "Tried the pottery workshop and it was highly therapeutic and fun. Highly recommend." }, date: "2026-06-29" }
    ],
    nearbyIds: ["elixir_bunn", "the_zone"]
  },
  {
    id: "muvi_uwalk",
    cityId: "riyadh",
    name: { ar: "موڤي سينما يو ووك", en: "Muvi Cinemas U-Walk" },
    description: {
      ar: "إحدى أفخم صالات السينما بالرياض، توفر شاشات عريضة وتجربة مقاعد لكجري ومأكولات سينمائية فاخرة بمجمع يو ووك.",
      en: "One of Riyadh's movie theaters, offering VIP screens, luxury recliner seating, and a premium snack menu at U-Walk."
    },
    category: "entertainment",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 24.7262, lng: 46.6348 },
    address: { ar: "مجمع يو ووك، طريق الأمير تركي، الرياض", en: "U-Walk Plaza, Prince Turki Rd, Riyadh" },
    openingHours: { ar: "10:00 ص - 2:00 ص", en: "10:00 AM - 2:00 AM" },
    priceRange: 2,
    priceText: { ar: "تبدأ التذاكر من 55 ريال للتذاكر القياسية", en: "Tickets start from 55 SAR for standard screens" },
    googleMapsUrl: "https://maps.google.com/?q=Muvi+Cinemas+U+Walk+Riyadh",
    reviews: [
      { username: "Sami Q.", rating: 4, comment: { ar: "الشاشات الكبرى والصوت رائعين، والمقاعد مريحة للغاية وفسيحة.", en: "The screens and surround sound are great, and the seating is extra comfy." }, date: "2026-06-01" }
    ],
    nearbyIds: ["u_walk", "dq_trail", "riyadh_park_mall"]
  },
  {
    id: "escape_room",
    cityId: "riyadh",
    name: { ar: "اسكيب ذا روم للهروب والمغامرة", en: "Escape The Room Riyadh" },
    description: {
      ar: "لعبة جماعية مليئة بالألغاز والغموض، حيث يتعين عليك وفريقك التعاون لفك الرموز والهروب من غرفة مغلقة في غضون 60 دقيقة.",
      en: "A challenging real-life escape game where you work in teams to find clues, solve puzzles, and escape within 60 minutes."
    },
    category: "entertainment",
    image: "https://images.unsplash.com/photo-1519074069444-1ba4e6664104?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    coordinates: { lat: 24.7080, lng: 46.6800 },
    address: { ar: "شارع التخصصي، حي العليا، الرياض", en: "Takhassusi St, Al Olaya District, Riyadh" },
    openingHours: { ar: "2:00 م - 12:00 ص", en: "2:00 PM - 12:00 AM" },
    priceRange: 2,
    priceText: { ar: "120 - 150 ريال للشخص (حسب عدد الفريق)", en: "120 - 150 SAR per person (depends on team size)" },
    googleMapsUrl: "https://maps.google.com/?q=Escape+The+Room+Riyadh",
    reviews: [
      { username: "Rayan S.", rating: 5, comment: { ar: "الألغاز مبدعة وتصميم الغرف متقن. تجربة رائعة مع الزملاء والعائلة.", en: "Puzzles are very smart and rooms are well built. A great team building activity." }, date: "2026-05-27" }
    ],
    nearbyIds: ["najd_village", "panorama_mall", "half_million"]
  },
  {
    id: "riyadh_park_mall",
    cityId: "riyadh",
    name: { ar: "الرياض بارك مول", en: "Riyadh Park Mall" },
    description: {
      ar: "مجمع تجاري رئيسي يتميز بسقفه الزجاجي وموقعه الاستراتيجي، ويحتوي على صالات سينما آيماكس ومنطقة ألعاب أطفال ضخمة وأرقى المطاعم الكاجوال.",
      en: "A premier shopping mall featuring a striking glass roof, housing IMAX cinema halls, massive arcade parks, and trendy casual cafes."
    },
    category: "shopping",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    coordinates: { lat: 24.7562, lng: 46.6301 },
    address: { ar: "طريق الدائري الشمالي، حي العقيق، الرياض", en: "Northern Ring Rd, Al Aqeeq, Riyadh" },
    openingHours: { ar: "9:00 ص - 12:00 ص", en: "9:00 AM - 12:00 AM" },
    priceRange: 2,
    priceText: { ar: "أسعار تجارية متنوعة", en: "Various retail prices" },
    googleMapsUrl: "https://maps.google.com/?q=Riyadh+Park+Mall",
    reviews: [
      { username: "Jamilah K.", rating: 5, comment: { ar: "من أفضل المولات لشراء العلامات التجارية الحديثة، والمطاعم الخارجية رائعة.", en: "One of the best malls for modern brands, and the outdoor dining is excellent." }, date: "2026-06-21" }
    ],
    nearbyIds: ["u_walk", "boulevard_city", "padel_in"]
  },
  {
    id: "u_walk",
    cityId: "riyadh",
    name: { ar: "مجمع يو ووك المفتوح", en: "U Walk" },
    description: {
      ar: "ممشى مفتوح مميز يمتد لمسافة طويلة محاط بمجموعة من أشهر المطاعم والمقاهي وصالونات التجميل والسينما وجلسات خارجية حيوية.",
      en: "A vibrant outdoor strip lined with popular restaurants, cafes, luxury salons, cinemas, and beautiful walking fountains."
    },
    category: "shopping",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 24.7260, lng: 46.6350 },
    address: { ar: "طريق الأمير تركي بن عبدالعزيز الأول، جامعة الملك سعود", en: "Prince Turki Rd, King Saud University, Riyadh" },
    openingHours: { ar: "9:00 ص - 2:00 ص", en: "9:00 AM - 2:00 AM" },
    priceRange: 2,
    priceText: { ar: "متوسط إلى مرتفع", en: "Moderate to high prices" },
    googleMapsUrl: "https://maps.google.com/?q=U+Walk+Riyadh",
    reviews: [
      { username: "Yazeed N.", rating: 5, comment: { ar: "المكان رائع جداً للمشي ليلاً في الطقس الجيد وممتلئ بالمطاعم الفخمة.", en: "Awesome spot for night walks in nice weather. Packed with premium cafes." }, date: "2026-06-25" }
    ],
    nearbyIds: ["muvi_uwalk", "riyadh_park_mall", "the_zone"]
  },
  {
    id: "the_zone",
    cityId: "riyadh",
    name: { ar: "مجمع ذا زون التجاري المفتوح", en: "The Zone" },
    description: {
      ar: "مجمع تجاري فاخر مكشوف ومفتوح يضم نافورة راقصة في الوسط ومجموعة ممتازة من المقاهي الراقية والحلويات والمحلات المختارة.",
      en: "An upscale open-air plaza featuring central dancing fountains, gourmet cafes, pastry shops, and curated fashion boutiques."
    },
    category: "shopping",
    image: "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    coordinates: { lat: 24.7115, lng: 46.6575 },
    address: { ar: "طريق التخصصي، حي المحمدية، الرياض", en: "Takhassusi St, Al Mohammadiyah District, Riyadh" },
    openingHours: { ar: "8:00 ص - 1:00 ص", en: "8:00 AM - 1:00 AM" },
    priceRange: 2,
    priceText: { ar: "متوسط إلى مرتفع", en: "Moderate to high prices" },
    googleMapsUrl: "https://maps.google.com/?q=The+Zone+Mall+Riyadh",
    reviews: [
      { username: "Abeer F.", rating: 4, comment: { ar: "جلسات المطاعم حول النافورة بالمساء جميلة، خيارات الحلويات متطورة.", en: "Seating around the fountain at night is gorgeous. The dessert options are high class." }, date: "2026-06-18" }
    ],
    nearbyIds: ["elixir_bunn", "u_walk", "tobys_estate"]
  },
  {
    id: "centria_mall",
    cityId: "riyadh",
    name: { ar: "سنتريا مول الفاخر", en: "Centria Mall" },
    description: {
      ar: "وجهة التسوق الفاخرة والأكثر حصرية في الرياض، يضم أشهر دور الأزياء والمجوهرات العالمية الراقية والمطاعم الفخمة.",
      en: "Riyadh's premier luxury shopping destination, home to world-renowned designer fashion houses and fine dining salons."
    },
    category: "shopping",
    image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    coordinates: { lat: 24.6980, lng: 46.6850 },
    address: { ar: "تقاطع شارع العليا مع شارع التحلية، الرياض", en: "Olaya St crossing Tahlia St, Riyadh" },
    openingHours: { ar: "10:00 ص - 10:00 م", en: "10:00 AM - 10:00 PM" },
    priceRange: 3,
    priceText: { ar: "مرتفع وتجاري فاخر", en: "High-end luxury pricing" },
    googleMapsUrl: "https://maps.google.com/?q=Centria+Mall+Riyadh",
    reviews: [
      { username: "Hamed M.", rating: 5, comment: { ar: "مول هادئ ومريح جداً، مخصص للماركات العالمية الفاخرة والمطاعم بالأعلى ممتازة.", en: "Very quiet and pleasant mall. Dedicated to luxury brands, and top floor restaurants are superb." }, date: "2026-05-22" }
    ],
    nearbyIds: ["sky_bridge", "faisaliah_tower", "globe_restaurant"]
  },
  {
    id: "via_riyadh",
    cityId: "riyadh",
    name: { ar: "فيا الرياض الفاخر", en: "VIA Riyadh" },
    description: {
      ar: "مجمع مصمم على الطراز السلماني التراثي الفاخر، يضم مجموعة من أرقى فنادق العالم وصالات سينما حصرية ومطاعم عالمية وماركات نادرة.",
      en: "An ultra-luxury Salmani-designed heritage plaza, home to world-class dining, upscale cinemas, and exclusive global boutiques."
    },
    category: "shopping",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    coordinates: { lat: 24.6850, lng: 46.6230 },
    address: { ar: "حي الهدا، بجانب فندق الريتز كارلتون، الرياض", en: "Al Hada District, next to Ritz-Carlton, Riyadh" },
    openingHours: { ar: "10:00 ص - 2:00 ص", en: "10:00 AM - 2:00 AM" },
    priceRange: 4,
    priceText: { ar: "أسعار فاخرة وحصرية", en: "Exclusive luxury pricing" },
    googleMapsUrl: "https://maps.google.com/?q=VIA+Riyadh",
    reviews: [
      { username: "Ghada S.", rating: 5, comment: { ar: "تصميم عمراني فاخر وتفاصيل سالمانية مذهلة. السينما هنا تجربة فريدة لا تنسى.", en: "Architectural masterpiece with stunning Salmani details. Cinema here is a unique experience." }, date: "2026-06-26" }
    ],
    nearbyIds: ["dq_trail", "u_walk"]
  },
  {
    id: "roshn_front",
    cityId: "riyadh",
    name: { ar: "واجهة روشن للتسوق والترفيه", en: "Roshn Front" },
    description: {
      ar: "مجمع تجاري مكشوف مصمم بذكاء، يتميز بمساحات خضراء وممرات مائية وجلسات خارجية ومطاعم وسينمات ويعد مقصداً عائلياً رائعاً.",
      en: "A beautifully laid out open-air shopping front with waterfalls, outdoor dining lanes, and premier cinema screens."
    },
    category: "shopping",
    image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    coordinates: { lat: 24.8260, lng: 46.7280 },
    address: { ar: "طريق مطار الملك خالد الدولي، الرياض", en: "King Khalid Airport Rd, Riyadh" },
    openingHours: { ar: "9:00 ص - 1:00 ص", en: "9:00 AM - 1:00 AM" },
    priceRange: 2,
    priceText: { ar: "متوسط إلى مرتفع", en: "Moderate to high pricing" },
    googleMapsUrl: "https://maps.google.com/?q=Roshn+Front+Riyadh",
    reviews: [
      { username: "Khaled E.", rating: 5, comment: { ar: "من أروع وجهات التسوق المفتوحة بالرياض ومسارات المشي مريحة وممتعة.", en: "One of Riyadh's finest open-air lifestyle destinations. Walk tracks are very nice." }, date: "2026-06-29" }
    ],
    nearbyIds: ["granada_mall", "nakheel_mall"]
  },
  {
    id: "granada_mall",
    cityId: "riyadh",
    name: { ar: "غرناطة مول", en: "Granada Mall" },
    description: {
      ar: "أحد المجمعات التجارية التاريخية والكبرى بشرق الرياض، يضم واحة داخلية ومدينة ألعاب ومتاجر الكترونية وأزياء فسيحة.",
      en: "A major, classic shopping mall in East Riyadh, featuring an indoor oasis, amusement zones, and retail outlets."
    },
    category: "shopping",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0db9a?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    coordinates: { lat: 24.7820, lng: 46.7260 },
    address: { ar: "طريق الدائري الشرقي، حي الشهداء، الرياض", en: "Eastern Ring Rd, Al Shuhada, Riyadh" },
    openingHours: { ar: "10:00 ص - 11:00 م", en: "10:00 AM - 11:00 PM" },
    priceRange: 2,
    priceText: { ar: "أسعار تجارية متنوعة", en: "Various retail prices" },
    googleMapsUrl: "https://maps.google.com/?q=Granada+Mall+Riyadh",
    reviews: [
      { username: "Amina H.", rating: 4, comment: { ar: "المول واسع ومحلات الإلكترونيات هنا متكاملة وممتدة ويسهل التسوق به.", en: "Spacious mall with comprehensive electronics stores. Very easy shopping experience." }, date: "2026-04-20" }
    ],
    nearbyIds: ["roshn_front", "nakheel_mall", "yalla_bowling"]
  },
  {
    id: "panorama_mall",
    cityId: "riyadh",
    name: { ar: "بانوراما مول", en: "Panorama Mall" },
    description: {
      ar: "يتميز بواجهته الزجاجية البانورامية الضخمة المطلة على تقاطع التخصصي والتحلية، ويضم هايبر ماركت ومنطقة ألعاب ومقاه مميزة.",
      en: "Famous for its massive glass facade overlooking major avenues, housing a huge family amusement park and selection of retail shops."
    },
    category: "shopping",
    image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    coordinates: { lat: 24.6982, lng: 46.6690 },
    address: { ar: "تقاطع شارع التخصصي مع شارع التحلية، الرياض", en: "Takhassusi St cross Tahlia St, Riyadh" },
    openingHours: { ar: "9:00 ص - 11:30 م", en: "9:00 AM - 11:30 PM" },
    priceRange: 2,
    priceText: { ar: "أسعار تجارية متنوعة", en: "Various retail prices" },
    googleMapsUrl: "https://maps.google.com/?q=Panorama+Mall+Riyadh",
    reviews: [
      { username: "Wajdan S.", rating: 4, comment: { ar: "المطاعم ممتازة والمحلات متنوعة وموقعه في وسط الرياض يجعله سهلاً للزيارة.", en: "Excellent food court, diverse shops, and its central location makes it very accessible." }, date: "2026-06-18" }
    ],
    nearbyIds: ["half_million", "escape_room", "najd_village"]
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
