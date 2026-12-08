import { cafeMenu, menuPageCopy } from "@/content/cafe-menu";
import type { CafeMenuItem, ResponsiveImage } from "@/content/types";
import { populatedMedia, responsiveImage } from "./map-editorial-page";
import type { Page } from "./payload-types";

export type MenuData = NonNullable<Page["menu"]>;
export type MenuCategoryData = NonNullable<MenuData["categories"]>[number];
export type MenuDishData = NonNullable<MenuCategoryData["dishes"]>[number];

export interface MenuPageItem extends Omit<CafeMenuItem, "imageDesktop" | "imageMobile" | "video"> {
  example?: Pick<CafeMenuItem, "imageDesktop" | "imageMobile" | "video">;
  image?: ResponsiveImage;
  alt?: string;
  categoryIndex: number;
  dishIndex: number;
}

export function toMenuPage(page?: Page) {
  const menu = page?.menu;
  const heroMedia = populatedMedia(page?.heroMedia);

  const categories = (menu ? (menu.categories ?? []) : cafeMenu.categories).map(
    (category, index) => ({
      id: category.id ?? `category-${index}`,
      label: category.label ?? "",
      description: category.description ?? "",
    })
  );

  const items: MenuPageItem[] = menu
    ? (menu.categories ?? []).flatMap((category, categoryIndex) =>
        (category.dishes ?? []).map((dish, dishIndex) => {
          const media = populatedMedia(dish.imageMedia);
          const image = responsiveImage(media);
          return {
            id: dish.id ?? `dish-${categoryIndex}-${dishIndex}`,
            categoryId: categories[categoryIndex].id,
            name: dish.name ?? "",
            price: dish.price ?? "",
            description: dish.description ?? "",
            tag: dish.tag ?? "",
            example: image ? undefined : cafeMenu.items.find(({ id }) => id === dish.example),
            image,
            alt: media?.alt,
            categoryIndex,
            dishIndex,
          };
        })
      )
    : cafeMenu.items.map((dish) => ({ ...dish, example: dish, categoryIndex: 0, dishIndex: 0 }));

  return {
    title: page?.title ?? menuPageCopy.title,
    accent: menu ? (menu.accent ?? "") : menuPageCopy.accent,
    eyebrow: page?.eyebrow ?? menuPageCopy.eyebrow,
    lead: page?.lead ?? menuPageCopy.lead,
    description: page?.description ?? menuPageCopy.description,
    heroAlt: page?.heroAlt ?? menuPageCopy.heroAlt,
    heroImage: responsiveImage(heroMedia),
    heroCaption: menu ? (menu.heroCaption ?? "") : menuPageCopy.heroCaption,
    heroNote: menu ? (menu.heroNote ?? "") : menuPageCopy.heroNote,
    introEyebrow: menu ? (menu.introEyebrow ?? "") : menuPageCopy.introEyebrow,
    introTitle: menu?.introTitle ?? menuPageCopy.introTitle,
    introText: menu ? (menu.introText ?? "") : menuPageCopy.introText,
    priceNote: menu ? (menu.priceNote ?? "") : cafeMenu.priceNote,
    buffetEyebrow: menu ? (menu.buffetEyebrow ?? "") : menuPageCopy.buffetEyebrow,
    buffetTitle: menu?.buffetTitle ?? menuPageCopy.buffetTitle,
    buffetText: menu ? (menu.buffetText ?? "") : menuPageCopy.buffetText,
    buffetFormats: menu ? (menu.buffetFormats ?? []) : menuPageCopy.buffetFormats,
    ctaTitle: page?.ctaTitle ?? menuPageCopy.ctaTitle,
    ctaText: page?.ctaText ?? menuPageCopy.ctaText,
    categories,
    items,
  };
}

export type MenuPageContent = ReturnType<typeof toMenuPage>;
