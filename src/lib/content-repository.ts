import type { CafeMenu, EditorialPage, FaqItem, GalleryImage, MenuCategory } from "@/content/types";

export interface ContentRepository {
  getPage(slug: string): Promise<EditorialPage | null>;
  getPages(): Promise<EditorialPage[]>;
  getFaq(): Promise<FaqItem[]>;
  getGallery(): Promise<GalleryImage[]>;
  getMenu(): Promise<MenuCategory[]>;
  getCafeMenu(): Promise<CafeMenu>;
}
