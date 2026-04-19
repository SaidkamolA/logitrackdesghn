export const UZBEKISTAN_CITIES = [
  "Tashkent",
  "Samarkand",
  "Bukhara",
  "Namangan",
  "Andijan",
  "Fergana",
  "Nukus",
  "Termez",
] as const;

export type UzbekistanCity = (typeof UZBEKISTAN_CITIES)[number];
