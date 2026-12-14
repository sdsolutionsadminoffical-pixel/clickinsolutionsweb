export type ProductFilterGroup = 'all' | 'devices' | 'sourcing';

export type BuyingChannel = 'B2B' | 'B2R' | 'B2C';

export type GradeCode = 'S1' | 'S2' | 'S3' | 'S4' | 'S5';

export interface ProductCategory {
  id: string;
  title: string;
  summary: string;
  channels: string;
  filterGroup: Exclude<ProductFilterGroup, 'all'>;
  spanClass: string;
}

export interface GradeCategoryInfo {
  code: GradeCode;
  label: string;
  physicalState: string;
  bestSuitedFor: string;
}

export const COMPANY_INFO = {
  name: 'Click In Solutions',
  owner: 'Debashis Mondal',
  salesEmail: 'compnay@clickinsolutions.sbs',
  careersEmail: 'career@clickinsolutions.sbs',
  udyamNumber: 'UDYAM-WB-18-0229765',
  addressLines: [
    '15B Mansatala Row, Kidderpore,',
    'Kolkata, West Bengal 700023, India',
  ],
  cityRegion: 'Kolkata, West Bengal, India',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=15B+Mansatala+Row%2C+Kidderpore%2C+Kolkata%2C+West+Bengal+700023',
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'smartphones',
    title: 'Smartphones',
    summary:
      'Wholesale smartphones and 4G/5G mobile phones for B2B, B2R and B2C buyers.',
    channels: 'B2B · B2R · B2C · 4G/5G Stock',
    filterGroup: 'devices',
    spanClass: 'lg:col-span-7',
  },
  {
    id: 'refurbished',
    title: 'Refurbished Devices',
    summary:
      'Refurbished 4G and 5G smartphones and laptops, with grade and condition confirmed at enquiry.',
    channels: '4G/5G Smartphones · Laptops · Lot Graded',
    filterGroup: 'devices',
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'computing',
    title: 'Laptops & iPads',
    summary:
      'Laptops, iPads and other computing devices for individual and business requirements.',
    channels: 'Business · Individual · Single & Bulk',
    filterGroup: 'devices',
    spanClass: 'lg:col-span-4',
  },
  {
    id: 'global',
    title: 'Global Products',
    summary:
      'Selected global products sourced for customers. Ask us about availability and specifications.',
    channels: 'Sourced on Request · Spec Verified',
    filterGroup: 'sourcing',
    spanClass: 'lg:col-span-4',
  },
  {
    id: 'preowned',
    title: 'Pre-owned & Box-to-Box',
    summary:
      'Pre-owned (Prexo) and box-to-box product options, subject to stock and condition.',
    channels: 'Prexo · Box-to-Box Lots',
    filterGroup: 'sourcing',
    spanClass: 'lg:col-span-4',
  },
  {
    id: 'parts',
    title: 'Spare Parts',
    summary:
      'Spare parts for mobile phones, laptops and Apple devices.',
    channels: 'Mobile Phones · Laptops · Apple Devices',
    filterGroup: 'sourcing',
    spanClass: 'lg:col-span-12',
  },
];

export const GRADE_CATEGORIES: GradeCategoryInfo[] = [
  {
    code: 'S1',
    label: 'Excellent',
    physicalState:
      'Like-new condition with virtually no scratches or dents; fully functional.',
    bestSuitedFor: 'Direct retail resale or personal use.',
  },
  {
    code: 'S2',
    label: 'Very Good',
    physicalState:
      'Minor signs of normal use (light micro-scratches); fully functional.',
    bestSuitedFor: 'Direct retail resale or personal use.',
  },
  {
    code: 'S3',
    label: 'Good',
    physicalState:
      'Visible cosmetic wear, scuffs, or small dents; core functions work.',
    bestSuitedFor: 'Shopkeepers and budget resale.',
  },
  {
    code: 'S4',
    label: 'Fair',
    physicalState:
      'Heavy body wear, noticeable scratches, or minor component issues (e.g., copy folder/display).',
    bestSuitedFor: 'Technicians and repair-based resale.',
  },
  {
    code: 'S5',
    label: 'Acceptable / Scrap',
    physicalState:
      'Significant cosmetic damage, cracked glass, or display spots/lines; requires refurbishment.',
    bestSuitedFor: 'Repair technicians and spare parts harvesting.',
  },
];

export const BUYING_CHANNELS: {
  id: BuyingChannel;
  title: string;
  description: string;
}[] = [
  {
    id: 'B2B',
    title: 'B2B Wholesale',
    description:
      'Volume sourcing and stock-lot enquiries for corporate buyers, distributors, and institutional procurement.',
  },
  {
    id: 'B2R',
    title: 'B2R Resellers',
    description:
      'Consistent mobile, laptop, iPad, and spare-part supply tailored for retail shops and regional resellers.',
  },
  {
    id: 'B2C',
    title: 'B2C Single Piece',
    description:
      'Direct single-device and spare-part enquiries for individual customers looking for verified pricing and availability.',
  },
];

export type MobileBrandFilter =
  | 'All'
  | 'Apple'
  | 'Samsung'
  | 'OPPO'
  | 'Realme'
  | 'Vivo';

export interface MobileShowcaseItem {
  id: string;
  brand: Exclude<MobileBrandFilter, 'All'>;
  title: string;
  modelsLine: string;
  networkMeta: string;
  description: string;
  imagePath: string;
  imageAlt: string;
}

export const MOBILE_SHOWCASE_ITEMS: MobileShowcaseItem[] = [
  {
    id: 'apple-classic',
    brand: 'Apple',
    title: 'iPhone X · XS · 11 · 12',
    modelsLine: 'Apple iPhone X, iPhone XS, iPhone 11, iPhone 12',
    networkMeta: 'Apple · 4G & 5G · S1–S5 Stock',
    description:
      'Popular Apple iPhone X, XS, 11, and 12 models available for wholesale lots, reseller supply, and single-unit enquiries.',
    imagePath: '/src/assets/images/iphone_x_xs_11_12_1797244470430.jpg',
    imageAlt:
      'Apple iPhone X, iPhone XS, iPhone 11, and iPhone 12 smartphones arranged side by side on a studio surface',
  },
  {
    id: 'apple-pro',
    brand: 'Apple',
    title: 'iPhone 13 Pro · 14 Pro · 15 Pro',
    modelsLine: 'Apple iPhone 13 Pro, iPhone 14 Pro, iPhone 15 Pro',
    networkMeta: 'Apple · 5G Pro Series · S1–S5 Stock',
    description:
      'Flagship triple-camera iPhone 13 Pro, 14 Pro, and 15 Pro stock options with condition and grading confirmed at enquiry.',
    imagePath: '/src/assets/images/iphone_13_14_15_pro_1797244469708.jpg',
    imageAlt:
      'Apple iPhone 13 Pro, iPhone 14 Pro, and iPhone 15 Pro smartphones in titanium, graphite, and slate blue finishes',
  },
  {
    id: 'samsung',
    brand: 'Samsung',
    title: 'Samsung 5G & 4G Mobiles',
    modelsLine: 'Samsung Galaxy 5G & 4G smartphones (4GB+ RAM options)',
    networkMeta: 'Samsung · 5G & 4G · B2B · B2R · B2C',
    description:
      'Wholesale and retail Samsung 5G and 4G smartphones across popular memory variants, new, refurbished, and Prexo lots.',
    imagePath: '/src/assets/images/samsung_4g_5g_mobiles_1797244470278.jpg',
    imageAlt:
      'Samsung 5G and 4G Galaxy smartphones displayed in phantom black and ice blue finishes',
  },
  {
    id: 'oppo',
    brand: 'OPPO',
    title: 'OPPO 5G & 4G Mobiles',
    modelsLine: 'OPPO 5G & 4G smartphones (4GB+ RAM options)',
    networkMeta: 'OPPO · 5G & 4G · B2B · B2R · B2C',
    description:
      'OPPO 5G and 4G smartphones stocked for regional resellers, wholesale buyers, and individual retail customers.',
    imagePath: '/src/assets/images/oppo_4g_5g_mobiles_1797244471315.jpg',
    imageAlt:
      'OPPO 5G and 4G smartphones in pearl white and emerald green finishes on a studio stone surface',
  },
  {
    id: 'realme',
    brand: 'Realme',
    title: 'Realme 4G & 5G Mobiles',
    modelsLine: 'Realme 4G & 5G smartphones',
    networkMeta: 'Realme · 4G & 5G · S1–S5 Stock',
    description:
      'Fast-moving Realme 4G and 5G smartphones in new, box-to-box, and graded refurbished options subject to stock.',
    imagePath: '/src/assets/images/realme_4g_5g_mobiles_1797244471368.jpg',
    imageAlt:
      'Realme 4G and 5G smartphones in midnight blue and brushed gold finishes',
  },
  {
    id: 'vivo',
    brand: 'Vivo',
    title: 'Vivo 5G & 4G Mobiles',
    modelsLine: 'Vivo 5G & 4G smartphones',
    networkMeta: 'Vivo · 5G & 4G · S1–S5 Stock',
    description:
      'Vivo 5G and 4G models available for single-piece buyers and bulk stock-lot procurement across Kolkata and India.',
    imagePath: '/src/assets/images/vivo_4g_5g_mobiles_1797244471624.jpg',
    imageAlt:
      'Vivo 5G and 4G smartphones in sapphire blue and obsidian black finishes',
  },
];

export type LaptopBrandFilter =
  | 'All'
  | 'Dell'
  | 'Lenovo'
  | 'HP'
  | 'Compaq'
  | 'Toshiba'
  | 'Asus'
  | 'Acer';

export interface LaptopShowcaseItem {
  id: string;
  brands: Exclude<LaptopBrandFilter, 'All'>[];
  title: string;
  modelsLine: string;
  specMeta: string;
  description: string;
  imagePath: string | null;
  imageAlt: string;
}

export const LAPTOP_SHOWCASE_ITEMS: LaptopShowcaseItem[] = [
  {
    id: 'dell',
    brands: ['Dell'],
    title: 'Dell Laptops',
    modelsLine: 'Dell Latitude, XPS & Inspiron laptops',
    specMeta: 'Dell · Business & Ultrabook · S1–S5 Stock',
    description:
      'New, refurbished, and wholesale Dell Latitude, Inspiron, and XPS laptops for enterprise teams, resellers, and individual buyers.',
    imagePath: '/src/assets/images/dell_laptops_studio_1797244656503.jpg',
    imageAlt:
      'Two Dell-style business and ultrabook laptops in brushed silver and carbon black finishes on a studio desk',
  },
  {
    id: 'lenovo',
    brands: ['Lenovo'],
    title: 'Lenovo Laptops',
    modelsLine: 'Lenovo ThinkPad & IdeaPad laptops',
    specMeta: 'Lenovo · ThinkPad & IdeaPad · S1–S5 Stock',
    description:
      'Durable Lenovo ThinkPad and slim IdeaPad series laptops supplied in bulk corporate lots and single-piece enquiries.',
    imagePath: null,
    imageAlt:
      'Lenovo ThinkPad and IdeaPad business laptops in matte black and storm gray finishes',
  },
  {
    id: 'hp-compaq',
    brands: ['HP', 'Compaq'],
    title: 'HP & Compaq Laptops',
    modelsLine: 'HP EliteBook, Pavilion & Compaq laptops',
    specMeta: 'HP · Compaq · Commercial & Classic · S1–S5 Stock',
    description:
      'HP EliteBook, ProBook, Pavilion, and Compaq notebooks available across graded refurbished and wholesale stock categories.',
    imagePath: '/src/assets/images/hp_compaq_laptops_studio_1797244657961.jpg',
    imageAlt:
      'Silver HP-style EliteBook ultrabook alongside a black Compaq-style notebook on a studio table',
  },
  {
    id: 'toshiba',
    brands: ['Toshiba'],
    title: 'Toshiba Laptops',
    modelsLine: 'Toshiba Dynabook, Satellite & Tecra laptops',
    specMeta: 'Toshiba · Dynabook & Satellite · S1–S5 Stock',
    description:
      'Toshiba Satellite, Tecra, and Dynabook laptops sourced for budget-friendly reseller lots and everyday computing.',
    imagePath: '/src/assets/images/toshiba_laptops_studio_1797244660004.jpg',
    imageAlt:
      'Two Toshiba Dynabook and Satellite style laptops in dark graphite and metallic blue-gray finishes',
  },
  {
    id: 'asus',
    brands: ['Asus'],
    title: 'Asus Laptops',
    modelsLine: 'Asus ZenBook, VivoBook & ExpertBook laptops',
    specMeta: 'Asus · ZenBook & VivoBook · S1–S5 Stock',
    description:
      'Sleek Asus ZenBook, VivoBook, and commercial ExpertBook laptops available for B2B, B2R, and individual retail buyers.',
    imagePath: '/src/assets/images/asus_laptops_studio_1797244660279.jpg',
    imageAlt:
      'Asus ZenBook in spun slate blue and silver VivoBook-style laptop on a stone studio surface',
  },
  {
    id: 'acer',
    brands: ['Acer'],
    title: 'Acer Laptops',
    modelsLine: 'Acer Aspire, Swift & TravelMate laptops',
    specMeta: 'Acer · Aspire & Swift · S1–S5 Stock',
    description:
      'Acer Aspire, Swift, and TravelMate laptops in multiple configurations, with grade and specifications confirmed at enquiry.',
    imagePath: '/src/assets/images/acer_laptops_studio_1797244660056.jpg',
    imageAlt:
      'Acer Aspire and Swift slim aluminum laptops in brushed steel gray and charcoal finishes',
  },
];

export interface SampleLotItem {
  id: string;
  title: string;
  meta: string;
  description: string;
  enquiryLabel: string;
  imagePath: string;
  imageAlt: string;
}

export const SAMPLE_LOT_ITEMS: SampleLotItem[] = [
  {
    id: 'vrp-partitioned-carton',
    title: 'Partitioned VRP & Prexo Cartons',
    meta: 'Prexo · VRP Wholesale · Bulk Dispatch',
    description:
      'Divided wholesale cartons organized with bubble-wrapped Prexo smartphones and sealed retail boxes for bulk B2B and reseller dispatches.',
    enquiryLabel: 'Partitioned Prexo / VRP wholesale carton lots',
    imagePath: '/assets/aistudio/flipkart-prexo-vrp-1000x1000__1__f15c24f9.jpeg',
    imageAlt:
      'Two partitioned wholesale cardboard cartons packed with bubble-wrapped Prexo devices and sealed smartphone boxes',
  },
  {
    id: 'qc-tagged-tray',
    title: 'QC-Tagged Multi-Brand Stock',
    meta: 'Samsung · Vivo · OPPO · Realme · Redmi',
    description:
      'Individually barcoded and QC-tagged multi-brand smartphones prepared for inspection, grading verification, and lot allocation.',
    enquiryLabel: 'QC-tagged multi-brand smartphone stock lots',
    imagePath:
      '/assets/aistudio/prod-20260901-1702023408064058018279944-jpg-1000x1000_74871926.jpg',
    imageAlt:
      'Tray of individually barcoded and QC-labeled Samsung, Vivo, OPPO, Realme, and Redmi smartphones',
  },
  {
    id: 'box-and-bundle-lot',
    title: 'Box-to-Box & Bubble-Wrapped Bundles',
    meta: 'Box-to-Box · Loose Bundles · B2R Supply',
    description:
      'Combined lots featuring original retail boxes alongside protective bubble-wrapped unit bundles across popular 4G and 5G models.',
    enquiryLabel: 'Box-to-box and bubble-wrapped smartphone bundle lots',
    imagePath:
      '/assets/aistudio/whatsapp-image-2022-12-17-at-1-04-13-pm-1000x1000_98e82859.jpeg',
    imageAlt:
      'Retail boxed smartphones including Samsung Galaxy, POCO, Redmi, Vivo, OPPO, and Realme alongside bubble-wrapped bundles',
  },
  {
    id: 'flipkart-prexo-cartons',
    title: 'Flipkart Prexo & VRP Box Lots',
    meta: 'Flipkart CLT Ecosystem · Box-to-Box Stock',
    description:
      'Sorted box-to-box Prexo smartphone units stacked on Flipkart-taped VRP cartons, ready for reseller and wholesale pickup.',
    enquiryLabel: 'Flipkart Prexo / VRP box-to-box smartphone stock',
    imagePath: '/assets/aistudio/flipkart-prexo-vrp-1000x1000_6211e4d3.jpeg',
    imageAlt:
      'Boxed Redmi, OPPO, Samsung Galaxy, and Motorola smartphones arranged atop Flipkart-taped VRP cartons',
  },
];



