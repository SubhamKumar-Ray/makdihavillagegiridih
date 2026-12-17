// 1. Top Notice Ticker Announcements
const VILLAGE_NOTICES = [
  "Welcome to Makdiha Village (Gram Panchayat: Nekpura, Block: Deori, Giridih - 815314).",
  "Bank of India Makdiha Branch & Middle School Makdiha are located in the village.",
  "Visit Baba Jagnath Dham (Shiv Mandir), Deopahari — about 500 meters from Middle School Makdiha.",
  "We would love to hear from you! Share your suggestions in the Feedback section below."
];

// 2. Village Communities (Social Harmony)
const VILLAGE_COMMUNITIES = [
  "Bhumihar",
  "Yadav",
  "Saw",
  "Chandravanshi",
  "Ravidas"
];

// 3. Sacred Places & Temples (Mandir Section)
const VILLAGE_TEMPLES = [
  {
    name: "Baba Jagnath Dham (Shiv Mandir)",
    location: "Deopahari, ~500m from Middle School Makdiha",
    icon: "fa-om",
    description: "A revered Lord Shiva temple located peacefully near Deopahari, about 500 meters from Middle School Makdiha."
  },
  {
    name: "Niche Tola Shiv Mandir",
    location: "Niche Tola, Makdiha Village",
    icon: "fa-om",
    description: "A peaceful Lord Shiva temple in Niche Tola where local villagers gather for daily worship and Mahashivratri prayers."
  },
  {
    name: "BajrangBali Mandir",
    location: "Makdiha Village",
    icon: "fa-dharmachakra",
    description: "A sacred temple dedicated to Lord Hanuman where villagers gather for regular prayers and Hanuman Jayanti."
  },
  {
    name: "Maa Durga Mandir",
    location: "Makdiha Village",
    icon: "fa-hands-praying",
    description: "The spiritual heart of the village during Durga Puja and Navratri celebrations with grand community participation."
  }
];

// 4. Hamare Gaurav (Village Pride — Only Numbers, No Names)
// Future mein nayi naukri/category add karne ke liye bas ek naya block niche jod dein
const VILLAGE_PRIDE = [
  {
    count: "15–20",
    title: "Indian Army",
    category: "Defence",
    icon: "fa-shield-halved"
  },
  {
    count: "3–5",
    title: "CISF & BSF",
    category: "Paramilitary",
    icon: "fa-person-military-rifle"
  },
  {
    count: "1",
    title: "GST Inspector",
    category: "Central Govt.",
    icon: "fa-landmark"
  },
  {
    count: "1",
    title: "Bank PO",
    category: "Banking",
    icon: "fa-building-columns"
  },
  {
    count: "5–10",
    title: "Government Teachers",
    category: "Education",
    icon: "fa-chalkboard-user"
  },
  {
    count: "5–10",
    title: "Private Teachers",
    category: "Education",
    icon: "fa-book-open-reader"
  },
  {
    count: "5–10",
    title: "Retired Govt. Teachers",
    category: "Senior Educators",
    icon: "fa-user-tie"
  },
  {
    count: "1",
    title: "Doctor",
    category: "Healthcare",
    icon: "fa-user-doctor"
  }
  // Nayi category add karne ka example:
  // ,{
  //   count: "1",
  //   title: "Railway Officer",
  //   category: "Other Category",
  //   icon: "fa-train"
  // }
];

// 5. Education & Nearby Institutions
const EDUCATION_CENTRES = [
  {
    name: "Middle School Makdiha",
    level: "Primary & Middle",
    timing: "Available within village",
    location: "Makdiha (~500m from Baba Jagnath Dham)",
    icon: "fa-school"
  },
  {
    name: "Anganwadi Centre (ICDS)",
    level: "Early Childhood & Nutrition",
    timing: "Available within village (with ASHA worker)",
    location: "Makdiha Village",
    icon: "fa-child-reaching"
  },
  {
    name: "5–6 High Schools & 1 Model School",
    level: "Secondary Education",
    timing: "Nearby government & model schools",
    location: "Deori / Kharagdiha / Nearby Area",
    icon: "fa-book-open-reader"
  },
  {
    name: "10–20 Private Schools",
    level: "Private Education",
    timing: "Various local & nearby private schools",
    location: "Makdiha & Nearby Area",
    icon: "fa-chalkboard"
  },
  {
    name: "L.B College Mirjaganj",
    level: "Higher Education (Degree College)",
    timing: "Vinoba Bhave University, Hazaribagh, Jharkhand",
    location: "Mirjaganj, Giridih",
    icon: "fa-building-columns"
  }
];

// 6. Nearby Villages (With Approximate Straight-Line Distance)
const NEARBY_VILLAGES = [
  { name: "Kulmandih", distance: "1.40 km", direction: "South-East" },
  { name: "Deopahari", distance: "1.81 km", direction: "North" },
  { name: "Nekpura", distance: "1.83 km", direction: "West" },
  { name: "Raidih", distance: "1.93 km", direction: "North-East" },
  { name: "Dhanukdih", distance: "1.98 km", direction: "East" },
  { name: "Nawabandh", distance: "2.24 km", direction: "South" },
  { name: "Belkundi", distance: "2.24 km", direction: "South-West" },
  { name: "Khojatol", distance: "2.57 km", direction: "North-West" },
  { name: "Jalkhariodih", distance: "2.74 km", direction: "North-East" },
  { name: "Bajludih", distance: "2.86 km", direction: "North-East" }
];

// 7. Photo Gallery Albums (Group-wise — Festivals, Temples, Nature, Sports)
// When photos are ready, change comingSoon: false and add paths inside photos: []
const GALLERY_ALBUMS = [
  {
    id: "maa-durga",
    name: "Maa Durga Mandir",
    coverImage: "Gallary/maa-durga-1.jpeg",
    photos: [
      { image: "Gallary/maa-durga-1.jpeg", date: "04 Apr 2023" },
      { image: "Gallary/maa-durga-2.jpeg", date: "04 Apr 2023" }
    ]
  },
  {
    id: "baba-jagnath",
    name: "Baba Jagnath Dham",
    coverImage: "Gallary/baba-jagnath-1.jpeg",
    photos: [
      { image: "Gallary/baba-jagnath-1.jpeg", date: "12 Feb 2026" },
      { image: "Gallary/baba-jagnath-2.jpeg", date: "12 Feb 2026" },
      { image: "Gallary/baba-jagnath-3.jpeg", date: "12 Feb 2026" },
      { image: "Gallary/baba-jagnath-4.jpeg", date: "12 Feb 2026" },
      { image: "Gallary/baba-jagnath-5.jpeg", date: "12 Feb 2026" },
      { image: "Gallary/baba-jagnath-6.jpeg", date: "12 Feb 2026" },
      { image: "Gallary/baba-jagnath-7.jpeg", date: "12 Feb 2026" },
      { image: "Gallary/baba-jagnath-8.jpeg", date: "12 Feb 2026" },
      { image: "Gallary/baba-jagnath-9.jpeg", date: "12 Feb 2026" },
      { image: "Gallary/baba-jagnath-10.jpeg", date: "12 Feb 2026" }
    ]
  },
  { id: "saraswati-puja", name: "Saraswati Puja 2027", comingSoon: true, coverImage: "", photos: [] },
  { id: "niche-tola-shiv", name: "Niche Tola Shiv Mandir", comingSoon: true, coverImage: "", photos: [] },
  { id: "bajrangbali-mandir", name: "BajrangBali Mandir", comingSoon: true, coverImage: "", photos: [] },
  { id: "chhath-puja", name: "Chhath Puja & Ghat", comingSoon: true, coverImage: "", photos: [] },
  { id: "holi-diwali", name: "Holi & Diwali Celebrations", comingSoon: true, coverImage: "", photos: [] },
  { id: "village-nature", name: "Development & Nature Views", comingSoon: true, coverImage: "", photos: [] },
  { id: "sports-youth", name: "Cricket & School Programs", comingSoon: true, coverImage: "", photos: [] }
];

// 8. Essential Local Services & Shops Directory (No Personal Mobile Numbers)
const LOCAL_SERVICES = [
  { name: "Bank of India (Makdiha Branch)", type: "Banking", detail: "Local banking branch in Makdiha" },
  { name: "Middle School Makdiha", type: "Education", detail: "500m from Baba Jagnath Dham, Deopahari" },
  { name: "Anganwadi Centre (ICDS)", type: "Health", detail: "Available within village (with ASHA worker)" },
  { name: "Primary Health Centre (PHC)", type: "Medical", detail: "Nearest PHC/CHC within 5–10 km (Deori)", helpline: "108" },
  { name: "General & Kirana Stores", type: "Grocery", detail: "Multiple shops available within Makdiha for daily essentials" },
  { name: "Medical Stores", type: "Pharmacy", detail: "Local & nearby shops for medicines and health supplies" },
  { name: "CSC / Cyber Cafe", type: "Digital", detail: "Online forms, banking & print services in the area" },
  { name: "Hardware & Beej-Khad Shops", type: "Agriculture", detail: "Seeds, fertilizers & farming tools available nearby" }
];