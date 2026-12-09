import { useEffect, useMemo, useRef, useState } from "react";

const PUNE_AREAS = [
  { name: "Kothrud", lat: 18.5074, lng: 73.8077 },
  { name: "Hinjewadi", lat: 18.5913, lng: 73.7389 },
  { name: "Viman Nagar", lat: 18.5679, lng: 73.9143 },
  { name: "Hadapsar", lat: 18.5089, lng: 73.9259 },
  { name: "Shivajinagar", lat: 18.5308, lng: 73.8475 },
  { name: "Baner", lat: 18.559, lng: 73.7868 },
  { name: "Wakad", lat: 18.5987, lng: 73.7688 },
  { name: "Kharadi", lat: 18.5514, lng: 73.9417 },
  { name: "Aundh", lat: 18.558, lng: 73.8075 },
  { name: "Pimpri", lat: 18.6298, lng: 73.7997 },
  { name: "Katraj", lat: 18.4529, lng: 73.8652 },
  { name: "Swargate", lat: 18.5018, lng: 73.8636 },
  { name: "Camp", lat: 18.5196, lng: 73.878 },
  { name: "Koregaon Park", lat: 18.5362, lng: 73.894 },
  { name: "Deccan", lat: 18.5167, lng: 73.8409 },
  { name: "Kalyani Nagar", lat: 18.5463, lng: 73.9033 },
  { name: "Pashan", lat: 18.5397, lng: 73.7899 },
  { name: "Warje", lat: 18.4833, lng: 73.801 },
  { name: "Kondhwa", lat: 18.4636, lng: 73.8943 },
  { name: "Yerwada", lat: 18.5604, lng: 73.8845 },
  { name: "Wanowrie", lat: 18.4868, lng: 73.8979 },
  { name: "Pimple Saudagar", lat: 18.6076, lng: 73.7973 },
];

const AREA_COORDS = Object.fromEntries(
  PUNE_AREAS.map(({ name, lat, lng }) => [name, { lat, lng }])
);

const MAP_BOUNDS = {
  width: 600,
  height: 400,
  padX: 70,
  padY: 50,
  minLat: 18.4529,
  maxLat: 18.6298,
  minLng: 73.7389,
  maxLng: 73.9417,
};

function projectToMinimap(lat, lng) {
  const usableW = MAP_BOUNDS.width - MAP_BOUNDS.padX * 2;
  const usableH = MAP_BOUNDS.height - MAP_BOUNDS.padY * 2;
  const x =
    MAP_BOUNDS.padX +
    ((lng - MAP_BOUNDS.minLng) / (MAP_BOUNDS.maxLng - MAP_BOUNDS.minLng)) * usableW;
  const y =
    MAP_BOUNDS.padY +
    ((MAP_BOUNDS.maxLat - lat) / (MAP_BOUNDS.maxLat - MAP_BOUNDS.minLat)) * usableH;
  return { x: Math.round(x), y: Math.round(y) };
}

const MAP_AREA_POINTS = PUNE_AREAS.map((area) => ({
  ...area,
  ...projectToMinimap(area.lat, area.lng),
}));

const CORE_DOCTORS = [
  {
    id: 1,
    name: "Dr. Ananya Deshmukh",
    specialization: "Cardiologist",
    hospital: "Sahyadri Super Speciality Hospital",
    area: "Kothrud",
    city: "Pune",
    lat: 18.5074,
    lng: 73.8077,
  },
  {
    id: 2,
    name: "Dr. Rohan Kulkarni",
    specialization: "General Physician",
    hospital: "Ruby Hall Clinic, Hinjewadi",
    area: "Hinjewadi",
    city: "Pune",
    lat: 18.5913,
    lng: 73.7389,
  },
  {
    id: 3,
    name: "Dr. Meera Joshi",
    specialization: "Dermatologist",
    hospital: "Apollo Clinic, Viman Nagar",
    area: "Viman Nagar",
    city: "Pune",
    lat: 18.5679,
    lng: 73.9143,
  },
  {
    id: 4,
    name: "Dr. Vikramaditya Patil",
    specialization: "Orthopedic",
    hospital: "Noble Hospital & Research Centre",
    area: "Hadapsar",
    city: "Pune",
    lat: 18.5089,
    lng: 73.9259,
  },
  {
    id: 5,
    name: "Dr. Clara Fernandes",
    specialization: "Pediatrician",
    hospital: "Sancheti Hospital",
    area: "Shivajinagar",
    city: "Pune",
    lat: 18.5308,
    lng: 73.8475,
  },
  {
    id: 6,
    name: "Dr. Arjun Gokhale",
    specialization: "Dentist",
    hospital: "Jupiter Hospital, Baner",
    area: "Baner",
    city: "Pune",
    lat: 18.559,
    lng: 73.7868,
  },
  {
    id: 7,
    name: "Dr. Nadia Shaikh",
    specialization: "ENT",
    hospital: "Lifepoint Multispecialty Hospital",
    area: "Wakad",
    city: "Pune",
    lat: 18.5987,
    lng: 73.7688,
  },
  {
    id: 8,
    name: "Dr. Siddharth Nair",
    specialization: "General Physician",
    hospital: "Manipal Hospital, Kharadi",
    area: "Kharadi",
    city: "Pune",
    lat: 18.5514,
    lng: 73.9417,
  },
  {
    id: 9,
    name: "Dr. Priya Chitale",
    specialization: "Dermatologist",
    hospital: "Shashwat Hospital, Aundh",
    area: "Aundh",
    city: "Pune",
    lat: 18.558,
    lng: 73.8075,
  },
  {
    id: 10,
    name: "Dr. Devendra Sawant",
    specialization: "Orthopedic",
    hospital: "D.Y. Patil Hospital, Pimpri",
    area: "Pimpri",
    city: "Pune",
    lat: 18.6298,
    lng: 73.7997,
  },
  {
    id: 11,
    name: "Dr. Sneha Bapat",
    specialization: "Pediatrician",
    hospital: "Bharati Hospital, Katraj",
    area: "Katraj",
    city: "Pune",
    lat: 18.4529,
    lng: 73.8652,
  },
  {
    id: 12,
    name: "Dr. Kabir Patwardhan",
    specialization: "ENT",
    hospital: "KEM Hospital, Swargate",
    area: "Swargate",
    city: "Pune",
    lat: 18.5018,
    lng: 73.8636,
  },
  {
    id: 13,
    name: "Dr. Farah Merchant",
    specialization: "Dentist",
    hospital: "Jehangir Hospital, Camp",
    area: "Camp",
    city: "Pune",
    lat: 18.5196,
    lng: 73.878,
  },
  {
    id: 14,
    name: "Dr. Aditya Rao",
    specialization: "Cardiologist",
    hospital: "Inlaks & Budhrani Hospital, Koregaon Park",
    area: "Koregaon Park",
    city: "Pune",
    lat: 18.5362,
    lng: 73.894,
  },
];

const ADDITIONAL_DOCTORS = [
  [15, "Dr. Neha Kulkarni", "Neurologist", "Deenanath Mangeshkar Hospital", "Deccan"],
  [16, "Dr. Rajesh Bhosale", "Cardiologist", "Deenanath Mangeshkar Hospital", "Deccan"],
  [17, "Dr. Tanvi Apte", "Gynecologist", "Columbia Asia Hospital", "Kalyani Nagar"],
  [18, "Dr. Imran Pathan", "General Physician", "Columbia Asia Hospital", "Kalyani Nagar"],
  [19, "Dr. Smita Phadke", "Ophthalmologist", "Lotus Eye Care Centre", "Pashan"],
  [20, "Dr. Harshad Londhe", "Orthopedic", "Pashan Multispeciality Hospital", "Pashan"],
  [21, "Dr. Pooja Naik", "Pediatrician", "Sanjeevan Multispeciality Hospital", "Warje"],
  [22, "Dr. Amit Chavan", "Dentist", "Sanjeevan Multispeciality Hospital", "Warje"],
  [23, "Dr. Ritu Saxena", "Dermatologist", "Inamdar Multispeciality Hospital", "Kondhwa"],
  [24, "Dr. Yusuf Khan", "ENT", "Inamdar Multispeciality Hospital", "Kondhwa"],
  [25, "Dr. Madhavi Gadgil", "Gynecologist", "Prayag Hospital, Yerwada", "Yerwada"],
  [26, "Dr. Nikhil Jagtap", "Neurologist", "Prayag Hospital, Yerwada", "Yerwada"],
  [27, "Dr. Sunita Rane", "General Physician", "Ruby Hall Clinic, Wanowrie", "Wanowrie"],
  [28, "Dr. Karan Malhotra", "Cardiologist", "Ruby Hall Clinic, Wanowrie", "Wanowrie"],
  [29, "Dr. Aparna Shinde", "Pediatrician", "Surya Mother & Child Hospital", "Pimple Saudagar"],
  [30, "Dr. Omkar Dixit", "Orthopedic", "Surya Mother & Child Hospital", "Pimple Saudagar"],
  [31, "Dr. Leena D'Souza", "Dermatologist", "Jehangir Hospital, Camp", "Camp"],
  [32, "Dr. Vivek Ranade", "Ophthalmologist", "Sahyadri Super Speciality Hospital", "Kothrud"],
  [33, "Dr. Shruti Oak", "Gynecologist", "Sahyadri Super Speciality Hospital", "Kothrud"],
  [34, "Dr. Manish Tambe", "Neurologist", "Ruby Hall Clinic, Shivajinagar", "Shivajinagar"],
  [35, "Dr. Aisha Siddiqui", "Dentist", "Apollo Clinic, Viman Nagar", "Viman Nagar"],
  [36, "Dr. Prashant Kelkar", "General Physician", "Jupiter Hospital, Baner", "Baner"],
  [37, "Dr. Divya Menon", "ENT", "Jupiter Hospital, Baner", "Baner"],
  [38, "Dr. Sameer Joglekar", "Pediatrician", "Noble Hospital & Research Centre", "Hadapsar"],
  [39, "Dr. Rhea Banerjee", "Ophthalmologist", "KEM Hospital, Swargate", "Swargate"],
  [40, "Dr. Tushar Pawar", "Dentist", "Lifepoint Multispecialty Hospital", "Wakad"],
  [41, "Dr. Gauri Deshpande", "Cardiologist", "Manipal Hospital, Kharadi", "Kharadi"],
  [42, "Dr. Anil Wagh", "Orthopedic", "Sancheti Hospital", "Shivajinagar"],
  [43, "Dr. Rahul Bhide", "ER", "Deenanath Mangeshkar Hospital", "Deccan"],
  [44, "Dr. Anjali Kamat", "ER", "Ruby Hall Clinic, Shivajinagar", "Shivajinagar"],
  [45, "Dr. Sandeep Mohite", "ER", "Noble Hospital & Research Centre", "Hadapsar"],
  [46, "Dr. Farida Sheikh", "ER", "Jupiter Hospital, Baner", "Baner"],
  [47, "Dr. Vinod Lele", "ER", "Manipal Hospital, Kharadi", "Kharadi"],
  [48, "Dr. Pallavi Sathe", "ER", "Sahyadri Super Speciality Hospital", "Kothrud"],
  [49, "Dr. Nitin Gaikwad", "ER", "D.Y. Patil Hospital, Pimpri", "Pimpri"],
  [50, "Dr. Radhika Iyer", "ER", "Bharati Hospital, Katraj", "Katraj"],
  [51, "Dr. Suresh Thorat", "ER", "KEM Hospital, Swargate", "Swargate"],
  [52, "Dr. Zoya Ansari", "ER", "Jehangir Hospital, Camp", "Camp"],
  [53, "Dr. Kunal Dalvi", "ER", "Columbia Asia Hospital", "Kalyani Nagar"],
  [54, "Dr. Meghna Kale", "ER", "Inamdar Multispeciality Hospital", "Kondhwa"],
].map(([id, name, specialization, hospital, area]) => ({
  id,
  name,
  specialization,
  hospital,
  area,
  city: "Pune",
  lat: AREA_COORDS[area].lat,
  lng: AREA_COORDS[area].lng,
}));

const DOCTORS = [...CORE_DOCTORS, ...ADDITIONAL_DOCTORS];

const PROVIDER_PIN = "1234";

const VOLUNTEERS = [
  { id: 1, name: "Aditi Sharma", area: "Kothrud", available: true },
  { id: 2, name: "Rohit Jadhav", area: "Hadapsar", available: true },
  { id: 3, name: "Neelam Pawar", area: "Baner", available: true },
  { id: 4, name: "Sahil Ansari", area: "Camp", available: false },
  { id: 5, name: "Kavita Desai", area: "Wakad", available: true },
  { id: 6, name: "Vinay Thakur", area: "Shivajinagar", available: true },
  { id: 7, name: "Mrunal Gore", area: "Kharadi", available: false },
  { id: 8, name: "Farhan Sayyed", area: "Swargate", available: true },
];

const TIME_SLOTS = ["09:30 AM", "11:00 AM", "02:30 PM", "04:45 PM"];

const INITIAL_DOCTORS = DOCTORS.map((doctor) => ({ ...doctor, status: "Available" }));

const INITIAL_BOOKINGS = [
  { id: 1, doctor: DOCTORS[0], patientName: "Aarav Mehta", timeSlot: "09:30 AM", status: "Confirmed" },
  { id: 2, doctor: DOCTORS[2], patientName: "Isha Kapoor", timeSlot: "11:00 AM", status: "Confirmed" },
  { id: 3, doctor: DOCTORS[3], patientName: "Rahul Verma", timeSlot: "02:30 PM", status: "Confirmed" },
  { id: 4, doctor: DOCTORS[4], patientName: "Sana Qureshi", timeSlot: "04:45 PM", status: "Confirmed" },
];

const EMERGENCY_KEYWORDS = [
  "chest pain",
  "heart attack",
  "can't breathe",
  "cannot breathe",
  "difficulty breathing",
  "shortness of breath",
  "choking",
  "heavy bleeding",
  "bleeding a lot",
  "unconscious",
  "fainted",
  "not responding",
  "stroke",
  "face drooping",
  "slurred speech",
  "seizure",
  "fits",
  "convulsion",
  "severe burn",
  "poison",
  "overdose",
  "snake bite",
  "drowning",
  "electric shock",
  "accident",
  "head injury",
  "suicidal",
  "severe allergic",
  "swelling throat",
  "vomiting blood",
  "coughing blood",
];

// Phrases like "my arm is not there" or "I lost my leg" (body part + loss).
const BODY_PARTS =
  "arm|arms|leg|legs|hand|hands|foot|feet|finger|fingers|limb|toe|toes";
const LIMB_LOSS_PATTERNS = [
  new RegExp(
    `\\b(${BODY_PARTS})\\b.{0,25}\\b(not there|missing|gone|cut off|torn off|came off)\\b`
  ),
  new RegExp(
    `\\b(lost|cut off|torn off)\\b.{0,20}\\b(my|his|her|their|a|an)\\b.{0,10}\\b(${BODY_PARTS})\\b`
  ),
];

// Order matters only for ties: the first specialization listed wins.
const SPECIALIZATION_RULES = [
  {
    specialization: "Cardiologist",
    keywords: [
      "heart",
      "palpitation",
      "heart racing",
      "irregular heartbeat",
      "high blood pressure",
      "bp",
      "hypertension",
      "chest tightness",
      "dizzy",
      "dizziness",
      "lightheaded",
      "swollen feet",
      "cholesterol",
    ],
  },
  {
    specialization: "Dermatologist",
    keywords: [
      "skin",
      "rash",
      "itch",
      "itchy",
      "acne",
      "pimple",
      "eczema",
      "allergy",
      "hives",
      "fungal",
      "ringworm",
      "dandruff",
      "hair fall",
      "hair loss",
      "mole",
      "wart",
      "boil",
      "blister",
      "dry skin",
      "sunburn",
      "pigmentation",
      "scalp",
    ],
  },
  {
    specialization: "Pediatrician",
    keywords: [
      "child",
      "kid",
      "baby",
      "infant",
      "toddler",
      "newborn",
      "my son",
      "my daughter",
      "teething",
      "baby crying",
      "child fever",
      "vaccination",
      "vaccine",
      "growth",
      "not eating",
      "diaper",
    ],
  },
  {
    specialization: "Dentist",
    keywords: [
      "tooth",
      "teeth",
      "toothache",
      "gum",
      "gums",
      "cavity",
      "jaw",
      "wisdom tooth",
      "braces",
      "bad breath",
      "mouth ulcer",
      "bleeding gums",
      "root canal",
      "dental",
    ],
  },
  {
    specialization: "Orthopedic",
    keywords: [
      "bone",
      "fracture",
      "broken",
      "joint",
      "knee",
      "back pain",
      "neck pain",
      "shoulder",
      "hip",
      "ankle",
      "wrist",
      "sprain",
      "muscle pain",
      "arthritis",
      "spine",
      "slipped disc",
      "cramp",
      "stiff",
      "swollen joint",
      "sports injury",
    ],
  },
  {
    specialization: "ENT",
    keywords: [
      "ear",
      "ear pain",
      "hearing",
      "ringing",
      "throat",
      "sore throat",
      "tonsil",
      "nose",
      "sinus",
      "blocked nose",
      "runny nose",
      "nosebleed",
      "sneezing",
      "voice",
      "hoarse",
      "snoring",
      "swallowing",
    ],
  },
  {
    specialization: "General Physician",
    keywords: [
      "fever",
      "cold",
      "cough",
      "flu",
      "headache",
      "body ache",
      "weakness",
      "tired",
      "fatigue",
      "stomach",
      "stomach pain",
      "vomiting",
      "nausea",
      "diarrhea",
      "constipation",
      "acidity",
      "gas",
      "loss of appetite",
      "weight loss",
      "infection",
      "sleep",
      "can't sleep",
      "insomnia",
      "diabetes",
      "sugar",
      "thyroid",
      "anxiety",
      "stress",
    ],
  },
];

const LEARNED_STORAGE_KEY = "caresync-learned-keywords";

// Words never worth learning: filler, pronouns, and generic pain words.
const STOPWORDS = new Set(
  (
    "the and but for with from that this have has had was were are been being not " +
    "there their they them then than also about after before again always very much " +
    "too can cant cannot since when how what why who which would could should will " +
    "just really some any all out off over under into onto upon only own its our " +
    "you your his her she him mine myself i im ive me my is am it in on of to at as " +
    "by or if so up do does did get got getting feel feeling felt bad sick ill help " +
    "need needs doctor pain hurt hurts hurting ache problem problems issue issues " +
    "since lot little bit like want going gone come came keep keeps feels seems seem " +
    "looks look having cannot unable trouble"
  ).split(" ")
);

/** Loads taught keywords ({ Specialization: [words] }); safe when storage is blocked. */
function loadLearnedKeywords() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(LEARNED_STORAGE_KEY) || "{}");
    const clean = {};
    for (const rule of SPECIALIZATION_RULES) {
      const words = parsed?.[rule.specialization];
      if (Array.isArray(words)) {
        const strings = words.filter((w) => typeof w === "string" && w.length > 0);
        if (strings.length) clean[rule.specialization] = strings;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

/** Lowercases, drops apostrophes, turns all other punctuation into spaces, returns words. */
function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);
}

/** Partial-word match: "vomit" matches "vomiting" (either direction, up to 3 extra letters). */
function wordMatches(textWord, keywordWord) {
  if (keywordWord.length <= 3) {
    return textWord === keywordWord || textWord === `${keywordWord}s`;
  }
  if (textWord.startsWith(keywordWord)) {
    return textWord.length - keywordWord.length <= 3;
  }
  if (textWord.length >= 5 && keywordWord.startsWith(textWord)) {
    return keywordWord.length - textWord.length <= 3;
  }
  return false;
}

/** True when every word of the keyword (phrase) appears consecutively in the text. */
function keywordInText(tokens, keyword) {
  const keywordWords = tokenize(keyword);
  if (keywordWords.length === 0) return false;
  for (let i = 0; i <= tokens.length - keywordWords.length; i += 1) {
    if (keywordWords.every((word, j) => wordMatches(tokens[i + j], word))) {
      return true;
    }
  }
  return false;
}

/**
 * Evaluates symptom text with local keyword rules (no external API).
 * Emergency keywords win; otherwise the specialization with the most keyword
 * matches is chosen, falling back to General Physician with noMatch = true.
 */
function evaluateSymptomText(rawText, learned = {}) {
  const tokens = tokenize(rawText);
  const normalized = tokens.join(" ");

  const isEmergency =
    EMERGENCY_KEYWORDS.some((keyword) => keywordInText(tokens, keyword)) ||
    LIMB_LOSS_PATTERNS.some((pattern) => pattern.test(normalized));
  if (isEmergency) {
    return { isEmergency: true, specialization: null, noMatch: false };
  }

  let bestSpecialization = null;
  let bestCount = 0;
  for (const rule of SPECIALIZATION_RULES) {
    const allKeywords = [...rule.keywords, ...(learned[rule.specialization] || [])];
    const count = allKeywords.filter((keyword) =>
      keywordInText(tokens, keyword)
    ).length;
    if (count > bestCount) {
      bestSpecialization = rule.specialization;
      bestCount = count;
    }
  }

  if (!bestSpecialization) {
    return { isEmergency: false, specialization: "General Physician", noMatch: true };
  }
  return { isEmergency: false, specialization: bestSpecialization, noMatch: false };
}

/** Calculates great-circle distance in kilometers between two coordinates. */
function calculateDistanceKm(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * earthRadiusKm * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/** Stylized dark SVG minimap of Pune with interactive area pins synced to the dropdown. */
function PuneMinimap({ selectedArea, onSelectArea }) {
  const [hoveredArea, setHoveredArea] = useState(null);
  const activePoint =
    MAP_AREA_POINTS.find((point) => point.name === selectedArea) ||
    MAP_AREA_POINTS[0];

  const pillWidth = Math.max(82, activePoint.name.length * 7.6 + 24);
  const pillHeight = 24;
  const rawPillX = activePoint.x - pillWidth / 2;
  const pillX = Math.max(12, Math.min(MAP_BOUNDS.width - pillWidth - 12, rawPillX));
  const showBelow = activePoint.y < 68;
  const pillY = showBelow ? activePoint.y + 18 : activePoint.y - 38;
  const labelY = pillY + 16;

  return (
    <section
      aria-label="Pune Area Minimap"
      className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 shadow-lg shadow-black/30"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Pune Sector Minimap
          </p>
          <p className="text-xs text-zinc-400">
            Click any area dot on the map or pick from the area dropdown to focus nearby doctors.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-zinc-950 px-3 py-1 text-xs">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-zinc-400">Active:</span>
          <span className="font-semibold text-emerald-300">{selectedArea}</span>
          {hoveredArea && hoveredArea !== selectedArea && (
            <span className="text-zinc-500">· Hover: {hoveredArea}</span>
          )}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-800/90 bg-zinc-950">
        <svg
          viewBox="0 0 600 400"
          className="block h-auto w-full max-h-[340px]"
          role="img"
          aria-label={`Stylized map of Pune highlighting ${selectedArea}`}
        >
          <defs>
            <pattern
              id="minimap-grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#10b981"
                strokeOpacity="0.09"
                strokeWidth="1"
              />
            </pattern>
            <radialGradient id="active-pin-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.55" />
              <stop offset="65%" stopColor="#10b981" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </radialGradient>
            <filter id="emerald-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect width="600" height="400" fill="#09090b" />
          <rect width="600" height="400" fill="url(#minimap-grid)" />

          {/* Stylized Pune city boundary outline */}
          <path
            d="M 52 82 L 125 60 L 194 22 L 260 28 L 355 72 L 490 116 L 572 172 L 562 232 L 528 286 L 442 320 L 392 378 L 318 378 L 266 322 L 190 290 L 128 242 L 44 166 L 34 118 Z"
            fill="#10b981"
            fillOpacity="0.05"
            stroke="#10b981"
            strokeOpacity="0.32"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />

          {/* Subtle river & arterial lines for minimap depth */}
          <path
            d="M 110 155 Q 245 190 320 205 T 552 195"
            fill="none"
            stroke="#34d399"
            strokeOpacity="0.14"
            strokeWidth="2"
            strokeDasharray="6 5"
          />
          <path
            d="M 215 48 Q 275 180 356 352"
            fill="none"
            stroke="#52525b"
            strokeOpacity="0.35"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />

          {/* Minimap compass badge */}
          <g transform="translate(556, 34)" opacity="0.65">
            <circle
              cx="0"
              cy="0"
              r="14"
              fill="#09090b"
              stroke="#10b981"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fill="#6ee7b7"
              fontSize="11"
              fontWeight="700"
            >
              N
            </text>
          </g>

          {/* Inactive area dots */}
          {MAP_AREA_POINTS.map((point) => {
            const isSelected = point.name === selectedArea;
            const isHovered = point.name === hoveredArea;
            if (isSelected) return null;

            return (
              <g
                key={point.name}
                role="button"
                tabIndex={0}
                aria-label={`Select ${point.name}`}
                className="cursor-pointer focus:outline-none"
                onClick={() => onSelectArea(point.name)}
                onMouseEnter={() => setHoveredArea(point.name)}
                onMouseLeave={() => setHoveredArea(null)}
                onFocus={() => setHoveredArea(point.name)}
                onBlur={() => setHoveredArea(null)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectArea(point.name);
                  }
                }}
              >
                <title>{point.name}</title>
                <circle cx={point.x} cy={point.y} r="15" fill="transparent" />
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={isHovered ? 6 : 4.5}
                  fill={isHovered ? "#34d399" : "#27272a"}
                  stroke={isHovered ? "#a7f3d0" : "#10b981"}
                  strokeOpacity={isHovered ? 1 : 0.6}
                  strokeWidth="1.75"
                />
                {isHovered && (
                  <g pointerEvents="none">
                    <rect
                      x={Math.max(
                        10,
                        Math.min(
                          MAP_BOUNDS.width - Math.max(70, point.name.length * 7 + 18) - 10,
                          point.x - Math.max(70, point.name.length * 7 + 18) / 2
                        )
                      )}
                      y={point.y < 52 ? point.y + 12 : point.y - 30}
                      width={Math.max(70, point.name.length * 7 + 18)}
                      height="20"
                      rx="6"
                      fill="#18181b"
                      stroke="#34d399"
                      strokeOpacity="0.55"
                      strokeWidth="1"
                    />
                    <text
                      x={Math.max(
                        10 + Math.max(70, point.name.length * 7 + 18) / 2,
                        Math.min(
                          MAP_BOUNDS.width - 10 - Math.max(70, point.name.length * 7 + 18) / 2,
                          point.x
                        )
                      )}
                      y={(point.y < 52 ? point.y + 12 : point.y - 30) + 14}
                      textAnchor="middle"
                      fill="#e4e4e7"
                      fontSize="11"
                      fontWeight="500"
                    >
                      {point.name}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Glowing pulsing emerald pin for active area */}
          <g
            role="button"
            tabIndex={0}
            aria-label={`Selected area: ${activePoint.name}`}
            className="cursor-pointer focus:outline-none"
            onClick={() => onSelectArea(activePoint.name)}
          >
            <circle
              cx={activePoint.x}
              cy={activePoint.y}
              r="24"
              fill="url(#active-pin-aura)"
            />
            <circle
              cx={activePoint.x}
              cy={activePoint.y}
              r="10"
              fill="none"
              stroke="#34d399"
              strokeWidth="2"
            >
              <animate
                attributeName="r"
                values="7;24;7"
                dur="1.8s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.9;0;0.9"
                dur="1.8s"
                repeatCount="indefinite"
              />
            </circle>
            <circle
              cx={activePoint.x}
              cy={activePoint.y}
              r="7.5"
              fill="#10b981"
              stroke="#ecfdf5"
              strokeWidth="2"
              filter="url(#emerald-glow)"
            />

            {/* Active area label */}
            <rect
              x={pillX}
              y={pillY}
              width={pillWidth}
              height={pillHeight}
              rx="8"
              fill="#064e3b"
              fillOpacity="0.95"
              stroke="#34d399"
              strokeWidth="1.25"
            />
            <text
              x={pillX + pillWidth / 2}
              y={labelY}
              textAnchor="middle"
              fill="#ecfdf5"
              fontSize="11.5"
              fontWeight="700"
            >
              {activePoint.name}
            </text>
          </g>
        </svg>
      </div>
    </section>
  );
}

/** Renders an individual doctor summary card with distance and booking action. */
function DoctorCard({ doctor, isSelectedArea, onBook }) {
  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl border p-5 shadow-lg shadow-black/30 transition ${
        isSelectedArea
          ? "border-emerald-500/60 bg-emerald-950/20 hover:border-emerald-400"
          : "border-zinc-800 bg-zinc-900/80 hover:border-emerald-500/50 hover:bg-zinc-900"
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
            {doctor.specialization}
          </span>
          <span className="inline-flex items-center rounded-full border border-zinc-700 bg-zinc-950 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
            {isSelectedArea ? "In area" : `${doctor.distanceKm.toFixed(1)} km away`}
          </span>
        </div>

        <h2 className="mt-3 text-lg font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-emerald-300">
          {doctor.name}
        </h2>

        <dl className="mt-3 space-y-1.5 text-sm text-zinc-400">
          <div className="flex items-start justify-between gap-2">
            <dt className="text-zinc-500">Hospital</dt>
            <dd className="text-right font-medium text-zinc-200">{doctor.hospital}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-zinc-500">Area</dt>
            <dd className="text-right text-zinc-300">
              {doctor.area}, {doctor.city}
            </dd>
          </div>
        </dl>
      </div>

      <button
        type="button"
        onClick={() => onBook(doctor)}
        className="mt-5 w-full cursor-pointer rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-zinc-900"
      >
        Book
      </button>
    </article>
  );
}

/** Modal dialog for entering patient details and choosing one of 4 time slots. */
function AppointmentModal({ doctor, takenSlots = [], onClose, onConfirm }) {
  const [patientName, setPatientName] = useState("");
  const [selectedSlot, setSelectedSlot] = useState(
    TIME_SLOTS.find((slot) => !takenSlots.includes(slot)) ?? null
  );
  const [error, setError] = useState("");

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedName = patientName.trim();
    if (!trimmedName) {
      setError("Please enter the patient's name.");
      return;
    }

    if (!selectedSlot) {
      setError("No time slots are available for this doctor.");
      return;
    }

    onConfirm({
      doctor,
      patientName: trimmedName,
      timeSlot: selectedSlot,
      status: "Confirmed",
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-emerald-500/35 bg-zinc-900 p-6 shadow-2xl shadow-black/70"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Book Appointment
            </p>
            <h2
              id="appointment-modal-title"
              className="mt-1 text-xl font-semibold text-zinc-100"
            >
              {doctor.name}
            </h2>
            <p className="mt-0.5 text-sm text-zinc-400">
              {doctor.specialization} · {doctor.hospital}, {doctor.area}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-lg border border-zinc-800 bg-zinc-950/60 px-2.5 py-1 text-sm text-zinc-400 transition hover:border-zinc-700 hover:text-zinc-100"
          >
            ✕
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <div>
            <label
              htmlFor="patient-name"
              className="mb-1.5 block text-sm font-medium text-zinc-200"
            >
              Patient Name
            </label>
            <input
              id="patient-name"
              type="text"
              autoFocus
              value={patientName}
              onChange={(e) => {
                setPatientName(e.target.value);
                if (error) setError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSubmit(e);
              }}
              placeholder="Enter full name"
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
            />
            {error && (
              <p role="alert" className="mt-1.5 text-xs text-red-400">
                {error}
              </p>
            )}
          </div>

          <div>
            <span className="mb-2 block text-sm font-medium text-zinc-200">
              Select a Time Slot
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              {TIME_SLOTS.map((slot) => {
                const isSelected = selectedSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    disabled={takenSlots.includes(slot)}
                    aria-pressed={isSelected}
                    className={`cursor-pointer rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                      isSelected
                        ? "border-emerald-400 bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/50"
                        : takenSlots.includes(slot)
                        ? "cursor-not-allowed border-zinc-800 bg-zinc-950 text-zinc-600 line-through"
                        : "border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-emerald-500/40 hover:text-zinc-100"
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800 hover:text-zinc-100"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="cursor-pointer rounded-xl bg-emerald-500 px-5 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-zinc-900"
            >
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Displays a confirmation summary card for a newly booked appointment. */
function ConfirmationCard({ booking, onDismiss }) {
  return (
    <section
      aria-label="Appointment Confirmation"
      className="rounded-2xl border border-emerald-500/45 bg-emerald-950/25 p-5 shadow-lg shadow-emerald-950/20"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-0.5 text-xs font-semibold text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {booking.status}
            </span>
            <span className="text-xs font-medium text-zinc-400">
              Appointment Booked
            </span>
          </div>

          <h2 className="mt-2.5 text-lg font-semibold text-zinc-100">
            {booking.doctor.name}
          </h2>
          <p className="text-sm text-zinc-300">
            {booking.doctor.specialization} · {booking.doctor.hospital},{" "}
            {booking.doctor.area}, {booking.doctor.city}
          </p>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          className="cursor-pointer rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-zinc-100"
        >
          Dismiss
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 border-t border-emerald-500/20 pt-4 text-sm sm:grid-cols-3">
        <div>
          <p className="text-xs text-zinc-400">Patient</p>
          <p className="mt-0.5 font-medium text-zinc-100">{booking.patientName}</p>
        </div>
        <div>
          <p className="text-xs text-zinc-400">Time Slot</p>
          <p className="mt-0.5 font-medium text-emerald-300">{booking.timeSlot}</p>
        </div>
        <div>
          <p className="text-xs text-zinc-400">Status</p>
          <p className="mt-0.5 font-semibold text-emerald-400">{booking.status}</p>
        </div>
      </div>
    </section>
  );
}

const STATUS_BADGE_STYLES = {
  Confirmed: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
  Rescheduled: "border-green-400/40 bg-green-500/15 text-green-300",
  "Needs Rescheduling": "border-orange-400/50 bg-orange-500/15 text-orange-300",
};

/** Small colored pill for a booking status. */
function StatusBadge({ status }) {
  const style =
    STATUS_BADGE_STYLES[status] || "border-zinc-700 bg-zinc-900 text-zinc-300";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

/** Red banner with a live count of bookings that need rescheduling. */
function AffectedBanner({ count }) {
  if (count === 0) return null;
  return (
    <section
      role="status"
      aria-live="polite"
      aria-label="Affected appointments"
      className="flex items-center gap-3 rounded-2xl border border-red-500/60 bg-red-950/70 px-5 py-3 shadow-lg shadow-red-950/30"
    >
      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-red-400" />
      <p className="text-sm font-semibold text-red-100">
        {count} {count === 1 ? "appointment" : "appointments"} affected
      </p>
    </section>
  );
}

/** Notification bell with unread badge and a dropdown list of all notifications. */
function NotificationBell({ notifications, open, onToggle, onClose }) {
  const unread = notifications.filter((n) => !n.read).length;
  const typeStyles = {
    success: "border-green-500/40 bg-green-500/10 text-green-100",
    warning: "border-orange-500/40 bg-orange-500/10 text-orange-100",
    info: "border-zinc-700 bg-zinc-950 text-zinc-200",
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
        aria-expanded={open}
        className="relative cursor-pointer rounded-xl border border-zinc-800 bg-zinc-900/80 p-2.5 text-zinc-300 transition hover:border-emerald-500/50 hover:text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {unread > 0 && (
          <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1 text-[11px] font-bold text-zinc-950">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={onClose} aria-hidden="true" />
          <div
            role="region"
            aria-label="Notifications"
            className="absolute right-0 z-40 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-zinc-800 bg-zinc-900 p-3 shadow-2xl shadow-black/70"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Notifications
            </p>
            {notifications.length === 0 ? (
              <p className="mt-3 text-sm text-zinc-400">No notifications yet.</p>
            ) : (
              <ul className="mt-2 max-h-80 space-y-2 overflow-y-auto">
                {notifications.map((n) => (
                  <li
                    key={n.id}
                    className={`rounded-lg border px-3 py-2 text-sm ${
                      typeStyles[n.type] || typeStyles.info
                    }`}
                  >
                    <p>{n.message}</p>
                    <p className="mt-1 text-xs opacity-60">{n.time}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}

/** Patient-facing list of all bookings, with a Reschedule action for affected ones. */
function MyAppointments({ bookings, onReschedule, onCancel }) {
  const [confirmingId, setConfirmingId] = useState(null);

  return (
    <section
      aria-label="My Appointments"
      className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-zinc-100">My Appointments</h2>
        <span className="text-xs text-zinc-400">{bookings.length} total</span>
      </div>

      {bookings.length === 0 ? (
        <p className="mt-3 text-sm text-zinc-400">
          No appointments yet. Book a doctor below.
        </p>
      ) : (
        <ul className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
          {bookings.map((booking) => {
            const needsResched = booking.status === "Needs Rescheduling";
            return (
              <li
                key={booking.id}
                className={`flex flex-col gap-3 rounded-xl border p-4 ${
                  needsResched
                    ? "border-orange-500/50 bg-orange-950/20"
                    : "border-zinc-800 bg-zinc-950/60"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-zinc-100">{booking.doctor.name}</p>
                    <p className="text-xs text-zinc-400">
                      {booking.doctor.specialization} · {booking.doctor.hospital}
                    </p>
                  </div>
                  <StatusBadge status={booking.status} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm text-zinc-300">
                    {booking.patientName} ·{" "}
                    <span className="font-medium text-emerald-300">{booking.timeSlot}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {confirmingId === booking.id ? (
                      <>
                        <span className="text-xs text-zinc-300">Cancel this appointment?</span>
                        <button
                          type="button"
                          onClick={() => {
                            onCancel(booking);
                            setConfirmingId(null);
                          }}
                          className="cursor-pointer rounded-lg bg-red-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-red-400 focus:outline-none focus:ring-2 focus:ring-red-400"
                        >
                          Yes, cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmingId(null)}
                          className="cursor-pointer rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-zinc-800 hover:text-zinc-100"
                        >
                          Keep
                        </button>
                      </>
                    ) : (
                      <>
                        {needsResched && (
                          <button
                            type="button"
                            onClick={() => onReschedule(booking)}
                            className="cursor-pointer rounded-lg bg-orange-500 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-zinc-900"
                          >
                            Reschedule
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setConfirmingId(booking.id)}
                          className="cursor-pointer rounded-lg border border-red-500/50 bg-red-500/10 px-3.5 py-1.5 text-xs font-semibold text-red-300 transition hover:bg-red-500/20 focus:outline-none focus:ring-2 focus:ring-red-400"
                        >
                          Cancel
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

/** Modal listing other available doctors (same specialization first) with pickable time slots. */
function RescheduleModal({ booking, candidates, bookings, onPick, onClose }) {
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const sorted = [...candidates].sort((a, b) => {
    const aSame = a.specialization === booking.doctor.specialization ? 0 : 1;
    const bSame = b.specialization === booking.doctor.specialization ? 0 : 1;
    return aSame - bSame;
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reschedule-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-2xl border border-orange-500/40 bg-zinc-900 p-6 shadow-2xl shadow-black/70"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-400">
              Reschedule Appointment
            </p>
            <h2
              id="reschedule-modal-title"
              className="mt-1 text-xl font-semibold text-zinc-100"
            >
              Choose a new doctor and time
            </h2>
            <p className="mt-0.5 text-sm text-zinc-400">
              Was: {booking.doctor.name} ({booking.doctor.specialization}) at{" "}
              {booking.timeSlot}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-lg border border-zinc-800 bg-zinc-950/60 px-2.5 py-1 text-sm text-zinc-400 transition hover:border-zinc-700 hover:text-zinc-100"
          >
            ✕
          </button>
        </div>

        {sorted.length === 0 ? (
          <p className="mt-6 text-sm text-zinc-400">
            No other doctors are available right now.
          </p>
        ) : (
          <ul className="mt-5 space-y-3 overflow-y-auto pr-1">
            {sorted.map((doc) => {
              const sameSpec = doc.specialization === booking.doctor.specialization;
              const takenSlots = bookings
                .filter((b) => b.doctor.id === doc.id)
                .map((b) => b.timeSlot);
              return (
                <li
                  key={doc.id}
                  className={`rounded-xl border p-4 ${
                    sameSpec
                      ? "border-emerald-500/50 bg-emerald-950/20"
                      : "border-zinc-800 bg-zinc-950/60"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-zinc-100">{doc.name}</p>
                      <p className="text-xs text-zinc-400">
                        {doc.hospital} · {doc.area}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                        {doc.specialization}
                        {sameSpec ? " · Same specialty" : ""}
                      </span>
                      <span className="text-xs text-zinc-400">
                        {doc.distanceKm.toFixed(1)} km
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {TIME_SLOTS.map((slot) => {
                      const taken = takenSlots.includes(slot);
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={taken}
                          onClick={() => onPick(doc, slot)}
                          className={`rounded-lg border px-2 py-2 text-sm font-medium transition ${
                            taken
                              ? "cursor-not-allowed border-zinc-800 bg-zinc-950 text-zinc-600 line-through"
                              : "cursor-pointer border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-emerald-400 hover:bg-emerald-500/15 hover:text-emerald-300"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

/** Provider dashboard: list doctors and toggle their availability. */
function ProviderView({ doctors, bookings, onToggleAvailability }) {
  return (
    <section
      aria-label="Provider Doctor List"
      className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5"
    >
      <h2 className="text-base font-semibold text-zinc-100">Doctors</h2>
      <p className="mt-0.5 text-xs text-zinc-400">
        Marking a doctor unavailable moves all of their bookings to Needs Rescheduling.
      </p>

      <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doctor) => {
          const unavailable = doctor.status === "Unavailable";
          const bookingCount = bookings.filter((b) => b.doctor.id === doctor.id).length;
          return (
            <li
              key={doctor.id}
              className={`flex flex-col justify-between rounded-xl border p-4 ${
                unavailable
                  ? "border-red-500/40 bg-red-950/20"
                  : "border-zinc-800 bg-zinc-950/60"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                    {doctor.specialization}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                      unavailable
                        ? "border-red-400/50 bg-red-500/15 text-red-300"
                        : "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                    }`}
                  >
                    {doctor.status}
                  </span>
                </div>
                <p className="mt-3 font-semibold text-zinc-100">{doctor.name}</p>
                <p className="text-xs text-zinc-400">
                  {doctor.hospital} · {doctor.area}
                </p>
                <p className="mt-2 text-xs text-zinc-500">
                  {bookingCount} {bookingCount === 1 ? "booking" : "bookings"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onToggleAvailability(doctor.id)}
                className={`mt-4 w-full cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-900 ${
                  unavailable
                    ? "border border-emerald-500/50 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 focus:ring-emerald-400"
                    : "border border-red-500/50 bg-red-500/10 text-red-300 hover:bg-red-500/20 focus:ring-red-400"
                }`}
              >
                {unavailable ? "Mark available" : "Mark unavailable"}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Four live summary cards shown at the top of Provider view. */
function DashboardCards({ doctors, bookings }) {
  const availableDoctors = doctors.filter((d) => d.status === "Available").length;
  const pending = bookings.filter((b) => b.status === "Needs Rescheduling").length;
  const resolved = bookings.filter((b) => b.status === "Rescheduled").length;
  const disrupted = pending + resolved;
  const availableVolunteers = VOLUNTEERS.filter((v) => v.available).length;

  const cards = [
    {
      label: "Available doctors",
      value: availableDoctors,
      sub: `of ${doctors.length} doctors`,
      box: "border-emerald-500/40 bg-emerald-950/20",
      num: "text-emerald-300",
    },
    {
      label: "Disrupted appointments",
      value: disrupted,
      sub: `${resolved} already rescheduled`,
      box: "border-red-500/40 bg-red-950/20",
      num: "text-red-300",
    },
    {
      label: "Pending requests",
      value: pending,
      sub: "awaiting patient reschedule",
      box: "border-orange-500/40 bg-orange-950/20",
      num: "text-orange-300",
    },
    {
      label: "Volunteers",
      value: availableVolunteers,
      sub: `of ${VOLUNTEERS.length} on standby`,
      box: "border-emerald-500/40 bg-emerald-950/20",
      num: "text-emerald-300",
    },
  ];

  return (
    <section aria-label="Wakanda Dashboard">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-emerald-400">
        Wakanda Dashboard
      </p>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className={`rounded-2xl border p-4 shadow-lg shadow-black/30 ${card.box}`}
          >
            <p className="text-xs font-medium text-zinc-400">{card.label}</p>
            <p className={`mt-1 text-3xl font-bold ${card.num}`}>{card.value}</p>
            <p className="mt-1 text-xs text-zinc-500">{card.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Small modal asking for the provider PIN before unlocking Provider view. */
function PinModal({ onUnlock, onClose }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function handleSubmit(e) {
    e.preventDefault();
    if (pin === PROVIDER_PIN) {
      onUnlock();
    } else {
      setError("Access denied");
      setPin("");
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pin-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xs rounded-2xl border border-emerald-500/35 bg-zinc-900 p-6 shadow-2xl shadow-black/70"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Provider access
        </p>
        <h2 id="pin-modal-title" className="mt-1 text-lg font-semibold text-zinc-100">
          Enter PIN
        </h2>

        <label htmlFor="provider-pin" className="sr-only">
          Provider PIN
        </label>
        <input
          id="provider-pin"
          type="password"
          inputMode="numeric"
          autoComplete="off"
          autoFocus
          value={pin}
          onChange={(e) => {
            setPin(e.target.value);
            if (error) setError("");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSubmit(e);
          }}
          placeholder="••••"
          className="mt-4 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-center text-lg tracking-[0.4em] text-zinc-100 placeholder-zinc-600 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
        />
        {error && (
          <p role="alert" className="mt-2 text-center text-sm font-medium text-red-400">
            {error}
          </p>
        )}

        <div className="mt-5 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800 hover:text-zinc-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="cursor-pointer rounded-xl bg-emerald-500 px-5 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-zinc-900"
          >
            Unlock
          </button>
        </div>
      </div>
    </div>
  );
}

/** First screen: choose Patient or Provider. Provider still requires the PIN. */
function RolePicker({ onSelect }) {
  const options = [
    {
      id: "patient",
      title: "I'm a patient",
      body: "Find a specialist, book or cancel appointments, and reschedule if your doctor becomes unavailable.",
      note: null,
    },
    {
      id: "provider",
      title: "I'm a provider",
      body: "Manage doctor availability and see which appointments are affected.",
      note: "PIN required",
    },
  ];

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4 py-10 text-zinc-100">
      <div className="w-full max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          CareSync Pune Directory
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Welcome to <span className="text-emerald-400">CareSync</span>
        </h1>
        <p className="mt-2 text-sm text-zinc-400">Choose how you want to continue.</p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelect(option.id)}
              className="cursor-pointer rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 text-left shadow-lg shadow-black/30 transition hover:border-emerald-500/60 hover:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-lg font-semibold text-zinc-100">{option.title}</p>
                {option.note && (
                  <span className="rounded-full border border-zinc-700 bg-zinc-950 px-2 py-0.5 text-xs text-zinc-400">
                    {option.note}
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-zinc-400">{option.body}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-emerald-400">
                Continue →
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Workspace() {
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem("caresync-theme") || "dark";
    } catch {
      return "dark";
    }
  });
  const [symptomText, setSymptomText] = useState("");
  const [symptomError, setSymptomError] = useState("");
  const [triageResult, setTriageResult] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("All");
  const [selectedArea, setSelectedArea] = useState("Kothrud");
  const [bookingDoctor, setBookingDoctor] = useState(null);
  const [confirmation, setConfirmation] = useState(null);

  const [role, setRole] = useState(null);
  const [providerUnlocked, setProviderUnlocked] = useState(false);
  const [pinOpen, setPinOpen] = useState(false);
  // Provider view is only ever shown while unlocked for this session.
  const view = role === "provider" && providerUnlocked ? "provider" : "patient";
  const [doctors, setDoctors] = useState(INITIAL_DOCTORS);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [notifications, setNotifications] = useState([]);
  const [bellOpen, setBellOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [reschedulingBooking, setReschedulingBooking] = useState(null);
  const [learnedKeywords, setLearnedKeywords] = useState(loadLearnedKeywords);
  const idCounter = useRef(100);

  const specializations = useMemo(() => {
    const unique = Array.from(new Set(DOCTORS.map((doc) => doc.specialization)));
    unique.sort();
    return ["All", ...unique];
  }, []);

  const referenceCoords = AREA_COORDS[selectedArea];

  const doctorsOrderedByArea = useMemo(() => {
    return doctors
      .filter((doctor) => doctor.status === "Available")
      .map((doctor) => ({
      ...doctor,
      distanceKm: calculateDistanceKm(
        referenceCoords.lat,
        referenceCoords.lng,
        doctor.lat,
        doctor.lng
      ),
    })).sort((a, b) => {
      const aInSelected = a.area === selectedArea ? 0 : 1;
      const bInSelected = b.area === selectedArea ? 0 : 1;
      if (aInSelected !== bInSelected) return aInSelected - bInSelected;
      return a.distanceKm - b.distanceKm;
    });
  }, [doctors, referenceCoords, selectedArea]);

  // Emergency list: nearest hospitals with an ER doctor on duty (one entry per hospital).
  const nearestHospitals = useMemo(() => {
    const uniqueByHospital = (list) => {
      const seen = new Set();
      return list.filter((doc) => {
        if (seen.has(doc.hospital)) return false;
        seen.add(doc.hospital);
        return true;
      });
    };
    const withEr = uniqueByHospital(
      doctorsOrderedByArea.filter((doc) => doc.specialization === "ER")
    );
    const result = withEr.length > 0 ? withEr : uniqueByHospital(doctorsOrderedByArea);
    return result.slice(0, 4);
  }, [doctorsOrderedByArea]);

  const filteredDoctors = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return doctorsOrderedByArea.filter((doctor) => {
      const matchesSpec =
        selectedSpecialization === "All" ||
        doctor.specialization === selectedSpecialization;

      if (!matchesSpec) return false;
      if (!query) return true;

      return (
        doctor.name.toLowerCase().includes(query) ||
        doctor.specialization.toLowerCase().includes(query) ||
        doctor.hospital.toLowerCase().includes(query) ||
        doctor.area.toLowerCase().includes(query) ||
        doctor.city.toLowerCase().includes(query)
      );
    });
  }, [doctorsOrderedByArea, searchQuery, selectedSpecialization]);

  function handleFindHelp(e) {
    e.preventDefault();
    const trimmed = symptomText.trim();
    if (!trimmed) {
      setSymptomError("Please describe what happened first.");
      return;
    }

    setSymptomError("");
    const result = { ...evaluateSymptomText(trimmed, learnedKeywords), text: trimmed };
    setTriageResult(result);

    if (result.isEmergency) {
      setSelectedSpecialization("All");
    } else if (result.specialization) {
      setSelectedSpecialization(result.specialization);
      setSearchQuery("");
    }
  }

  function handleTeachKeywords(specialization) {
    if (!triageResult || !triageResult.text) return;
    const known = learnedKeywords[specialization] || [];
    const words = Array.from(
      new Set(tokenize(triageResult.text).filter((w) => w.length >= 3 && !STOPWORDS.has(w)))
    )
      .filter((w) => !known.includes(w))
      .slice(0, 6);

    if (words.length > 0) {
      setLearnedKeywords((prev) => ({
        ...prev,
        [specialization]: [...(prev[specialization] || []), ...words],
      }));
    }
    setTriageResult({
      isEmergency: false,
      specialization,
      noMatch: false,
      text: triageResult.text,
      learnedWords: words,
    });
    setSelectedSpecialization(specialization);
    setSearchQuery("");
  }

  function handleForgetKeyword(specialization, word) {
    setLearnedKeywords((prev) => {
      const remaining = (prev[specialization] || []).filter((w) => w !== word);
      const next = { ...prev };
      if (remaining.length) next[specialization] = remaining;
      else delete next[specialization];
      return next;
    });
  }

  function handleClearTriage() {
    setSymptomText("");
    setSymptomError("");
    setTriageResult(null);
    setSelectedSpecialization("All");
  }

  const affectedCount = bookings.filter((b) => b.status === "Needs Rescheduling").length;
  const confirmedBooking = confirmation
    ? bookings.find((b) => b.id === confirmation) || null
    : null;

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!confirmation) return undefined;
    const timer = setTimeout(() => setConfirmation(null), 6000);
    return () => clearTimeout(timer);
  }, [confirmation]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LEARNED_STORAGE_KEY, JSON.stringify(learnedKeywords));
    } catch {
      // Storage unavailable (private mode or sandbox): learning still works for this session.
    }
  }, [learnedKeywords]);

  const learnedEntries = Object.entries(learnedKeywords).flatMap(([specialization, words]) =>
    words.map((word) => ({ specialization, word }))
  );

  useEffect(() => {
    try {
      window.localStorage.setItem("caresync-theme", theme);
    } catch {
      // Theme switching still works for this session if storage is unavailable.
    }
  }, [theme]);

  function pushNotification(type, message) {
    const entry = {
      id: idCounter.current++,
      type,
      message,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      read: false,
    };
    setNotifications((prev) => [entry, ...prev]);
  }

  function handleToggleBell() {
    if (!bellOpen) {
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    }
    setBellOpen((open) => !open);
  }

  function handleConfirmBooking(booking) {
    const newBooking = { ...booking, id: idCounter.current++, status: "Confirmed" };
    setBookings((prev) => [...prev, newBooking]);
    setConfirmation(newBooking.id);
    setBookingDoctor(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleToggleAvailability(doctorId) {
    const target = doctors.find((d) => d.id === doctorId);
    if (!target) return;

    if (target.status === "Available") {
      const affected = bookings.filter((b) => b.doctor.id === doctorId).length;
      setDoctors((prev) =>
        prev.map((d) => (d.id === doctorId ? { ...d, status: "Unavailable" } : d))
      );
      setBookings((prev) =>
        prev.map((b) =>
          b.doctor.id === doctorId ? { ...b, status: "Needs Rescheduling" } : b
        )
      );
      pushNotification(
        "warning",
        `${target.name} is now unavailable. ${affected} ${
          affected === 1 ? "appointment needs" : "appointments need"
        } rescheduling.`
      );
    } else {
      setDoctors((prev) =>
        prev.map((d) => (d.id === doctorId ? { ...d, status: "Available" } : d))
      );
      pushNotification("info", `${target.name} is available again.`);
    }
  }

  function handleCancelBooking(booking) {
    setBookings((prev) => prev.filter((b) => b.id !== booking.id));
    pushNotification(
      "info",
      `Your appointment with ${booking.doctor.name} at ${booking.timeSlot} was cancelled.`
    );
  }

  function handleReschedule(newDoctor, slot) {
    const oldBooking = reschedulingBooking;
    if (!oldBooking) return;

    const newBooking = {
      id: idCounter.current++,
      doctor: newDoctor,
      patientName: oldBooking.patientName,
      timeSlot: slot,
      status: "Rescheduled",
    };

    // The old booking is removed entirely and replaced by the new one.
    setBookings((prev) => prev.map((b) => (b.id === oldBooking.id ? newBooking : b)));

    const message = `Your appointment was moved to ${newDoctor.name} at ${slot}.`;
    pushNotification("success", message);
    setToast({ id: newBooking.id, message });
    setReschedulingBooking(null);
  }

  if (role === null) {
    return (
      <>
        <RolePicker
          onSelect={(choice) => {
            if (choice === "provider" && !providerUnlocked) {
              setPinOpen(true);
            } else {
              setRole(choice);
            }
          }}
        />
        {pinOpen && (
          <PinModal
            onUnlock={() => {
              setProviderUnlocked(true);
              setRole("provider");
              setPinOpen(false);
            }}
            onClose={() => setPinOpen(false)}
          />
        )}
      </>
    );
  }

  return (
    <div
      data-theme={theme}
      className="min-h-screen bg-zinc-950 text-zinc-100 transition-colors duration-300"
    >
      <style>{`
        /* DOOMSDAY light mode: field-manual parchment, olive-charcoal and ochre. */
        [data-theme="light"] {
          background: #EFECE2 !important;
          color: #1B2620 !important;
          color-scheme: light;
        }
        [data-theme="light"] [class*="bg-zinc-"] {
          background-color: #FAF9F5 !important;
        }
        [data-theme="light"] [class*="bg-zinc-950"] {
          background-color: #F1EFE8 !important;
        }
        [data-theme="light"] [class*="text-zinc-100"],
        [data-theme="light"] [class*="text-zinc-200"],
        [data-theme="light"] [class*="text-zinc-300"],
        [data-theme="light"] [class*="text-white"] {
          color: #1B2620 !important;
        }
        [data-theme="light"] [class*="text-zinc-400"],
        [data-theme="light"] [class*="text-zinc-500"],
        [data-theme="light"] [class*="text-zinc-600"] {
          color: #66726B !important;
        }
        [data-theme="light"] [class*="border-zinc-"] {
          border-color: #D4D0C5 !important;
        }
        [data-theme="light"] [class*="border-emerald-"] {
          border-color: #C9A23F !important;
        }
        [data-theme="light"] [class*="bg-emerald-"] {
          background-color: #C9A23F !important;
        }
        [data-theme="light"] [class*="bg-emerald-"][class*="/"] {
          background-color: rgba(201, 162, 63, 0.14) !important;
        }
        [data-theme="light"] [class*="text-emerald-"] {
          color: #80621E !important;
        }
        [data-theme="light"] [class*="hover\:text-emerald-"]:hover {
          color: #5D4818 !important;
        }
        [data-theme="light"] input,
        [data-theme="light"] select {
          background-color: #F1EFE8 !important;
          color: #1B2620 !important;
          border-color: #C9C5B9 !important;
        }
        [data-theme="light"] input::placeholder {
          color: #81877F !important;
        }
        [data-theme="light"] button:focus-visible,
        [data-theme="light"] input:focus-visible,
        [data-theme="light"] select:focus-visible {
          outline-color: #C9A23F !important;
        }
      `}</style>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Switch view"
            className="inline-flex rounded-xl border border-zinc-800 bg-zinc-900/80 p-1"
          >
            {[
              { id: "patient", label: "Patient" },
              { id: "provider", label: "Provider" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={view === tab.id}
                onClick={() => {
                  setBellOpen(false);
                  if (tab.id === "provider" && !providerUnlocked) {
                    setPinOpen(true);
                  } else {
                    setRole(tab.id);
                  }
                }}
                className={`cursor-pointer rounded-lg px-4 py-1.5 text-sm font-semibold transition ${
                  view === tab.id
                    ? "bg-emerald-500 text-zinc-950"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              aria-pressed={theme === "light"}
              className="cursor-pointer rounded-xl border border-zinc-700 bg-zinc-900/80 px-3.5 py-2 text-sm font-semibold text-zinc-300 transition hover:border-emerald-500/50 hover:text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
            >
              {theme === "dark" ? "☀ Light mode" : "☾ Dark mode"}
            </button>
            <button
              type="button"
              onClick={() => {
                setRole(null);
                setBellOpen(false);
              }}
              className="cursor-pointer text-sm font-medium text-zinc-400 transition hover:text-emerald-300"
            >
              Switch role
            </button>
            {view === "provider" && (
              <button
                type="button"
                onClick={() => {
                  setProviderUnlocked(false);
                  setRole("patient");
                  setBellOpen(false);
                }}
                className="cursor-pointer rounded-xl border border-zinc-700 bg-zinc-900/80 px-3.5 py-2 text-sm font-semibold text-zinc-300 transition hover:border-emerald-500/50 hover:text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
              >
                Lock
              </button>
            )}
            <NotificationBell
              notifications={notifications}
              open={bellOpen}
              onToggle={handleToggleBell}
              onClose={() => setBellOpen(false)}
            />
          </div>
        </div>

        <header className="border-b border-zinc-800/80 pb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            CareSync Pune Directory
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {view === "provider" ? (
              <>
                Provider <span className="text-emerald-400">Dashboard</span>
              </>
            ) : (
              <>
                Find &amp; Book a <span className="text-emerald-400">Specialist</span>
              </>
            )}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            {view === "provider" ? (
              "Manage doctor availability and see how many appointments are affected."
            ) : (
              <>
            Select a Pune area on the minimap or dropdown to prioritize doctors
            in that neighborhood first, followed by nearby areas.
              </>
            )}
          </p>
        </header>

        {view === "provider" ? (
          <main className="mt-8 space-y-6">
            <AffectedBanner count={affectedCount} />
            <DashboardCards doctors={doctors} bookings={bookings} />
            <ProviderView
              doctors={doctors}
              bookings={bookings}
              onToggleAvailability={handleToggleAvailability}
            />
          </main>
        ) : (
        <main className="mt-8 space-y-6">
          <section
            aria-label="Symptom Helper"
            className="rounded-2xl border border-emerald-500/30 bg-zinc-900/75 p-5 shadow-lg shadow-black/30"
          >
            <div className="space-y-3">
              <label
                htmlFor="what-happened"
                className="block text-sm font-semibold text-zinc-100"
              >
                What happened?
              </label>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  id="what-happened"
                  type="text"
                  value={symptomText}
                  onChange={(e) => {
                    setSymptomText(e.target.value);
                    if (symptomError) setSymptomError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleFindHelp(e);
                  }}
                  placeholder="e.g., toothache, skin rash, knee sprain, sore throat, child fever..."
                  className="flex-1 rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
                />

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleFindHelp}
                    className="cursor-pointer rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-zinc-900"
                  >
                    Find help
                  </button>
                  {(triageResult || symptomText) && (
                    <button
                      type="button"
                      onClick={handleClearTriage}
                      className="cursor-pointer rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800 hover:text-zinc-100"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-zinc-400">Demo only, not medical advice.</p>
                {symptomError && (
                  <p role="alert" className="text-xs text-red-400">
                    {symptomError}
                  </p>
                )}
              </div>
            </div>

            {triageResult && !triageResult.isEmergency && (
              <div
                role="status"
                className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm"
              >
                <p className="font-semibold text-emerald-300">
                  {triageResult.noMatch
                    ? "No exact match. Showing General Physician."
                    : `Suggested: ${triageResult.specialization}`}
                </p>
                <span className="text-xs text-zinc-300">
                  Filtered to {triageResult.specialization} · {selectedArea} first
                </span>
              </div>
            )}
            {triageResult && !triageResult.isEmergency && triageResult.noMatch && (
              <div className="mt-3 rounded-xl border border-zinc-700 bg-zinc-950/70 px-4 py-3">
                <p className="text-sm text-zinc-200">
                  I don’t know “{triageResult.text}” yet. Which kind of doctor fits? I’ll
                  remember it for next time.
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SPECIALIZATION_RULES.map((rule) => (
                    <button
                      key={rule.specialization}
                      type="button"
                      onClick={() => handleTeachKeywords(rule.specialization)}
                      className="cursor-pointer rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20"
                    >
                      {rule.specialization}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {triageResult?.learnedWords?.length > 0 && (
              <p role="status" className="mt-3 text-xs text-emerald-300">
                Learned “{triageResult.learnedWords.join(", ")}” → {triageResult.specialization}.
                It will match next time.
              </p>
            )}

            {learnedEntries.length > 0 && (
              <div className="mt-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Learned keywords
                </p>
                <ul className="mt-1.5 flex flex-wrap gap-2">
                  {learnedEntries.map((entry) => (
                    <li
                      key={`${entry.specialization}-${entry.word}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-950 py-0.5 pl-2.5 pr-1 text-xs text-zinc-300"
                    >
                      {entry.word} → {entry.specialization}
                      <button
                        type="button"
                        onClick={() => handleForgetKeyword(entry.specialization, entry.word)}
                        aria-label={`Forget ${entry.word}`}
                        className="cursor-pointer rounded-full px-1.5 text-zinc-500 transition hover:text-red-300"
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {triageResult?.isEmergency && (
            <section
              role="alert"
              aria-label="Emergency Alert"
              className="rounded-2xl border border-red-500/60 bg-red-950/70 p-5 shadow-xl shadow-red-950/30"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-red-400/50 bg-red-500/20 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-red-200">
                    <span className="h-2 w-2 rounded-full bg-red-400" />
                    Emergency Warning
                  </span>
                  <h2 className="mt-2 text-lg font-bold text-red-100">
                    This may be an emergency: go to the nearest ER or call 108 / 112
                  </h2>
                </div>
              </div>

              <div className="mt-4 border-t border-red-500/30 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-red-200">
                  Nearest Hospitals with ER ({selectedArea}, Pune)
                </p>
                <ul className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {nearestHospitals.map((hospitalDoc) => (
                    <li
                      key={hospitalDoc.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-red-500/35 bg-zinc-950/70 px-3.5 py-2.5 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-zinc-100">
                          {hospitalDoc.hospital}
                        </p>
                        <p className="text-xs text-zinc-400">
                          {hospitalDoc.area}, {hospitalDoc.city}
                          {hospitalDoc.specialization === "ER" ? ` · ER: ${hospitalDoc.name}` : ""}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-red-400/40 bg-red-500/15 px-2.5 py-0.5 text-xs font-semibold text-red-200">
                        {hospitalDoc.distanceKm.toFixed(1)} km away
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {confirmedBooking && (
            <ConfirmationCard
              booking={confirmedBooking}
              onDismiss={() => setConfirmation(null)}
            />
          )}

          <MyAppointments
            bookings={bookings}
            onReschedule={setReschedulingBooking}
            onCancel={handleCancelBooking}
          />

          <PuneMinimap
            selectedArea={selectedArea}
            onSelectArea={setSelectedArea}
          />

          <section
            aria-label="Filter Doctors"
            className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4"
          >
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="flex-1">
                <label htmlFor="doctor-search" className="sr-only">
                  Search doctors
                </label>
                <input
                  id="doctor-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by doctor, hospital, area, or specialization..."
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
                />
              </div>

              <div className="space-y-3 sm:flex sm:items-center sm:gap-3 sm:space-y-0">
                <div className="sm:w-52">
                  <label htmlFor="specialization-filter" className="sr-only">
                    Filter by specialization
                  </label>
                  <select
                    id="specialization-filter"
                    value={selectedSpecialization}
                    onChange={(e) => setSelectedSpecialization(e.target.value)}
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
                  >
                    {specializations.map((spec) => (
                      <option key={spec} value={spec}>
                        {spec === "All" ? "All Specializations" : spec}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:w-52">
                  <label htmlFor="area-select" className="sr-only">
                    Select Pune area
                  </label>
                  <select
                    id="area-select"
                    value={selectedArea}
                    onChange={(e) => setSelectedArea(e.target.value)}
                    aria-label="Select Pune area"
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
                  >
                    {PUNE_AREAS.map((area) => (
                      <option key={area.name} value={area.name}>
                        Area: {area.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <p className="text-xs text-zinc-400">
              Showing <strong className="text-emerald-300">{selectedArea}</strong> first,
              with nearby Pune areas sorted by distance.
            </p>
          </section>

          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>
              Showing <strong className="text-emerald-400">{filteredDoctors.length}</strong> of{" "}
              {doctorsOrderedByArea.length} doctors ({selectedArea} first)
            </span>
            {(searchQuery || selectedSpecialization !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedSpecialization("All");
                }}
                className="cursor-pointer font-medium text-emerald-400 hover:text-emerald-300"
              >
                Clear filters
              </button>
            )}
          </div>

          {filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredDoctors.map((doctor) => (
                <DoctorCard
                  key={doctor.id}
                  doctor={doctor}
                  isSelectedArea={doctor.area === selectedArea}
                  onBook={(selected) => setBookingDoctor(selected)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/40 px-6 py-12 text-center">
              <p className="text-sm font-medium text-zinc-300">
                No doctors match your current search or specialization filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedSpecialization("All");
                }}
                className="mt-4 cursor-pointer rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
              >
                Reset filters
              </button>
            </div>
          )}
        </main>
        )}
      </div>

      {bookingDoctor && (
        <AppointmentModal
          doctor={bookingDoctor}
          takenSlots={bookings
            .filter((b) => b.doctor.id === bookingDoctor.id)
            .map((b) => b.timeSlot)}
          onClose={() => setBookingDoctor(null)}
          onConfirm={handleConfirmBooking}
        />
      )}

      {pinOpen && (
        <PinModal
          onUnlock={() => {
            setProviderUnlocked(true);
            setRole("provider");
            setPinOpen(false);
          }}
          onClose={() => setPinOpen(false)}
        />
      )}

      {reschedulingBooking && (
        <RescheduleModal
          booking={reschedulingBooking}
          candidates={doctorsOrderedByArea.filter(
            (d) => d.id !== reschedulingBooking.doctor.id
          )}
          bookings={bookings}
          onPick={handleReschedule}
          onClose={() => setReschedulingBooking(null)}
        />
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-[60] flex max-w-sm items-start gap-3 rounded-xl border border-green-400/50 bg-green-950/95 px-4 py-3 shadow-2xl shadow-black/60"
        >
          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-green-400" />
          <p className="text-sm font-medium text-green-100">{toast.message}</p>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="cursor-pointer text-green-300 hover:text-green-100"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
