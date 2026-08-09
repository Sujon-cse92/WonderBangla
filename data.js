// =====================================================
// WanderBangla v2 — Realistic & Useful Travel Data
// Practical info so real people can actually use it
// =====================================================

const destinations = [
  {
    id: "coxsbazar",
    name: "Cox's Bazar",
    nameBn: "কক্সবাজার",
    category: ["beach", "nature"],
    region: "Chattogram",
    shortDesc: "বিশ্বের দীর্ঘতম প্রাকৃতিক সমুদ্র সৈকত (১২০ কিমি)",
    description: "কক্সবাজার বাংলাদেশের সবচেয়ে জনপ্রিয় পর্যটন কেন্দ্র। ১২০ কিলোমিটার দীর্ঘ অবিচ্ছিন্ন সৈকত, সূর্যাস্তের অপূর্ব দৃশ্য, সামুদ্রিক খাবার এবং ব্যস্ত বাজার এটিকে অনন্য করে তুলেছে। পরিবার, বন্ধু এবং দম্পতিদের জন্য আদর্শ।",
    highlights: ["লাবণী বিচ", "হিমছড়ি", "ইনানী বিচ", "মেরিন ড্রাইভ", "বার্মিজ মার্কেট", "রামু বৌদ্ধ মন্দির"],
    bestTime: "নভেম্বর – মার্চ",
    duration: "২–৪ দিন",
    budget: "৳৮,০০০ – ১৮,০০০",
    budgetBreakdown: {
      transport: "৳২,৫০০–৪,৫০০ (ঢাকা থেকে)",
      stay: "৳১,৫০০–৫,০০০/রাত",
      food: "৳৮০০–১,৫০০/দিন",
      local: "৳৫০০–১,২০০"
    },
    howToGo: [
      "বাস: ঢাকা থেকে সরাসরি এসি/নন-এসি বাস (৯–১১ ঘণ্টা) — হানিফ, সোহাগ, সানি ইত্যাদি",
      "ট্রেন: ঢাকা থেকে চট্টগ্রাম, তারপর বাস/সিএনজি",
      "বিমান: ঢাকা–কক্সবাজার সরাসরি ফ্লাইট (১ ঘণ্টা)"
    ],
    tips: [
      "সকালে বা সূর্যাস্তের সময় বিচে যান — কম ভিড় ও সুন্দর আলো",
      "মেরিন ড্রাইভে বাইক/সিএনজি ভাড়া করুন",
      "বার্মিজ মার্কেটে দরদাম করুন",
      "ইনানী বিচ তুলনামূলক শান্ত"
    ],
    safety: ["রাত ১০টার পর একা বিচে হাঁটবেন না", "সাগরে সাঁতার কাটার সময় সাবধান", "মূল্যবান জিনিস হোটেলে রাখুন"],
    packing: ["সানস্ক্রিন", "টুপি/সানগ্লাস", "হালকা কাপড়", "পানির বোতল", "পাওয়ার ব্যাংক"],
    nearbyStay: ["Sea Pearl Beach Resort", "Sayeman Beach Resort", "Local hotels near Laboni (budget)"],
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=900&q=80",
    lat: 21.4272,
    lng: 92.0058,
    rating: 4.7,
    reviewsCount: 2840
  },
  {
    id: "sajek",
    name: "Sajek Valley",
    nameBn: "সাজেক ভ্যালি",
    category: ["nature", "adventure", "hills"],
    region: "রাঙ্গামাটি",
    shortDesc: "মেঘের রাজ্য — পাহাড়ের উপর ভাসমান অনুভূতি",
    description: "সাজেককে বলা হয় ‘রাঙ্গামাটির ছাদ’। সকালে মেঘের সমুদ্রের মধ্যে দিয়ে সূর্যোদয় দেখা, উপজাতীয় সংস্কৃতি এবং প্রশান্তি এখানকার প্রধান আকর্ষণ। প্রকৃতিপ্রেমীদের জন্য স্বর্গ।",
    highlights: ["কংলাক পাহাড়", "রুইলুই পাড়া", "হেলিপ্যাড", "সূর্যোদয় পয়েন্ট", "উপজাতীয় গ্রাম"],
    bestTime: "অক্টোবর – মার্চ",
    duration: "২–৩ দিন",
    budget: "৳৭,০০০ – ১৪,০০০",
    budgetBreakdown: {
      transport: "৳৩,৫০০–৫,৫০০ (ঢাকা থেকে)",
      stay: "৳১,২০০–৩,৫০০/রাত (রিসোর্ট)",
      food: "৳৬০০–১,২০০/দিন",
      local: "৳৮০০–১,৫০০ (জীপ)"
    },
    howToGo: [
      "ঢাকা → খাগড়াছড়ি (বাস) → সাজেক (চান্দের গাড়ি/জীপ)",
      "সরাসরি ট্যুর প্যাকেজ নেওয়া সবচেয়ে সুবিধাজনক",
      "নিজে গেলে আগে থেকে জীপ বুকিং করুন"
    ],
    tips: [
      "সকালে সূর্যোদয় দেখতে অবশ্যই উঠুন",
      "মেঘের মধ্যে হাঁটার অভিজ্ঞতা অসাধারণ",
      "উপজাতীয়দের সাথে সম্মানজনক আচরণ করুন",
      "শীতকালে ভারী গরম কাপড় নিন"
    ],
    safety: ["পাহাড়ি রাস্তায় সাবধানে চলাচল", "রাতে একা বের হবেন না", "মোবাইল নেটওয়ার্ক দুর্বল হতে পারে"],
    packing: ["গরম কাপড় (জ্যাকেট)", "হাইকিং জুতা", "টর্চ", "পাওয়ার ব্যাংক", "ঔষধ"],
    nearbyStay: ["Sajek Resort", "Rung Rang Resort", "Local cottages"],
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=80",
    lat: 23.3814,
    lng: 92.2936,
    rating: 4.9,
    reviewsCount: 1920
  },
  {
    id: "sundarbans",
    name: "Sundarbans",
    nameBn: "সুন্দরবন",
    category: ["nature", "wildlife", "adventure"],
    region: "খুলনা",
    shortDesc: "বিশ্বের বৃহত্তম ম্যানগ্রোভ বন ও রয়েল বেঙ্গল টাইগারের আবাস",
    description: "UNESCO ওয়ার্ল্ড হেরিটেজ সাইট সুন্দরবন। নৌকায় করে খালের ভিতর দিয়ে ভ্রমণ, হরিণ, কুমির এবং ভাগ্য ভালো হলে বাঘ দেখার সুযোগ। একদম ভিন্ন অভিজ্ঞতা।",
    highlights: ["করামজাল", "হিরণ পয়েন্ট", "কটকা", "দুবলার চর", "ম্যানগ্রোভ ওয়াক"],
    bestTime: "নভেম্বর – ফেব্রুয়ারি",
    duration: "২–৩ দিন",
    budget: "৳১০,০০০ – ২২,০০০",
    budgetBreakdown: {
      transport: "৳২,০০০–৩,৫০০ (ঢাকা–মংলা/খুলনা)",
      stay: "নৌকায় রাত্রি যাপন (প্যাকেজে অন্তর্ভুক্ত)",
      food: "প্যাকেজে অন্তর্ভুক্ত",
      local: "৳৮,০০০–১৮,০০০ (ট্যুর প্যাকেজ)"
    },
    howToGo: [
      "বিশ্বস্ত ট্যুর অপারেটরের মাধ্যমে প্যাকেজ নেওয়া সবচেয়ে নিরাপদ ও সুবিধাজনক",
      "ঢাকা → খুলনা/মংলা → নৌকা",
      "নিজে গেলে অনুমতি ও গাইড লাগবে"
    ],
    tips: [
      "শীতকালে যান — আরামদায়ক ও বন্যপ্রাণী দেখার সম্ভাবনা বেশি",
      "ভালো ক্যামেরা ও বাইনোকুলার নিন",
      "প্লাস্টিক এড়িয়ে চলুন — পরিবেশ রক্ষা করুন",
      "গাইডের কথা শুনুন"
    ],
    safety: ["নৌকা থেকে নেমে একা ঘোরাঘুরি করবেন না", "জীবজন্তুর কাছে না যাওয়া", "লাইফ জ্যাকেট পরুন"],
    packing: ["হালকা গরম কাপড়", "মশা নিরোধক", "ঔষধ", "পাওয়ার ব্যাংক", "দূরবীন"],
    nearbyStay: ["Boat stay (most common)", "Hotels in Mongla/Khulna"],
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=80",
    lat: 22.0,
    lng: 89.5,
    rating: 4.8,
    reviewsCount: 1560
  },
  {
    id: "sylhet",
    name: "Sylhet & Srimangal",
    nameBn: "সিলেট ও শ্রীমঙ্গল",
    category: ["nature", "tea", "spiritual"],
    region: "সিলেট",
    shortDesc: "চা বাগান, জলপ্রপাত ও আধ্যাত্মিকতার দেশ",
    description: "সবুজ চা বাগানের সমারোহ, রাতারগুলের সোয়াম্প ফরেস্ট, জাফলংয়ের স্বচ্ছ পানি এবং হজরত শাহজালাল (রহ.) এর মাজার — সিলেট এক অন্যরকম অনুভূতি দেয়।",
    highlights: ["শ্রীমঙ্গল চা বাগান", "রাতারগুল", "জাফলং", "বিছানাকান্দি", "হজরত শাহজালাল মাজার", "লাউয়াছড়া"],
    bestTime: "সেপ্টেম্বর – মার্চ",
    duration: "৩–৫ দিন",
    budget: "৳৮,০০০ – ১৬,০০০",
    budgetBreakdown: {
      transport: "৳১,৮০০–৩,৫০০",
      stay: "৳১,২০০–৪,০০০/রাত",
      food: "৳৭০০–১,৪০০/দিন",
      local: "৳১,০০০–২,০০০"
    },
    howToGo: [
      "ট্রেন: উপবন/জয়ন্তিকা এক্সপ্রেস (সবচেয়ে আরামদায়ক)",
      "বাস: গ্রীনলাইন, শ্যামলী, হানিফ",
      "বিমান: ঢাকা–সিলেট"
    ],
    tips: [
      "৭ লেয়ার চা অবশ্যই ট্রাই করুন",
      "রাতারগুলে নৌকা ভ্রমণ করুন",
      "চা বাগানে সকালবেলা যান",
      "বর্ষাকালে জাফলং ও বিছানাকান্দি অসাধারণ"
    ],
    safety: ["নদীতে সাঁতার কাটার সময় সাবধান", "চা বাগানে নিয়ম মানুন"],
    packing: ["বৃষ্টির ছাতা/রெইনকোট", "আরামদায়ক জুতা", "ক্যামেরা"],
    nearbyStay: ["Tea resort in Srimangal", "Hotels in Sylhet city"],
    image: "https://images.unsplash.com/photo-1564890367538-4652c0a5e0b5?w=900&q=80",
    lat: 24.8949,
    lng: 91.8687,
    rating: 4.6,
    reviewsCount: 2100
  },
  {
    id: "bandarban",
    name: "Bandarban",
    nameBn: "বান্দরবান",
    category: ["hills", "adventure", "nature"],
    region: "চট্টগ্রাম পাবর্ত্য",
    shortDesc: "বাংলাদেশের উচ্চতম পর্বত ও অ্যাডভেঞ্চারের স্বর্গ",
    description: "নীলগিরি, নীলাচল, বুদ্ধ ধাতু জাদি, সাঙ্গু নদী — বান্দরবান অ্যাডভেঞ্চার ও প্রকৃতি প্রেমীদের জন্য। এখানকার উপজাতীয় সংস্কৃতি অত্যন্ত সমৃদ্ধ।",
    highlights: ["নীলগিরি", "নীলাচল", "বুদ্ধ ধাতু জাদি", "চিম্বুক", "সাঙ্গু নদী", "কেওক্রাডং"],
    bestTime: "অক্টোবর – মার্চ",
    duration: "৩–৪ দিন",
    budget: "৳৯,০০০ – ১৮,০০০",
    budgetBreakdown: {
      transport: "৳৩,০০০–৫,০০০",
      stay: "৳১,৫০০–৪,০০০/রাত",
      food: "৳৭০০–১,৩০০/দিন",
      local: "৳১,৫০০–৩,০০০"
    },
    howToGo: [
      "ঢাকা → বান্দরবান সরাসরি বাস",
      "চট্টগ্রাম হয়েও যাওয়া যায়",
      "স্থানীয় জীপ/সিএনজি ভাড়া করুন"
    ],
    tips: [
      "নীলগিরিতে সূর্যাস্ত অবশ্যই দেখুন",
      "উপজাতীয়দের ছবি তোলার আগে অনুমতি নিন",
      "ট্রেকিং করতে চাইলে গাইড নিন"
    ],
    safety: ["পাহাড়ি রাস্তায় সাবধান", "অনুমতি ছাড়া সংরক্ষিত এলাকায় প্রবেশ করবেন না"],
    packing: ["হাইকিং জুতা", "গরম কাপড়", "টর্চ", "পানির বোতল"],
    nearbyStay: ["Nilgiri Resort", "Local hotels in Bandarban town"],
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80",
    lat: 22.1953,
    lng: 92.2184,
    rating: 4.8,
    reviewsCount: 1340
  },
  {
    id: "kuakata",
    name: "Kuakata",
    nameBn: "কুয়াকাটা",
    category: ["beach", "nature"],
    region: "বরিশাল",
    shortDesc: "সমুদ্রকন্যা — একই সৈকত থেকে সূর্যোদয় ও সূর্যাস্ত",
    description: "কুয়াকাটা একমাত্র জায়গা যেখানে একই সৈকত থেকে সূর্যোদয় এবং সূর্যাস্ত দুটোই দেখা যায়। কক্সবাজারের তুলনায় শান্ত ও কম ভিড়।",
    highlights: ["সূর্যোদয় পয়েন্ট", "সূর্যাস্ত পয়েন্ট", "গঙ্গামতির বন", "রাখাইন মার্কেট", "লেবুর চর"],
    bestTime: "নভেম্বর – ফেব্রুয়ারি",
    duration: "২–৩ দিন",
    budget: "৳৬,০০০ – ১২,০০০",
    budgetBreakdown: {
      transport: "৳২,০০০–৩,৫০০",
      stay: "৳১,০০০–৩,০০০/রাত",
      food: "৳৬০০–১,২০০/দিন",
      local: "৳৫০০–১,০০০"
    },
    howToGo: [
      "ঢাকা → বরিশাল (লঞ্চ/বাস) → কুয়াকাটা",
      "সরাসরি বাসও আছে",
      "লঞ্চ যাত্রা উপভোগ্য"
    ],
    tips: [
      "সূর্যোদয় দেখতে খুব সকালে উঠুন",
      "রাখাইন মার্কেট থেকে শুঁটকি ও হস্তশিল্প কিনুন",
      "কম ভিড়ের জন্য উইকডে যান"
    ],
    safety: ["সাগরে সাবধান", "রাতে একা সৈকতে হাঁটবেন না"],
    packing: ["সানস্ক্রিন", "হালকা কাপড়", "ক্যামেরা"],
    nearbyStay: ["Local hotels near beach", "Rakhine style cottages"],
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80",
    lat: 21.8167,
    lng: 90.1167,
    rating: 4.4,
    reviewsCount: 980
  },
  {
    id: "saintmartin",
    name: "Saint Martin's Island",
    nameBn: "সেন্ট মার্টিন দ্বীপ",
    category: ["beach", "island", "nature"],
    region: "চট্টগ্রাম",
    shortDesc: "বাংলাদেশের একমাত্র প্রবাল দ্বীপ",
    description: "স্বচ্ছ পানি, প্রবাল, নারকেল গাছ এবং প্রশান্ত পরিবেশ। নৌকায় করে যাওয়ার অভিজ্ঞতাটাই আলাদা।",
    highlights: ["প্রবাল বিচ", "চেয়ার দ্বীপ", "স্নর্কেলিং", "সূর্যাস্ত", "লোকাল সীফুড"],
    bestTime: "নভেম্বর – মার্চ",
    duration: "২–৩ দিন",
    budget: "৳৮,০০০ – ১৬,০০০",
    budgetBreakdown: {
      transport: "৳৪,০০০–৭,০০০ (কক্সবাজার হয়ে)",
      stay: "৳১,৫০০–৪,০০০/রাত",
      food: "৳৮০০–১,৫০০/দিন",
      local: "৳৫০০–১,০০০"
    },
    howToGo: [
      "কক্সবাজার → সেন্ট মার্টিন (শিপ/ক্যাটাম্যারান)",
      "শুধু শীতকালে নিয়মিত জাহাজ চলে",
      "আগে থেকে টিকেট বুকিং করুন"
    ],
    tips: [
      "প্লাস্টিক ফেলবেন না — দ্বীপ রক্ষা করুন",
      "চেয়ার দ্বীপে হেঁটে যান (ভাটার সময়)",
      "তাজা সীফুড খান"
    ],
    safety: ["আবহাওয়া খারাপ হলে জাহাজ বাতিল হতে পারে", "সাঁতার কাটার সময় সাবধান"],
    packing: ["সানস্ক্রিন", "সাঁতারের পোশাক", "হালকা কাপড়", "নগদ টাকা"],
    nearbyStay: ["Beach cottages", "Local hotels"],
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=900&q=80",
    lat: 20.6070,
    lng: 92.3222,
    rating: 4.5,
    reviewsCount: 1450
  },
  {
    id: "rangamati",
    name: "Rangamati",
    nameBn: "রাঙ্গামাটি",
    category: ["lake", "nature", "hills"],
    region: "রাঙ্গামাটি",
    shortDesc: "কাপ্তাই হ্রদের নৈসর্গিক সৌন্দর্য",
    description: "বাংলাদেশের বৃহত্তম কৃত্রিম হ্রদ কাপ্তাই। নৌকায় ভ্রমণ, ঝুলন্ত সেতু এবং উপজাতীয় সংস্কৃতি রাঙ্গামাটিকে বিশেষ করে তুলেছে।",
    highlights: ["কাপ্তাই লেক", "ঝুলন্ত সেতু", "শুভলং জলপ্রপাত", "উপজাতীয় জাদুঘর", "রাজবন বিহার"],
    bestTime: "অক্টোবর – মার্চ",
    duration: "২–৩ দিন",
    budget: "৳৬,৫০০ – ১৩,০০০",
    budgetBreakdown: {
      transport: "৳২,৫০০–৪,০০০",
      stay: "৳১,২০০–৩,৫০০/রাত",
      food: "৳৬০০–১,২০০/দিন",
      local: "৳৮০০–১,৮০০"
    },
    howToGo: [
      "ঢাকা → রাঙ্গামাটি সরাসরি বাস",
      "চট্টগ্রাম হয়েও যাওয়া যায়"
    ],
    tips: [
      "কাপ্তাই লেকে নৌকা ভ্রমণ করুন",
      "শুভলং জলপ্রপাত বর্ষাকালে সুন্দর"
    ],
    safety: ["নৌকায় লাইফ জ্যাকেট পরুন"],
    packing: ["হালকা কাপড়", "ক্যামেরা", "সানস্ক্রিন"],
    nearbyStay: ["Lake-side resorts", "Hotels in town"],
    image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=900&q=80",
    lat: 22.7324,
    lng: 92.2988,
    rating: 4.5,
    reviewsCount: 870
  },
  {
    id: "jaflong",
    name: "Jaflong",
    nameBn: "জাফলং",
    category: ["nature", "river"],
    region: "সিলেট",
    shortDesc: "স্বচ্ছ পানির নদী ও পাথর সংগ্রহের অভিজ্ঞতা",
    description: "ভারতের মেঘালয় পাহাড়ের পাদদেশে অবস্থিত জাফলং। দাউকি নদীর স্বচ্ছ পানি এবং পাথর তোলার দৃশ্য পর্যটকদের আকর্ষণ করে।",
    highlights: ["দাউকি নদী", "পাথর সংগ্রহ", "পিয়াইন নদী", "জিরো পয়েন্ট"],
    bestTime: "অক্টোবর – মার্চ",
    duration: "১–২ দিন",
    budget: "৳৪,০০০ – ৮,০০০",
    budgetBreakdown: {
      transport: "৳২,০০০–৩,৫০০",
      stay: "৳১,০০০–২,৫০০/রাত",
      food: "৳৫০০–১,০০০/দিন",
      local: "৳৪০০–৮০০"
    },
    howToGo: [
      "সিলেট থেকে বাস/সিএনজি করে জাফলং",
      "সরাসরি ট্যুরও পাওয়া যায়"
    ],
    tips: [
      "বর্ষাকালে পানি বেশি স্বচ্ছ ও সুন্দর",
      "পাথর তোলার সময় স্থানীয়দের সাথে কথা বলুন"
    ],
    safety: ["নদীতে সাবধান", "সীমান্ত এলাকায় নিয়ম মানুন"],
    packing: ["বৃষ্টির ছাতা", "আরামদায়ক জুতা"],
    nearbyStay: ["Hotels in Sylhet or local rest houses"],
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80",
    lat: 25.1750,
    lng: 92.0170,
    rating: 4.3,
    reviewsCount: 720
  },
  {
    id: "sonargaon",
    name: "Sonargaon",
    nameBn: "সোনারগাঁও",
    category: ["historical", "cultural"],
    region: "নারায়ণগঞ্জ (ঢাকার কাছে)",
    shortDesc: "প্রাচীন রাজধানী ও লোকশিল্পের ধারক",
    description: "সোনারগাঁও একসময় বাংলার রাজধানী ছিল। পানাম নগর, লোকশিল্প জাদুঘর এবং গোয়ালদি মসজিদ ইতিহাস প্রেমীদের জন্য আদর্শ। ঢাকা থেকে সহজেই যাওয়া যায়।",
    highlights: ["পানাম নগর", "লোকশিল্প জাদুঘর", "গোয়ালদি মসজিদ", "বড় সর্দার বাড়ি"],
    bestTime: "অক্টোবর – মার্চ",
    duration: "১ দিন",
    budget: "৳১,৫০০ – ৩,৫০০",
    budgetBreakdown: {
      transport: "৳২০০–৬০০ (ঢাকা থেকে)",
      stay: "দরকার নেই (ডে ট্রিপ)",
      food: "৳৪০০–৮০০",
      local: "৳২০০–৫০০"
    },
    howToGo: [
      "ঢাকা থেকে বাস/উবার/প্রাইভেট কার",
      "১.৫–২ ঘণ্টার পথ"
    ],
    tips: [
      "সকালবেলা যান — কম গরম ও ভালো আলো",
      "পানাম নগরের ভাঙা বাড়িগুলো ফটোগ্রাফির জন্য দারুণ"
    ],
    safety: ["পুরনো ভবনে সাবধানে চলাচল"],
    packing: ["ক্যামেরা", "পানির বোতল", "টুপি"],
    nearbyStay: ["Day trip from Dhaka recommended"],
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=900&q=80",
    lat: 23.6500,
    lng: 90.6000,
    rating: 4.3,
    reviewsCount: 640
  }
];

const foods = [
  {
    id: "kacchi",
    name: "Kacchi Biryani",
    nameBn: "কাচ্চি বিরিয়ানি",
    category: "main",
    region: "পুরান ঢাকা",
    description: "বাংলাদেশের রাজা। মসলা ও দুধে মাখানো কাঁচা মাংস আর সুগন্ধি চাল একসাথে দমে রান্না হয়। হোসেনী দালান, হaji's বা স্টার হোটেলে সেরা পাবেন।",
    mustTry: "পুরান ঢাকার হোসেনী দালান বা স্টার হোটেল",
    priceRange: "৳২৫০ – ৪৫০",
    image: "https://images.unsplash.com/photo-1563379091339-03b21bcd41b5?w=700&q=80",
    rating: 4.9
  },
  {
    id: "hilsha",
    name: "Ilish (Hilsa)",
    nameBn: "ইলিশ",
    category: "main",
    region: "পদ্মা/মেঘনা",
    description: "বাংলাদেশের জাতীয় মাছ। সরিষা ইলিশ, ভাপা ইলিশ বা ভুনা — যেভাবেই খান না কেন অতুলনীয়। বর্ষাকালে সেরা।",
    mustTry: "সরিষা ইলিশ বা ইলিশ ভাপা",
    priceRange: "৳৮০০ – ২,৫০০ (সাইজ অনুযায়ী)",
    image: "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=700&q=80",
    rating: 4.8
  },
  {
    id: "fuchka",
    name: "Fuchka",
    nameBn: "ফুচকা",
    category: "street",
    region: "সারা দেশ",
    description: "বাংলাদেশের সবচেয়ে জনপ্রিয় স্ট্রিট ফুড। ঝাল, টক, মিষ্টির অপূর্ব মিশ্রণ। ঢাকার বিভিন্ন স্ট্রিট ফুড জোনে সেরা।",
    mustTry: "ঝাল ফুচকা + চটপটি",
    priceRange: "৳৩০ – ৮০",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&q=80",
    rating: 4.7
  },
  {
    id: "bhapa-pitha",
    name: "Bhapa Pitha",
    nameBn: "ভাপা পিঠা",
    category: "dessert",
    region: "শীতকালীন বিশেষ",
    description: "নারকেল ও খেজুরের গুড় দিয়ে ভরা ভাপা পিঠা শীতের সকালকে বিশেষ করে তোলে। পৌষ পার্বণে ঘরে ঘরে হয়।",
    mustTry: "গরম গরম ভাপা পিঠা + দুধ",
    priceRange: "৳২০ – ৫০",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700&q=80",
    rating: 4.6
  },
  {
    id: "chingri-malai",
    name: "Chingri Malai Curry",
    nameBn: "চিংড়ি মালাই কারি",
    category: "main",
    region: "উপকূলীয় অঞ্চল",
    description: "নারকেল দুধে রান্না করা চিংড়ি। ক্রিমি, হালকা মিষ্টি এবং অত্যন্ত সুস্বাদু। খুলনা-বরিশাল অঞ্চলের বিশেষত্ব।",
    mustTry: "বড় চিংড়ির মালাই কারি",
    priceRange: "৳৪০০ – ৯০০",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f3?w=700&q=80",
    rating: 4.7
  },
  {
    id: "mezban",
    name: "Mezban",
    nameBn: "মেজবানি গরু",
    category: "main",
    region: "চট্টগ্রাম",
    description: "চট্টগ্রামের বিখ্যাত কমিউনিটি ভোজ। বিশেষ মসলায় রান্না করা গরুর মাংস। অতিথি আপ্যায়নের প্রতীক।",
    mustTry: "মেজবানি গরু + সাদা ভাত",
    priceRange: "৳৩০০ – ৬০০",
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=700&q=80",
    rating: 4.8
  },
  {
    id: "tehari",
    name: "Beef Tehari",
    nameBn: "বিফ তেহারি",
    category: "main",
    region: "ঢাকা",
    description: "বিরিয়ানির চেয়ে একটু আলাদা। রসালো এবং মসলাদার। হaji's বা পুরান ঢাকার দোকানে সেরা।",
    mustTry: "হাজির বিরিয়ানি / তেহারি",
    priceRange: "৳২২০ – ৩৮০",
    image: "https://images.unsplash.com/photo-1563379091339-03b21bcd41b5?w=700&q=80",
    rating: 4.7
  },
  {
    id: "mishti-doi",
    name: "Mishti Doi",
    nameBn: "মিষ্টি দই",
    category: "dessert",
    region: "সারা দেশ",
    description: "মাটির হাঁড়িতে সেট করা মিষ্টি দই। বাংলাদেশের গর্ব। বগুড়া বা ঢাকার নামকরা দোকানের দই সেরা।",
    mustTry: "মাটির হাঁড়ির মিষ্টি দই",
    priceRange: "৳৫০ – ১৫০",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700&q=80",
    rating: 4.6
  }
];

const cultures = [
  {
    id: "pohela-boishakh",
    name: "Pohela Boishakh",
    nameBn: "পহেলা বৈশাখ",
    type: "উৎসব",
    description: "বাংলা নববর্ষ (১৪ এপ্রিল)। লাল-সাদা পোশাক, মঙ্গল শোভাযাত্রা, পান্তা-ইলিশ এবং সাংস্কৃতিক অনুষ্ঠান। বাংলাদেশের সবচেয়ে বড় সাংস্কৃতিক উৎসব।",
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=700&q=80"
  },
  {
    id: "nakshi-kantha",
    name: "Nakshi Kantha",
    nameBn: "নকশি কাঁথা",
    type: "হস্তশিল্প",
    description: "পুরনো শাড়ি দিয়ে তৈরি সূক্ষ্ম কারুকাজের কাঁথা। প্রতিটি নকশা এক একটি গল্প বলে। ইউনেস্কো স্বীকৃত ঐতিহ্য।",
    image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=700&q=80"
  },
  {
    id: "baul",
    name: "Baul Philosophy & Music",
    nameBn: "বাউল দর্শন ও সংগীত",
    type: "সংগীত",
    description: "লালন শাহের বাউল দর্শন বিশ্বজুড়ে পরিচিত। আত্মার সন্ধান এবং মানবতাবাদের বাণী নিয়ে বাউল গান।",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=700&q=80"
  },
  {
    id: "jamdani",
    name: "Jamdani Saree",
    nameBn: "জামদানি শাড়ি",
    type: "বস্ত্র",
    description: "ইউনেস্কো স্বীকৃত অমূর্ত সাংস্কৃতিক ঐতিহ্য। মিহি সুতার উপর জটিল নকশা। বাংলাদেশের গর্ব।",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=700&q=80"
  },
  {
    id: "rickshaw-art",
    name: "Rickshaw Art",
    nameBn: "রিকশা আর্ট",
    type: "শিল্প",
    description: "রঙিন হাতে আঁকা রিকশা বাংলাদেশের মোবাইল আর্ট গ্যালারি। সিনেমার দৃশ্য, প্রকৃতি এবং রাজনৈতিক বার্তা।",
    image: "https://images.unsplash.com/photo-1544620341-1adc1d493a1d?w=700&q=80"
  },
  {
    id: "boat-race",
    name: "Nouka Baich",
    nameBn: "নৌকা বাইচ",
    type: "খেলা / উৎসব",
    description: "বর্ষাকালে নদীতে দীর্ঘ নৌকার প্রতিযোগিতা। দলগত কাজ এবং শক্তির প্রতীক।",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=700&q=80"
  }
];

const travelTips = [
  {
    icon: "🚌",
    title: "পরিবহন",
    points: [
      "দূরের রুটে এসি বাস বা ট্রেন বেছে নিন",
      "পাহাড়ি এলাকায় জীপ/চান্দের গাড়ি ব্যবহার করুন",
      "অ্যাপ বেসড রাইড (Uber/Pathao) শহরে সুবিধাজনক"
    ]
  },
  {
    icon: "💰",
    title: "বাজেট টিপস",
    points: [
      "উইকডে ভ্রমণ করলে খরচ কম হয়",
      "লোকাল খাবার খান — সস্তা ও সুস্বাদু",
      "আগে থেকে হোটেল বুকিং করুন (বিশেষ করে সিজনকালে)"
    ]
  },
  {
    icon: "🛡️",
    title: "নিরাপত্তা",
    points: [
      "মূল্যবান জিনিস হোটেলে রাখুন",
      "রাতে একা নির্জন জায়গায় ঘোরাঘুরি করবেন না",
      "স্থানীয় আইন ও সংস্কৃতির প্রতি সম্মান দেখান"
    ]
  },
  {
    icon: "📱",
    title: "যোগাযোগ",
    points: [
      "গ্রামীণ/পাহাড়ি এলাকায় নেটওয়ার্ক দুর্বল হতে পারে",
      "অফলাইন ম্যাপ ডাউনলোড করে রাখুন",
      "জরুরি নম্বর সেভ করে রাখুন: ৯৯৯"
    ]
  },
  {
    icon: "🌧️",
    title: "আবহাওয়া",
    points: [
      "নভেম্বর–ফেব্রুয়ারি সবচেয়ে ভালো সময়",
      "বর্ষাকালে পাহাড় ও জলপ্রপাত সুন্দর কিন্তু রাস্তা কঠিন",
      "গ্রীষ্মে উপকূলে গরম বেশি থাকে"
    ]
  },
  {
    icon: "🤝",
    title: "স্থানীয় সংস্কৃতি",
    points: [
      "উপজাতীয় এলাকায় ছবি তোলার আগে অনুমতি নিন",
      "মসজিদ/মন্দিরে ঢোকার সময় সঠিক পোশাক পরুন",
      "হাসি মুখে কথা বলুন — বাংলাদেশিরা অতিথিপরায়ণ"
    ]
  }
];

// Smarter trip templates with more practical details
const tripTemplates = {
  coxsbazar: {
    2: [
      { day: 1, title: "সৈকত ও স্থানীয় অভিজ্ঞতা", items: [
        { time: "সকাল", activity: "লাবণী বিচে সূর্যোদয় ও হাঁটা", place: "Laboni Beach", note: "সকাল ৬টার মধ্যে যান" },
        { time: "দুপুর", activity: "স্থানীয় সীফুড লাঞ্চ", place: "Beach Road", note: "মাছ ভর্তা + ভাত ট্রাই করুন" },
        { time: "বিকাল", activity: "হিমছড়ি জাতীয় উদ্যান", place: "Himchari", note: "জলপ্রপাত ও ভিউ পয়েন্ট" },
        { time: "সন্ধ্যা", activity: "সূর্যাস্ত + বার্মিজ মার্কেট", place: "Burmese Market", note: "দরদাম করতে ভুলবেন না" }
      ]},
      { day: 2, title: "ইনানী ও মেরিন ড্রাইভ", items: [
        { time: "সকাল", activity: "ইনানী বিচ", place: "Inani Beach", note: "শান্ত ও পরিষ্কার" },
        { time: "দুপুর", activity: "মেরিন ড্রাইভ রাইড", place: "Marine Drive", note: "বাইক বা সিএনজি ভাড়া করুন" },
        { time: "বিকাল", activity: "কেনাকাটা ও ফিরতি যাত্রা", place: "Local markets", note: "সুভেনির কিনুন" }
      ]}
    ],
    3: [
      { day: 1, title: "আগমন ও মূল সৈকত", items: [
        { time: "সকাল", activity: "হোটেলে চেক-ইন", place: "Laboni area", note: "সৈকতের কাছের হোটেল বেছে নিন" },
        { time: "দুপুর", activity: "লাবণী বিচ এক্সপ্লোর", place: "Laboni", note: "হাঁটা + ছবি" },
        { time: "সন্ধ্যা", activity: "সূর্যাস্ত ও স্ট্রিট ফুড", place: "Beach Road", note: "ফুচকা/চটপটি" }
      ]},
      { day: 2, title: "প্রকৃতি ও অ্যাডভেঞ্চার", items: [
        { time: "সকাল", activity: "হিমছড়ি", place: "Himchari", note: "সকালবেলা কম ভিড়" },
        { time: "দুপুর", activity: "ইনানী বিচ", place: "Inani", note: "সাঁতার কাটতে পারেন" },
        { time: "সন্ধ্যা", activity: "বার্মিজ মার্কেট", place: "Market", note: "কেনাকাটা" }
      ]},
      { day: 3, title: "মেরিন ড্রাইভ ও প্রস্থান", items: [
        { time: "সকাল", activity: "মেরিন ড্রাইভ পুরো রাইড", place: "Marine Drive", note: "সবচেয়ে সুন্দর অংশ" },
        { time: "দুপুর", activity: "লাঞ্চ + প্যাকিং", place: "Hotel", note: "" },
        { time: "বিকাল", activity: "ফিরতি যাত্রা", place: "Bus/Flight", note: "আগে থেকে টিকেট নিশ্চিত করুন" }
      ]}
    ]
  },
  sajek: {
    2: [
      { day: 1, title: "যাত্রা ও মেঘের রাজ্য", items: [
        { time: "সকাল", activity: "খাগড়াছড়ি হয়ে সাজেক যাত্রা", place: "Road", note: "চান্দের গাড়ি/জীপ" },
        { time: "বিকাল", activity: "রুইলুই পাড়া ঘোরা", place: "Ruilui", note: "চেক-ইন করে আরাম করুন" },
        { time: "সন্ধ্যা", activity: "মেঘ + সূর্যাস্ত", place: "Helipad area", note: "ক্যামেরা রেডি রাখুন" }
      ]},
      { day: 2, title: "সূর্যোদয় ও প্রস্থান", items: [
        { time: "ভোর", activity: "কংলাকে সূর্যোদয়", place: "Konglak", note: "খুব সকালে উঠুন" },
        { time: "সকাল", activity: "উপজাতীয় গ্রাম পরিদর্শন", place: "Local para", note: "সম্মানজনক আচরণ করুন" },
        { time: "দুপুর", activity: "নামার পথে যাত্রা", place: "Downhill", note: "" }
      ]}
    ],
    3: [
      { day: 1, title: "আগমন", items: [
        { time: "সকাল–বিকাল", activity: "যাত্রা ও চেক-ইন", place: "Sajek", note: "রাস্তা লম্বা, ধৈর্য রাখুন" },
        { time: "সন্ধ্যা", activity: "মেঘ দেখা + বনফায়ার", place: "Resort", note: "গরম কাপড় পরুন" }
      ]},
      { day: 2, title: "পূর্ণ এক্সপ্লোর", items: [
        { time: "ভোর", activity: "সূর্যোদয়", place: "Konglak/Helipad", note: "" },
        { time: "সকাল–বিকাল", activity: "গ্রাম ও ভিউ পয়েন্ট", place: "Around Sajek", note: "হাইকিং করতে পারেন" },
        { time: "সন্ধ্যা", activity: "স্থানীয় খাবার ও আড্ডা", place: "Resort", note: "" }
      ]},
      { day: 3, title: "প্রস্থান", items: [
        { time: "সকাল", activity: "শেষ ভিউ + প্যাকিং", place: "Resort", note: "" },
        { time: "দুপুর", activity: "নামার পথে", place: "Road", note: "" }
      ]}
    ]
  },
  sundarbans: {
    2: [
      { day: 1, title: "নৌযাত্রা শুরু", items: [
        { time: "সকাল", activity: "মংলা/খুলনা থেকে নৌকায় ওঠা", place: "Jetty", note: "প্যাকেজ অনুযায়ী" },
        { time: "দুপুর", activity: "করামজাল ওয়াইল্ডলাইফ সেন্টার", place: "Karamjal", note: "হরিণ ও কুমির দেখবেন" },
        { time: "সন্ধ্যা", activity: "নৌকায় রাত্রি যাপন", place: "Creek", note: "প্রকৃতির মাঝে রাত" }
      ]},
      { day: 2, title: "গভীরে প্রবেশ ও ফেরা", items: [
        { time: "সকাল", activity: "হিরণ পয়েন্ট / কটকা", place: "Core area", note: "বাঘ দেখার সম্ভাবনা" },
        { time: "দুপুর", activity: "ফিরতি যাত্রা", place: "Canal", note: "ম্যানগ্রোভের সৌন্দর্য উপভোগ করুন" }
      ]}
    ],
    3: [
      { day: 1, title: "শুরু", items: [
        { time: "সকাল", activity: "নৌকায় যাত্রা শুরু", place: "Mongla", note: "" },
        { time: "বিকাল", activity: "করামজাল", place: "Karamjal", note: "" },
        { time: "রাত", activity: "নৌকায় রাত", place: "Boat", note: "" }
      ]},
      { day: 2, title: "গভীর বন", items: [
        { time: "সকাল–বিকাল", activity: "হিরণ/কটকা এক্সপ্লোর", place: "Deep forest", note: "গাইডের সাথে থাকুন" },
        { time: "রাত", activity: "নৌকায় রাত", place: "Boat", note: "" }
      ]},
      { day: 3, title: "ফেরা", items: [
        { time: "সকাল", activity: "দুবলার চর (সিজনাল)", place: "Dublar Char", note: "শীতকালে সম্ভব" },
        { time: "বিকাল", activity: "মংলায় ফেরা", place: "Jetty", note: "" }
      ]}
    ]
  },
  default: {
    2: [
      { day: 1, title: "আগমন ও মূল আকর্ষণ", items: [
        { time: "সকাল", activity: "পৌঁছে চেক-ইন", place: "Hotel", note: "" },
        { time: "দুপুর", activity: "প্রধান দর্শনীয় স্থান", place: "Main attractions", note: "" },
        { time: "সন্ধ্যা", activity: "স্থানীয় খাবার", place: "Local restaurant", note: "" }
      ]},
      { day: 2, title: "আরো এক্সপ্লোর ও প্রস্থান", items: [
        { time: "সকাল", activity: "বাকি আকর্ষণগুলো", place: "Secondary spots", note: "" },
        { time: "দুপুর", activity: "কেনাকাটা + ফেরা", place: "Market + Transport", note: "" }
      ]}
    ],
    3: [
      { day: 1, title: "আগমন", items: [
        { time: "সকাল", activity: "চেক-ইন ও বিশ্রাম", place: "Hotel", note: "" },
        { time: "বিকাল", activity: "কাছের আকর্ষণ", place: "Nearby", note: "" },
        { time: "সন্ধ্যা", activity: "স্থানীয় খাবার", place: "Local", note: "" }
      ]},
      { day: 2, title: "পূর্ণ দিবস", items: [
        { time: "সকাল–বিকাল", activity: "প্রধান সব আকর্ষণ", place: "Main spots", note: "ধীরে সুস্থে ঘুরুন" },
        { time: "সন্ধ্যা", activity: "সাংস্কৃতিক অভিজ্ঞতা", place: "Local", note: "" }
      ]},
      { day: 3, title: "প্রস্থান", items: [
        { time: "সকাল", activity: "শেষ ঘোরাঘুরি / কেনাকাটা", place: "Market", note: "" },
        { time: "দুপুর", activity: "ফিরতি যাত্রা", place: "Transport", note: "" }
      ]}
    ]
  }
};

const categories = [
  { id: "all", name: "সবগুলো", icon: "🌍" },
  { id: "beach", name: "সৈকত", icon: "🏖️" },
  { id: "nature", name: "প্রকৃতি", icon: "🌳" },
  { id: "hills", name: "পাহাড়", icon: "⛰️" },
  { id: "historical", name: "ঐতিহাসিক", icon: "🏛️" },
  { id: "adventure", name: "অ্যাডভেঞ্চার", icon: "🎒" },
  { id: "wildlife", name: "বন্যপ্রাণী", icon: "🐯" },
  { id: "tea", name: "চা বাগান", icon: "🍃" },
  { id: "island", name: "দ্বীপ", icon: "🏝️" },
  { id: "lake", name: "হ্রদ", icon: "💧" }
];

console.log("WanderBangla v2 data loaded ✓");
