// Facts and copy taken from the live curricommercial.com (reviewed 2026-12-08).
// Keep everything editable here so pages stay thin.

export const business = {
  name: 'Curri Commercial',
  legalLine: 'Realty World Curri Commercial, a division of Curri Properties',
  tagline: 'Building Value in Partnership',
  phone: '(321) 956-5006',
  phoneHref: 'tel:+13219565006',
  email: 'info@curricommercial.com',
  address: {
    street: '1097 S Patrick Dr',
    city: 'Satellite Beach',
    state: 'FL',
    zip: '32937',
  },
  social: {
    facebook: 'https://www.facebook.com/Curri-Commercial-114007207134039',
    instagram: 'https://www.instagram.com/curricommercial/',
    linkedin: 'https://www.linkedin.com/company/curricommercial/',
  },
  sister: { name: 'Curri Properties', url: 'https://www.curriproperties.com' },
  // Hot-linked from the live WordPress site for now; download into /public before launch.
  logo: '/img/cc-logo-900.png',
};

// ---------------------------------------------------------------------------
// IDX Broker
// Listings search/detail pages are served by IDX Broker on the subdomain and
// wrapped in our header/footer via /idx-wrapper/ (see README "IDX Broker").
// ---------------------------------------------------------------------------
export const idx = {
  host: 'https://listings.curricommercial.com',
  // Widget ids in use on the live site today.
  widgets: {
    homeSaleSlideshow: 46164,
    homeLeaseSlideshow: 52346,
    saleShowcase: 46702,
    leaseShowcase: 46700,
    landShowcase: 46703,
    officeSaleShowcase: 49786,
    melbourneShowcase: 52055,
    soldPendingCarousel: 52253,
  },
};

export const idxUrl = (path: string) => `${idx.host}${path}`;

type Category = { slug: string; label: string; title: string; idxPath: string };

// Saved-link paths below are the ones the live site links to. Categories
// without a known saved link fall back to the all-results page until we map them.
export const saleCategories: Category[] = [
  { slug: 'commercial-for-sale', label: 'All Commercial', title: 'All Commercial Properties for Sale', idxPath: '/i/commercial-for-sale' },
  { slug: 'income-opportunity-for-sale', label: 'Income', title: 'Income Opportunities for Sale', idxPath: '/idx/results/listings' },
  { slug: 'office-properties-for-sale', label: 'Office', title: 'Office Properties for Sale', idxPath: '/idx/results/listings' },
  { slug: 'lots-and-land-for-sale', label: 'Land', title: 'Lots and Land for Sale', idxPath: '/idx/results/listings' },
  { slug: 'industrial-properties-for-sale', label: 'Industrial', title: 'Industrial Properties for Sale', idxPath: '/idx/results/listings' },
  { slug: 'restaurants-and-hotels-for-sale', label: 'Hospitality', title: 'Restaurants and Hotels for Sale', idxPath: '/idx/results/listings' },
  { slug: 'retail-for-sale', label: 'Retail', title: 'Retail Properties for Sale', idxPath: '/idx/results/listings' },
  { slug: 'healthcare-properties-for-sale', label: 'Healthcare', title: 'Hospitals and Dr. Offices for Sale', idxPath: '/idx/results/listings' },
  { slug: 'multi-family-for-sale', label: 'Multi-Family', title: 'Multi-Family for Sale', idxPath: '/idx/results/listings' },
  { slug: 'shopping-centers-for-sale', label: 'Shopping Center', title: 'Shopping Center Properties for Sale', idxPath: '/idx/results/listings' },
  { slug: 'flex-space-for-sale', label: 'Flex Space', title: 'Flex Space for Sale', idxPath: '/idx/results/listings' },
];

export const leaseCategories: Category[] = [
  { slug: 'all', label: 'All Commercial', title: 'All Commercial for Lease', idxPath: '/i/commercial-for-lease' },
  { slug: 'retail', label: 'Retail', title: 'Retail Properties for Lease', idxPath: '/i/commercial-retail-for-lease' },
  { slug: 'office', label: 'Office', title: 'Office Properties for Lease', idxPath: '/i/commercial-office-for-lease' },
  { slug: 'industrial', label: 'Industrial', title: 'Industrial Properties for Lease', idxPath: '/i/commercial-industrial-for-lease' },
  { slug: 'hospitality', label: 'Hospitality', title: 'Restaurants and Hotels for Lease', idxPath: '/i/commercial-hospitality-for-lease' },
  { slug: 'business', label: 'Business', title: 'Business Properties for Lease', idxPath: '/i/commercial-business-for-lease' },
  { slug: 'healthcare', label: 'Healthcare', title: 'Healthcare Properties for Lease', idxPath: '/i/commercial-healthcare-for-lease' },
  { slug: 'shopping-center', label: 'Shopping Center', title: 'Shopping Centers for Lease', idxPath: '/i/shopping-center-business-for-lease' },
];

export const landCategories = [
  { label: 'All Lots and Land', title: 'All Lots and Land for Sale' },
  { label: 'Agricultural', title: 'Agricultural Land for Sale' },
  { label: 'Commercial', title: 'Commercial Land for Sale' },
  { label: 'Industrial', title: 'Industrial Land for Sale' },
  { label: 'Mixed Use', title: 'Mixed-Use Property for Sale' },
];

export const businessesForSaleUrl = idxUrl('/i/commercial-business-for-sale');

// ---------------------------------------------------------------------------
// Navigation (mirrors the live menu)
// ---------------------------------------------------------------------------
type NavItem = { label: string; href: string; children?: NavItem[] };

export const nav: NavItem[] = [
  {
    label: 'Search',
    href: '/properties-for-sale/',
    children: [
      { label: 'Properties for Sale', href: '/properties-for-sale/' },
      { label: 'Properties for Lease', href: '/properties-for-lease/' },
      { label: 'Lots and Land for Sale', href: '/lots-and-land-for-sale/' },
      { label: 'Businesses for Sale', href: businessesForSaleUrl },
    ],
  },
  {
    label: 'Services',
    href: '/sales/',
    children: [
      { label: 'Sales', href: '/sales/' },
      { label: 'Leasing', href: '/leasing/' },
      { label: 'Other Services', href: '/other-services/' },
      { label: 'List Your Property', href: '/list-with-curri-commercial/' },
      { label: 'Property Management', href: '/commercial-property-management/' },
    ],
  },
  {
    label: 'About',
    href: '/about-us/',
    children: [
      { label: 'About Us', href: '/about-us/' },
      { label: 'Our Story', href: '/our-story/' },
      { label: 'The Team', href: '/real-estate-advisors/' },
    ],
  },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact-us/' },
];

// ---------------------------------------------------------------------------
// Team
// ---------------------------------------------------------------------------
export type Agent = {
  slug: string;
  name: string;
  role: string;
  phone?: string;
  photo: string;
  bio: string[];
};

export const agents: Agent[] = [
  {
    slug: 'john-curri',
    name: 'John Curri',
    role: 'CEO / Owner',
    photo: '/img/john-curri.jpg',
    bio: [
      'John Curri is CEO/Owner of Curri Commercial, a division of Curri Properties, a Brevard County top-producing Realtor, and Property Manager of Rent in Brevard, a subsidiary of Curri Properties.',
      'In 1998 John started a cell phone repair and accessory business that grew to 156 stores in 38 states within 4.5 years. After selling it in 2003 he began buying and selling residential properties, then opened Rent in Brevard to serve investment clients buying single and multi-family properties.',
      'John focuses on the basics every business relies on: community involvement and building lifelong relationships. Outside of work he is an ATV off-road enthusiast, an avid RVer, and enjoys water sports, golf and tennis.',
    ],
  },
  {
    slug: 'gene-artusa',
    name: 'Gene Artusa',
    role: 'Senior Associate',
    photo: '/img/gene-artusa.jpg',
    phone: '321-720-5053',
    bio: [
      'Gene Artusa is originally from the Hudson Valley region of New York, where he owned and operated a large facilities maintenance business employing 500 people in 3 states for over 25 years.',
      'Over the past 25 years as a Brevard County Realtor his knowledge of the area has produced a multitude of sales and listings. Gene joined Curri Properties in 2017 and transitioned to Curri Commercial.',
      'Gene holds a Community Association Management (CAM) license and is a Certified Professional Manager (CPM). In his free time he enjoys fishing and family time.',
    ],
  },
  {
    slug: 'david-zima',
    name: 'David Zima',
    role: 'Real Estate Advisor',
    photo: '/img/david-zima.jpg',
    bio: [
      'David Zima is a residential and commercial real estate advisor with Curri Properties, drawing on years of business and technology experience across healthcare, financial services, real estate development, hospitality and restaurant groups.',
      'He looks at each transaction as part of a bigger picture: how it affects financial outcomes, business goals and long-term plans. Based in Melbourne Beach, David is committed to a long-term, value-first approach.',
    ],
  },
];

// ---------------------------------------------------------------------------
// Service areas. Each has a /<slug>-commercial-real-estate/ page on the live site.
// ---------------------------------------------------------------------------
export const cities: { slug: string; name: string; showcaseWidget?: number; intro?: string }[] = [
  { slug: 'brevard-county', name: 'Brevard County' },
  { slug: 'cocoa', name: 'Cocoa' },
  { slug: 'rockledge', name: 'Rockledge' },
  { slug: 'merritt-island', name: 'Merritt Island' },
  { slug: 'suntree', name: 'Suntree' },
  { slug: 'viera', name: 'Viera' },
  { slug: 'palm-shores', name: 'Palm Shores' },
  {
    slug: 'melbourne',
    name: 'Melbourne',
    showcaseWidget: 52055,
    intro:
      "Melbourne's commercial market spans downtown retail, modern office near Melbourne Orlando International Airport, and industrial property in key development corridors, backed by an economy driven by aerospace, technology and healthcare.",
  },
  { slug: 'west-melbourne', name: 'West Melbourne' },
  { slug: 'grant-valkaria', name: 'Grant-Valkaria' },
  { slug: 'palm-bay', name: 'Palm Bay' },
  { slug: 'malabar', name: 'Malabar' },
  { slug: 'indialantic', name: 'Indialantic' },
  { slug: 'melbourne-beach', name: 'Melbourne Beach' },
  { slug: 'indian-harbour-beach', name: 'Indian Harbour Beach' },
  { slug: 'south-patrick-shores', name: 'South Patrick Shores' },
  { slug: 'cape-canaveral', name: 'Cape Canaveral' },
  { slug: 'cocoa-beach', name: 'Cocoa Beach' },
  { slug: 'satellite-beach', name: 'Satellite Beach' },
];

export const blogPosts = [
  { slug: '9-questions-to-ask-before-buying-florida-commercial-real-estate', title: '9 Questions to Ask Before Buying Florida Commercial Real Estate', date: '2022-10-05' },
  { slug: 'first-time-buying-a-commercial-property-avoid-these-common-mistakes', title: 'First Time Buying a Commercial Property? Avoid These Common Mistakes', date: '2022-10-05' },
  { slug: '6-reasons-you-need-a-commercial-real-estate-attorney', title: '6 Reasons You Need a Commercial Real Estate Attorney', date: '2022-09-07' },
  { slug: 'buying-commercial-real-estate-get-an-inspection', title: 'Buying Commercial Real Estate? Get an Inspection!', date: '2022-09-07' },
  { slug: 'heres-why-your-business-needs-a-new-commercial-property', title: "Here's Why Your Business Needs a New Commercial Property", date: '2022-08-02' },
];
