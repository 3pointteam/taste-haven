export type StoreGalleryImage = {
  id: string;
  imageUrl: string;
  altText: string;
  caption: string | null;
};

export const DEFAULT_GALLERY_IMAGES: StoreGalleryImage[] = [
  { id: "default-menu", imageUrl: "/images/brand/card-menu.jpg", altText: "Taste Haven menu and food selection", caption: "A table for every gathering" },
  { id: "default-catering", imageUrl: "/images/brand/card-contact.jpg", altText: "Taste Haven catering spread", caption: "Catering made for sharing" },
  { id: "default-samosas", imageUrl: "/images/catering/samosa-platter.jpg", altText: "Freshly prepared samosas on a platter", caption: "Fresh from our kitchen" },
  { id: "default-skewers", imageUrl: "/images/catering/chicken-skewers.jpg", altText: "Grilled chicken and pepper skewers", caption: "A savoury favourite" },
  { id: "default-juice", imageUrl: "/images/catering/fresh-juice.jpg", altText: "Fresh fruit juice", caption: "Made fresh to share" },
  { id: "default-donuts", imageUrl: "/images/products/assorted-donuts.jpg", altText: "Assorted decorated doughnuts", caption: "A little something sweet" },
];