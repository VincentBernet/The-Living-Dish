import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { Tags, type RecipeTag } from "./lib/recipe-tags";

const recipeTagSchema = z.enum(
  Object.values(Tags).flatMap((group): RecipeTag[] => Object.values(group)),
);

const recipeSchema = z.object({
  title: z.string(),
  description: z.string(),
  draft: z.boolean().default(false),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  prepTime: z.number(),
  cookTime: z.number(),
  servings: z.number(),
  servingsUnit: z
    .object({
      singular: z.string().trim().min(1),
      plural: z.string().trim().min(1),
    })
    .optional(),
  difficulty: z.enum(["easy", "medium", "hard"]),
  tags: z.array(recipeTagSchema).default([]),
  image: z.string().optional(),
  imageCaption: z.string().optional(),
  socialImage: z.string().optional(),
  ingredientsImage: z.string().optional(),
  ingredientsImageOrientation: z
    .enum(["horizontal", "vertical"])
    .optional()
    .default("horizontal"),
  translationKey: z.string(),
  ingredients: z.array(
    z.object({
      section: z.string().trim().min(1).optional(),
      quantity: z.number().optional(),
      unit: z.string().optional(),
      item: z.string(),
      footnoteId: z.string().optional(),
    }),
  ),
  ingredientsNote: z.string().optional(),
  ingredientsFootnotes: z
    .array(
      z.object({
        id: z.string(),
        text: z.string(),
        marker: z.string().optional(),
        backAriaLabel: z.string().optional(),
      }),
    )
    .default([]),
  steps: z.array(z.string()),
  stepsNote: z
    .array(
      z.object({
        text: z.string(),
        href: z.string().optional(),
      }),
    )
    .optional(),
  stepImages: z
    .array(
      z.object({
        afterStep: z.number(),
        label: z.string(),
        images: z.array(
          z.object({
            src: z.string(),
            alt: z.string(),
            orientation: z.enum(["horizontal", "vertical"]).default("vertical"),
          }),
        ),
      }),
    )
    .default([]),
  galleries: z
    .array(
      z.object({
        label: z.string(),
        layout: z.enum(["grid", "stack"]).optional(),
        images: z.array(
          z.object({
            src: z.string(),
            alt: z.string(),
            orientation: z.enum(["horizontal", "vertical"]).default("vertical"),
          }),
        ),
      }),
    )
    .default([]),
  closingGallery: z
    .object({
      label: z.string(),
      caption: z.string().optional(),
      images: z.array(
        z.object({
          src: z.string(),
          alt: z.string(),
          orientation: z.enum(["horizontal", "vertical"]).default("vertical"),
        }),
      ),
    })
    .optional(),
  sourcesIntro: z.string().optional(),
  sources: z
    .array(
      z.object({
        type: z.enum(["article", "video", "PDF"]),
        title: z.string(),
        author: z.string(),
        url: z.url(),
      }),
    )
    .default([]),
});

export const collections = {
  recipes: defineCollection({
    loader: glob({ base: "./src/content/recipes", pattern: "**/*.{md,mdx}" }),
    schema: recipeSchema,
  }),
};
