const Cuisine = {
  FRENCH: "french",
  ITALIAN: "italian",
  KOREAN: "korean",
  CHINESE: "chinese",
  JAPANESE: "japanese",
} as const;

const Type = {
  MAIN_DISH: "main_dish",
  SAUCE: "sauce",
  CONDIMENT: "condiment",
  SIDE_DISH: "side_dish",
  STOCK: "stock",
} as const;

const Technique = {
  FERMENTATION: "fermentation",
  PICKLING: "pickling",
  BRAISING: "braising",
  EMULSIFYING: "emulsifying",
  INFUSING: "infusing",
} as const;

const Region = {
  SICHUAN: "sichuan",
  BURGUNDY: "burgundy",
} as const;

export const Tags = {
  CUISINE: Cuisine,
  TYPE: Type,
  TECHNIQUE: Technique,
  REGION: Region,
} as const;

type ValueOf<T> = T[keyof T];
type TagsByGroup = {
  [Group in keyof typeof Tags]: ValueOf<(typeof Tags)[Group]>;
};

export type RecipeTag<Group extends keyof typeof Tags = keyof typeof Tags> =
  TagsByGroup[Group];
