import { SERVICE_PAGES_PART1, type ServicePageData } from "./service-pages";
import { SERVICE_PAGES_PART2 } from "./service-pages-part2";

export type { ServicePageData };

export const ALL_SERVICE_PAGES: ServicePageData[] = [
  ...SERVICE_PAGES_PART1,
  ...SERVICE_PAGES_PART2,
];

export const SERVICE_SLUGS = ALL_SERVICE_PAGES.map((service) => service.slug);

export function getServicePageBySlug(slug: string): ServicePageData | undefined {
  return ALL_SERVICE_PAGES.find((service) => service.slug === slug);
}
