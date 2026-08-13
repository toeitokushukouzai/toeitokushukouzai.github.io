import { PRODUCTS } from "@/data/product";

export const SITE_URL = "https://www.toeitokushukouzai.com";
export const SITE_NAME = "東栄特殊鋼材株式会社";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: "東栄特殊鋼材",
  url: SITE_URL,
  logo: `${SITE_URL}/top.jpg`,
  image: `${SITE_URL}/top.jpg`,
  telephone: "+81-3-3654-2381",
  faxNumber: "+81-3-3674-5261",
  foundingDate: "1960-03",
  description:
    "特殊鋼を中心に非鉄、一般鋼材など、様々なブランドの多様な鋼種を取り扱う卸売・切断販売会社。",
  address: {
    "@type": "PostalAddress",
    streetAddress: "大杉3丁目15番13号",
    addressLocality: "江戸川区",
    addressRegion: "東京都",
    postalCode: "132-0022",
    addressCountry: "JP",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+81-3-3654-2381",
    faxNumber: "+81-3-3674-5261",
    contactType: "sales",
    areaServed: "JP",
    availableLanguage: "Japanese",
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "ja",
};

export type BreadcrumbItem = { name: string; path: string };

export const buildBreadcrumbSchema = (items: BreadcrumbItem[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
});

export const productCollectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/product/#collection`,
  name: "取り扱い製品",
  url: `${SITE_URL}/product`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: PRODUCTS.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.name,
        category: product.group,
        ...(product.shapes
          ? {
              additionalProperty: {
                "@type": "PropertyValue",
                name: "形状",
                value: product.shapes,
              },
            }
          : {}),
        description: product.grades.join("、"),
      },
    })),
  },
};
