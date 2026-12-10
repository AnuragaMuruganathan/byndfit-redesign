// All copy comes from byndfit.co, shortened to the essentials.

export const WHATSAPP_NUMBER = "6282119993789";
export const WHATSAPP_DISPLAY = "+62 821-1999-3789";
export const INSTAGRAM_URL = "https://www.instagram.com/bynd.bali/";
export const ADDRESS_LINES = ["Jl. Pipitan Sari No.18, Canggu", "Kec. Kuta Utara, Badung, Bali 80351"];
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=BYND+Fitness+Club+Bali+Jl.+Pipitan+Sari+No.18+Canggu";
export const MAPS_EMBED =
  "https://www.google.com/maps?q=BYND+Fitness+Club+Bali,+Jl.+Pipitan+Sari+No.18,+Canggu,+Bali&z=15&output=embed";

const idr = new Intl.NumberFormat("id-ID");
/** 320000 -> "320.000" (Indonesian grouping, as on the original price list). */
export const formatIDR = (n: number) => idr.format(n);
export const CLASS_ENTRY_PRICE = 250_000;

export const wa = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { href: "#about", label: "About" },
  { href: "#train", label: "Training" },
  { href: "#recovery", label: "Recovery" },
  { href: "#passes", label: "Memberships" },
  { href: "#gallery", label: "Gallery" },
  { href: "#visit", label: "Visit" },
] as const;

export const TICKER = [
  "Open gym",
  "Group classes",
  "25m lap pool",
  "Infrared sauna",
  "Steam room",
  "Ice bath",
  "Magnesium plunge",
  "Personal training",
  "Rogue equipment",
];

export const CLASSES = [
  "Animal Flow",
  "BYND Booty",
  "BYND FIT",
  "Calisthenics",
  "Cardio Club",
  "Cowboy FIT",
  "Hyrox Strength",
  "Hyrox Sweat",
  "Kids Classes",
  "Klim Swimming",
  "Mobility",
  "Perform",
  "Community Workout",
  "Sunday Conditioning",
  "Surf",
  "Tri Swim & Conditioning",
];

export type TrainKey = "open" | "classes" | "fit" | "pt";
export const TRAIN: {
  key: TrainKey;
  tab: string;
  title: string;
  text: string;
  points: string[];
  chips?: string[];
  img: string;
  alt: string;
  cta: string;
}[] = [
  {
    key: "open",
    tab: "Open gym",
    title: "Train your way",
    text: "Open daily from 6 am to 7:30 pm. Bring your own program and use the full floor.",
    points: [
      "Included with every pass and membership",
      "Pool and recovery area access included",
      "Classes get priority on space, but there is always room to train",
    ],
    chips: ["Rogue rigs", "Barbells & bumpers", "Kettlebells", "Dumbbells", "Air bikes", "Rowers", "SkiErgs", "Gymnastic rings"],
    img: "train-open",
    alt: "Athlete deadlifting a loaded barbell under the bamboo roof",
    cta: "Hi BYND, I'd like to know more about open gym.",
  },
  {
    key: "classes",
    tab: "Classes",
    title: "Daily group classes",
    text: "For everyone, from first-timers to advanced athletes.",
    points: [
      "Tell your coach about any injuries and we will modify for you",
      "Pre-booked members get priority, walk-ins welcome when space allows",
    ],
    chips: CLASSES,
    img: "train-class",
    alt: "Group kettlebell class on the main floor",
    cta: "Hi BYND, I'd like to book a class.",
  },
  {
    key: "fit",
    tab: "BYND FIT",
    title: "Our signature class",
    text: "Reach your goals fast and effectively with the help of our experienced coaches.",
    points: [
      "Strength, accessory and cardio in one coached hour",
      "Scaled for every level, every session",
    ],
    chips: ["Strength", "Conditioning", "Coached", "All levels"],
    img: "train-fit",
    alt: "Coach briefing a BYND FIT class at the workout board",
    cta: "Hi BYND, I'd like to join BYND FIT, your signature class.",
  },
  {
    key: "pt",
    tab: "Personal training",
    title: "1:1 coaching",
    text: "60-minute sessions with experienced coaches, 100% tailored to your goals.",
    points: [
      "Gym, pool and recovery access on the day of your session",
      "Book at reception, by DM, or with your coach directly",
    ],
    chips: ["Lose weight", "Build muscle", "Tone up", "Come back from injury", "Learn to swim", "First muscle-up", "Run a marathon", "More energy"],
    img: "train-pt",
    alt: "Coach guiding a member through a squat",
    cta: "Hi BYND, I'd like to book a personal training session.",
  },
];

export const RECOVERY = [
  { name: "25m lap pool", img: "fac-lap", alt: "Swimmer in the 25m lap pool beside the rice fields" },
  { name: "Ice bath", img: "fac-ice", alt: "Members in the ice bath" },
  { name: "Magnesium plunge", img: "fac-magnesium", alt: "Magnesium plunge pool in the recovery area" },
  { name: "Sunbathe & chill", img: "fac-chill", alt: "Bean bags on the turf by the pool" },
  { name: "Swim sessions", img: "fac-poolside", alt: "Members relaxing in the pool after a swim" },
];
export const RECOVERY_EXTRAS = ["Infrared sauna", "Steam room", "Lockers & showers", "Spa towels"];

export type PlanKey = "all" | "gym" | "pool";
export const PLANS: {
  key: PlanKey;
  tab: string;
  name: string;
  text: string;
  prices: { pass: string; price: number; was?: number }[];
}[] = [
  {
    key: "all",
    tab: "All access",
    name: "All Access",
    text: "Every class plus open gym, recovery area and pool.",
    prices: [
      { pass: "1 Day Pass", price: 320_000, was: 400_000 },
      { pass: "3 Days Pass", price: 800_000 },
      { pass: "1 Week Pass", price: 1_300_000 },
      { pass: "2 Weeks Pass", price: 1_900_000 },
      { pass: "4 Weeks Pass", price: 3_000_000 },
      { pass: "12 Weeks Pass", price: 8_000_000 },
      { pass: "24 Weeks Pass", price: 14_500_000 },
      { pass: "10x Pass", price: 3_400_000 },
    ],
  },
  {
    key: "gym",
    tab: "Open gym",
    name: "Open Gym",
    text: "Open gym access with complimentary recovery area and pool.",
    prices: [
      { pass: "1 Day Pass", price: 250_000 },
      { pass: "3 Days Pass", price: 550_000 },
      { pass: "1 Week Pass", price: 850_000 },
      { pass: "2 Weeks Pass", price: 1_400_000 },
      { pass: "4 Weeks Pass", price: 2_000_000 },
      { pass: "12 Weeks Pass", price: 5_250_000 },
      { pass: "24 Weeks Pass", price: 9_550_000 },
      { pass: "10x Pass", price: 2_100_000 },
    ],
  },
  {
    key: "pool",
    tab: "Pool & recovery",
    name: "Pool & Recovery",
    text: "25m lap pool and recovery area. No gym access.",
    prices: [
      { pass: "1 Day Pass", price: 120_000 },
      { pass: "3 Days Pass", price: 220_000 },
      { pass: "1 Week Pass", price: 350_000 },
      { pass: "2 Weeks Pass", price: 600_000 },
      { pass: "4 Weeks Pass", price: 1_000_000 },
      { pass: "12 Weeks Pass", price: 2_500_000 },
      { pass: "24 Weeks Pass", price: 4_600_000 },
      { pass: "10x Pass", price: 960_000 },
    ],
  },
];

export const GALLERY_TOP = ["g-01", "g-02", "g-03", "g-04", "g-05", "g-06", "g-07", "g-08", "g-09"];
export const GALLERY_BOTTOM = ["g-10", "g-11", "g-12", "g-13", "g-14", "g-15", "g-16", "g-17", "g-18"];
