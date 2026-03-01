export type CarBrand =
  | "BMW"
  | "Mercedes"
  | "Toyota"
  | "VAG"
  | "Hyundai/Kia"
  | "Renault"
  | "Nissan"
  | "Opel"
  | "Ford"
  | "Mazda"
  | "Honda"
  | "Other";

export type CatType = "catalyst" | "dpf";

export interface PriceRange {
  min: number;
  max: number;
}

// Price table: [brand][type][engineVolume bucket]
// Volume buckets: "small" <1.8, "mid" 1.8–2.5, "large" >2.5
// All prices in RUB, approximate — update freely

export const PRICE_TABLE: Record<
  CarBrand,
  Record<CatType, Record<"small" | "mid" | "large", PriceRange>>
> = {
  BMW: {
    catalyst: {
      small: { min: 3500, max: 7000 },
      mid:   { min: 6000, max: 14000 },
      large: { min: 12000, max: 28000 },
    },
    dpf: {
      small: { min: 5000, max: 10000 },
      mid:   { min: 9000, max: 20000 },
      large: { min: 18000, max: 38000 },
    },
  },
  Mercedes: {
    catalyst: {
      small: { min: 3000, max: 7000 },
      mid:   { min: 5500, max: 13000 },
      large: { min: 11000, max: 26000 },
    },
    dpf: {
      small: { min: 5000, max: 10000 },
      mid:   { min: 8500, max: 19000 },
      large: { min: 16000, max: 35000 },
    },
  },
  Toyota: {
    catalyst: {
      small: { min: 2500, max: 6000 },
      mid:   { min: 5000, max: 12000 },
      large: { min: 9000, max: 22000 },
    },
    dpf: {
      small: { min: 4500, max: 9000 },
      mid:   { min: 7500, max: 17000 },
      large: { min: 14000, max: 30000 },
    },
  },
  VAG: {
    catalyst: {
      small: { min: 2000, max: 5500 },
      mid:   { min: 4500, max: 11000 },
      large: { min: 9000, max: 20000 },
    },
    dpf: {
      small: { min: 4000, max: 9000 },
      mid:   { min: 7000, max: 16000 },
      large: { min: 13000, max: 28000 },
    },
  },
  "Hyundai/Kia": {
    catalyst: {
      small: { min: 1800, max: 5000 },
      mid:   { min: 4000, max: 10000 },
      large: { min: 8000, max: 18000 },
    },
    dpf: {
      small: { min: 3500, max: 8000 },
      mid:   { min: 6500, max: 15000 },
      large: { min: 12000, max: 26000 },
    },
  },
  Renault: {
    catalyst: {
      small: { min: 1500, max: 4500 },
      mid:   { min: 3500, max: 9000 },
      large: { min: 7000, max: 16000 },
    },
    dpf: {
      small: { min: 3000, max: 7500 },
      mid:   { min: 6000, max: 14000 },
      large: { min: 11000, max: 24000 },
    },
  },
  Nissan: {
    catalyst: {
      small: { min: 2000, max: 5500 },
      mid:   { min: 4500, max: 11000 },
      large: { min: 9000, max: 21000 },
    },
    dpf: {
      small: { min: 3500, max: 8500 },
      mid:   { min: 7000, max: 16000 },
      large: { min: 13000, max: 28000 },
    },
  },
  Opel: {
    catalyst: {
      small: { min: 1500, max: 4500 },
      mid:   { min: 3500, max: 9000 },
      large: { min: 7000, max: 16000 },
    },
    dpf: {
      small: { min: 3000, max: 7000 },
      mid:   { min: 5500, max: 13000 },
      large: { min: 10000, max: 22000 },
    },
  },
  Ford: {
    catalyst: {
      small: { min: 1500, max: 4500 },
      mid:   { min: 3500, max: 9000 },
      large: { min: 7000, max: 17000 },
    },
    dpf: {
      small: { min: 3000, max: 7500 },
      mid:   { min: 6000, max: 14000 },
      large: { min: 11000, max: 24000 },
    },
  },
  Mazda: {
    catalyst: {
      small: { min: 2000, max: 5500 },
      mid:   { min: 4000, max: 11000 },
      large: { min: 8000, max: 20000 },
    },
    dpf: {
      small: { min: 3500, max: 8000 },
      mid:   { min: 6500, max: 15000 },
      large: { min: 12000, max: 26000 },
    },
  },
  Honda: {
    catalyst: {
      small: { min: 2000, max: 5500 },
      mid:   { min: 4500, max: 11000 },
      large: { min: 9000, max: 21000 },
    },
    dpf: {
      small: { min: 3500, max: 8500 },
      mid:   { min: 7000, max: 16000 },
      large: { min: 13000, max: 28000 },
    },
  },
  Other: {
    catalyst: {
      small: { min: 1500, max: 6000 },
      mid:   { min: 3500, max: 12000 },
      large: { min: 7000, max: 22000 },
    },
    dpf: {
      small: { min: 3000, max: 9000 },
      mid:   { min: 6000, max: 16000 },
      large: { min: 11000, max: 30000 },
    },
  },
};

export const CAR_BRANDS: CarBrand[] = [
  "BMW",
  "Mercedes",
  "Toyota",
  "VAG",
  "Hyundai/Kia",
  "Renault",
  "Nissan",
  "Opel",
  "Ford",
  "Mazda",
  "Honda",
  "Other",
];

export const BRAND_LABELS: Record<CarBrand, string> = {
  BMW: "BMW",
  Mercedes: "Mercedes-Benz",
  Toyota: "Toyota / Lexus",
  VAG: "VW / Audi / Skoda / Seat",
  "Hyundai/Kia": "Hyundai / Kia",
  Renault: "Renault / Dacia",
  Nissan: "Nissan / Infiniti",
  Opel: "Opel / Vauxhall",
  Ford: "Ford",
  Mazda: "Mazda",
  Honda: "Honda / Acura",
  Other: "Другая марка",
};

export function getVolumeBucket(vol: number): "small" | "mid" | "large" {
  if (vol < 1.8) return "small";
  if (vol <= 2.5) return "mid";
  return "large";
}

export function calculatePrice(
  brand: CarBrand,
  type: CatType,
  volume: number | null
): PriceRange {
  const bucket = volume !== null ? getVolumeBucket(volume) : "mid";
  return PRICE_TABLE[brand][type][bucket];
}
