import { cafeMenu } from "@/content/cafe-menu";
import { editorialPages } from "@/content/pages";
import { faqItems } from "@/content/faq";
import { galleryImages } from "@/content/gallery";
import { menuCategories } from "@/content/menu";
import type { ContentRepository } from "@/lib/content-repository";

export const localContentRepository: ContentRepository = {
  async getPage(slug) {
    return editorialPages.find((page) => page.slug === slug) ?? null;
  },
  async getPages() {
    return editorialPages;
  },
  async getFaq() {
    return faqItems;
  },
  async getGallery() {
    return galleryImages;
  },
  async getMenu() {
    return menuCategories;
  },
  async getCafeMenu() {
    return cafeMenu;
  },
};
