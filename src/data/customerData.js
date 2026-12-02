export const CUSTOMER_PROFILE = {
  name: 'Green Valley Traders',
  role: 'Verified Wholesale & Retail Buyer',
  email: 'orders@greenvalleytraders.in',
  phone: '+91 97010 77889',
  customerId: 'CUS-105',
  gstin: '29AABCU9603R1ZM',
  address: 'Main Road, Thottilpalam, Kozhikode, Kerala 673513',
};

export const CATEGORIES = [
  'All',
  'Plastic Products',
  'Steel & Aluminium Items',
  'Tarpaulins',
  'Electrical & Lighting',
  'General Household & Stationery',
];

export const WHOLESALE_PRODUCTS = [
  // Plastic Products
  {
    id: 'p1',
    sku: 'SKU-PL-101',
    name: 'Airtight Plastic Storage Containers (12 Pack)',
    category: 'Plastic Products',
    price: 1180,
    mrp: 1180,
    unit: '12 Pcs Box',
    moq: '1 Box',
    rating: 4.8,
    reviews: 94,
    description:
      'BPA-free food-grade stackable kitchen storage containers with snap-lock airtight lids.',
  },
  {
    id: 'p2',
    sku: 'SKU-PL-102',
    name: 'Heavy-Duty Plastic Bucket 20L (6 Pcs)',
    category: 'Plastic Products',
    price: 1320,
    mrp: 1320,
    unit: '6 Pcs Bundle',
    moq: '1 Bundle',
    rating: 4.7,
    reviews: 78,
    description:
      'Unbreakable virgin polymer 20-litre household utility buckets with reinforced steel handles.',
  },
  {
    id: 'p3',
    sku: 'SKU-PL-103',
    name: 'Clear Plastic Utility Sheet Roll (50m)',
    category: 'Plastic Products',
    price: 960,
    mrp: 960,
    unit: '50m Roll',
    moq: '1 Roll',
    rating: 4.6,
    reviews: 52,
    description:
      'Thick transparent waterproof polythene sheet roll for shelf lining, covering, and utility use.',
  },

  // Steel & Aluminium Items
  {
    id: 'p4',
    sku: 'SKU-SA-201',
    name: 'Stainless Steel Handi & Lid Set (6 Pcs)',
    category: 'Steel & Aluminium Items',
    price: 2250,
    mrp: 2250,
    unit: '6 Pcs Set',
    moq: '1 Set',
    rating: 4.9,
    reviews: 115,
    description:
      'Mirror-finish heavy-gauge stainless steel cooking handis with matching steel lids.',
  },
  {
    id: 'p5',
    sku: 'SKU-SA-202',
    name: 'Aluminium Commercial Patila Set (5 Pcs)',
    category: 'Steel & Aluminium Items',
    price: 2680,
    mrp: 2680,
    unit: '5 Pcs Set',
    moq: '1 Set',
    rating: 4.8,
    reviews: 84,
    description:
      'Thick-walled food-grade aluminium cooking vessels built for daily home and catering kitchens.',
  },
  {
    id: 'p6',
    sku: 'SKU-SA-203',
    name: 'Stainless Steel Plates & Bowls (24 Pcs)',
    category: 'Steel & Aluminium Items',
    price: 1890,
    mrp: 1890,
    unit: '24 Pcs Box',
    moq: '1 Box',
    rating: 4.7,
    reviews: 69,
    description:
      'Rust-resistant everyday stainless steel dinner plates and katori bowls in a retail/wholesale pack.',
  },

  // Tarpaulins
  {
    id: 'p7',
    sku: 'SKU-TP-301',
    name: 'Heavy-Duty HDPE Tarpaulin (18×24 ft)',
    category: 'Tarpaulins',
    price: 1750,
    mrp: 1750,
    unit: '1 Sheet',
    moq: '1 Sheet',
    rating: 4.9,
    reviews: 132,
    description:
      '200 GSM waterproof, UV-stabilized woven HDPE tarpaulin with reinforced rope hems and brass eyelets.',
  },
  {
    id: 'p8',
    sku: 'SKU-TP-302',
    name: 'Agricultural Monsoon Tarp (24×30 ft)',
    category: 'Tarpaulins',
    price: 2890,
    mrp: 2890,
    unit: '1 Sheet',
    moq: '1 Sheet',
    rating: 4.8,
    reviews: 91,
    description:
      'Extra-wide tear-resistant tarpaulin sheet ideal for crop protection, godowns, and truck loads.',
  },
  {
    id: 'p9',
    sku: 'SKU-TP-303',
    name: 'Multipurpose Covering Tarpaulin (12×15 ft)',
    category: 'Tarpaulins',
    price: 890,
    mrp: 890,
    unit: '1 Sheet',
    moq: '1 Sheet',
    rating: 4.7,
    reviews: 64,
    description:
      'All-weather laminated tarpaulin sheet for domestic roofing, backyard, and shopfront protection.',
  },

  // Electrical & Lighting
  {
    id: 'p10',
    sku: 'SKU-EL-401',
    name: 'Havells 9W LED Bulb (Box of 10)',
    category: 'Electrical & Lighting',
    price: 840,
    mrp: 840,
    unit: '10 Bulbs',
    moq: '1 Box',
    rating: 4.9,
    reviews: 148,
    description:
      'Havells 9W cool daylight B22 LED bulbs with surge protection and long operational life.',
  },
  {
    id: 'p11',
    sku: 'SKU-EL-402',
    name: 'EcoLink 12W LED Bulb (Box of 10)',
    category: 'Electrical & Lighting',
    price: 1090,
    mrp: 1090,
    unit: '10 Bulbs',
    moq: '1 Box',
    rating: 4.8,
    reviews: 106,
    description:
      'EcoLink 12W high-brightness energy-saving LED bulbs suitable for homes and retail shops.',
  },
  {
    id: 'p12',
    sku: 'SKU-EL-403',
    name: 'Crompton 18W LED Bulb (Pack of 6)',
    category: 'Electrical & Lighting',
    price: 1140,
    mrp: 1140,
    unit: '6 Bulbs',
    moq: '1 Pack',
    rating: 4.8,
    reviews: 82,
    description:
      'Crompton 18W high-lumen cool white LED bulbs for halls, warehouses, and outdoor porches.',
  },

  // General Household & Stationery
  {
    id: 'p13',
    sku: 'SKU-HS-501',
    name: 'Home Cleaning Brush & Broom Bundle (12 Pcs)',
    category: 'General Household & Stationery',
    price: 920,
    mrp: 920,
    unit: '12 Pcs Pack',
    moq: '1 Pack',
    rating: 4.7,
    reviews: 73,
    description:
      'Daily-use household floor scrubbers, soft brooms, and sink cleaning brushes.',
  },
  {
    id: 'p14',
    sku: 'SKU-HS-502',
    name: 'Long Notebooks & Ball Pen Carton (50 Sets)',
    category: 'General Household & Stationery',
    price: 1450,
    mrp: 1450,
    unit: '50 Sets',
    moq: '1 Carton',
    rating: 4.8,
    reviews: 88,
    description:
      '172-page ruled school/office notebooks paired with smooth-writing blue ballpoint pens.',
  },
  {
    id: 'p15',
    sku: 'SKU-HS-503',
    name: 'Household Utility Clips & Tape Box (24 Pcs)',
    category: 'General Household & Stationery',
    price: 680,
    mrp: 680,
    unit: '24 Pcs Box',
    moq: '1 Box',
    rating: 4.6,
    reviews: 59,
    description:
      'Everyday stationery adhesive tape rolls, heavy cloth clips, and utility hooks.',
  },
];

export const INITIAL_ORDERS = [
  {
    id: 'ORD-1050',
    customer: 'Green Valley Traders',
    phone: '+91 97010 77889',
    status: 'Pending',
    dateLabel: '01 Dec 2026',
    lineItems: [
      { name: 'Heavy-Duty HDPE Tarpaulin (18×24 ft)', qty: 2, total: 3500 },
      { name: 'Havells 9W LED Bulb (Box of 10)', qty: 3, total: 2520 },
    ],
    itemCount: 5,
    amount: 6020,
  },
  {
    id: 'ORD-1044',
    customer: 'Green Valley Traders',
    phone: '+91 97010 77889',
    status: 'Completed',
    dateLabel: '28 Nov 2026',
    lineItems: [
      { name: 'Stainless Steel Handi & Lid Set (6 Pcs)', qty: 1, total: 2250 },
      { name: 'Airtight Plastic Storage Containers (12 Pack)', qty: 2, total: 2360 },
    ],
    itemCount: 3,
    amount: 4610,
  },
];

export function formatInr(amount, decimals = false) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: decimals ? 2 : 0,
    maximumFractionDigits: decimals ? 2 : 0,
  }).format(num);
}

export function computeGstTotals(order) {
  const subtotal =
    (order.lineItems || []).reduce(
      (sum, item) => sum + (Number(item.total) || 0),
      0,
    ) ||
    Number(order.amount) ||
    0;
  const cgst = subtotal * 0.09;
  const sgst = subtotal * 0.09;
  const totalGst = cgst + sgst;
  const netTotal = subtotal + totalGst;
  return { subtotal, cgst, sgst, totalGst, netTotal };
}
