/**
 * Event coffee-machine rental pricing (page /hashkara).
 * Shared by the client form (live total) and /api/rental (authoritative
 * re-computation before the Sumit charge — never trust the client total).
 * All base prices are in ILS before VAT.
 */
export const RENTAL_VAT = 0.18;
export const MACHINE_FEE = 600; // X8 with a small attached fridge, per machine, per event
export const MAX_MACHINES = 8;
export const GUEST_OPTIONS = [50, 100, 150, 200, 250, 300, 350, 400, 450, 500];
export const COFFEE_PER_KG = 100;
export const GUESTS_PER_KG = 60; // 1 kg per 60 guests
export const CENTER_DELIVERY_EACH_WAY = 150;
export const PER_100KM_EACH_WAY = 250;
export const DAMAGE_VALUE = 12000;

export const CENTER_CITIES = [
  "תל אביב-יפו", "רמת גן", "גבעתיים", "בני ברק", "חולון", "בת ים",
  "רמת השרון", "הרצליה", "קריית אונו", "אור יהודה", "גבעת שמואל",
  "גני תקווה", "יהוד-מונוסון",
];

/**
 * Approximate road distance from Tel Aviv, km. Owner's service area for events:
 * nothing beyond the Green Line, nothing from Haifa northward (incl. the
 * Northern District), nothing from Beer Sheva southward, and no city over 60 km
 * away except Jerusalem and Zichron Yaakov. Elad, Beit Shemesh, Or Akiva,
 * Harish and Kiryat Malakhi removed by the owner.
 */
export const OTHER_CITIES: Record<string, number> = {
  "נתניה": 30, "כפר סבא": 25, "רעננה": 20, "הוד השרון": 22, "פתח תקווה": 12,
  "ראשון לציון": 15, "רחובות": 25, "נס ציונה": 22, "לוד": 20, "רמלה": 22,
  "מודיעין": 35, "אשדוד": 40, "אשקלון": 60,   "ירושלים": 65, "חדרה": 50, "קיסריה": 55, "זכרון יעקב": 70,
  "באר יעקב": 18, "ראש העין": 20, "כפר קאסם": 22, "יבנה": 28,
  "כפר יונה": 35, "קלנסווה": 40, "טייבה": 40, "טירה": 28, 
  "באקה אל-גרבייה": 58,   };

export const ALL_CITIES = [...CENTER_CITIES, ...Object.keys(OTHER_CITIES)].sort((a, b) => a.localeCompare(b, "he"));

export function isKnownCity(city: string): boolean {
  return CENTER_CITIES.includes(city) || Object.prototype.hasOwnProperty.call(OTHER_CITIES, city);
}

export function deliveryFee(city: string): number | undefined {
  if (CENTER_CITIES.includes(city)) return CENTER_DELIVERY_EACH_WAY * 2;
  const km = OTHER_CITIES[city];
  if (km === undefined) return undefined;
  const eachWay = Math.max(CENTER_DELIVERY_EACH_WAY, Math.round((km / 100) * PER_100KM_EACH_WAY));
  return eachWay * 2;
}

export const withVat = (n: number) => Math.round(n * (1 + RENTAL_VAT) * 100) / 100;

export interface RentalQuote {
  machines: number;
  kg: number;
  machineFee: number;
  delivery: number;
  coffeeFee: number;
  net: number;
  vat: number;
  total: number;
}

export function quoteRental(guests: number, machines: number, city: string, pickup = false): RentalQuote | undefined {
  const d = pickup ? 0 : deliveryFee(city);
  if (d === undefined || !Number.isInteger(guests) || guests < 1 || !Number.isInteger(machines) || machines < 1) {
    return undefined;
  }
  const kg = Math.ceil(guests / GUESTS_PER_KG);
  const machineFee = MACHINE_FEE * machines;
  const coffeeFee = kg * COFFEE_PER_KG;
  const net = machineFee + d + coffeeFee;
  const total = withVat(machineFee) + withVat(d) + withVat(coffeeFee);
  return { machines, kg, machineFee, delivery: d, coffeeFee, net, vat: Math.round((total - net) * 100) / 100, total: Math.round(total * 100) / 100 };
}

/** The terms the customer signs; they differ when the customer picks the machine up himself. */
export const rentalTerms = (pickup: boolean): string[] => [
  pickup
    ? "הכול משולם מראש, לפני האירוע: המכונה, המקרר והקפה."
    : "הכול משולם מראש, לפני האירוע: המכונה, המקרר, ההובלה והקפה.",
  "ההזמנה סופית רק אחרי שאישרנו בטלפון שיש מכונה פנויה בתאריך האירוע. אם אין, כל הסכום ששולם מוחזר.",
  ...(pickup
    ? ["איסוף עצמי: הלקוח אוסף את המכונה מרחוב הירקון 39, בני ברק, ומחזיר אותה לשם אחרי האירוע, בתיאום מראש בטלפון 03-9600550. ההובלה וההתקנה באחריות הלקוח."]
    : []),
  `כמות הקפה: 1 ק"ג קפה לכל ${GUESTS_PER_KG} אורחים, ומעגלים למעלה לק"ג שלם. למשל, 400 אורחים הם ${Math.ceil(400 / GUESTS_PER_KG)} ק"ג.`,
  "חלב לא כלול. יש להביא חלב לאירוע. קרטון חלב מספיק לכ-6 כוסות קפה.",
  "יש להכין נקודת חשמל ליד מקום המכונה.",
  `אחריות לנזק: המכונה באחריות הלקוח ${pickup ? "מרגע האיסוף ועד ההחזרה, כולל בהובלה" : "מרגע ההתקנה ועד האיסוף"}. אם המכונה נשרפת, מתקלקלת או נופלת, הלקוח משלם את שווי הציוד: ${DAMAGE_VALUE.toLocaleString("he-IL")} ₪ לכל מכונת X8 עם המקרר הקטן הצמוד לה.`,
];
