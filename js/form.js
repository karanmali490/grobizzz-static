/**
 * Grobizzz Multi-Step Form Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  const totalSteps = 8;
  let currentStep = 1;

  const form = document.getElementById('grobizzz-form');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const generateBtn = document.getElementById('generate-btn');
  const progressFill = document.getElementById('progress-fill');
  const currentStepDisplay = document.getElementById('current-step-display');
  const stepTitle = document.getElementById('step-title');
  const stepDesc = document.getElementById('step-desc');

  const stepMeta = {
    1: {
      title: 'Business Type & Details',
      desc: 'Select your business type first — the form and profile template will adapt to it.'
    },
    2: {
      title: 'Contact & Location',
      desc: 'How can customers reach you and where are you located?'
    },
    3: {
      title: 'Branding & Design',
      desc: 'Upload your logo and choose the colours that represent your brand.'
    },
    4: {
      title: 'Hero Section',
      desc: 'This is the first thing visitors see. Make it powerful.'
    },
    5: {
      title: 'Menu / Services',
      desc: 'What do you offer? Add the main categories of your business.'
    },
    6: {
      title: 'Gallery & Portfolio',
      desc: 'Upload photos and videos that showcase your space, food or products.'
    },
    7: {
      title: 'Ordering & Social Links',
      desc: 'Connect your delivery platforms and social media accounts.'
    },
    8: {
      title: 'Final Settings & Launch',
      desc: 'Choose your subdomain and launch your professional website.'
    }
  };

  // Business type → template + form behaviour
  const TYPE_CONFIG = {
    doctors: {
      label: 'Doctors',
      template: 'service',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'General · Dental · Skin · Child Care',
      namePh: 'e.g. Dr. Sharma Clinic',
      taglinePh: 'Healthcare you can trust',
      aboutPh: 'Tell patients about your practice, expertise and care...',
      offerLabel: 'Service categories',
      offerHelper: 'Add categories like Consultation, Treatments, Diagnostics...',
      featuredLabel: 'Featured services (optional)',
      featuredPh: 'e.g. General checkup, Dental cleaning, Skin treatment',
      featuredHint: 'List main medical services'
    },
    hotels: {
      label: 'Hotels',
      template: 'modern',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Luxury · Budget · Business',
      namePh: 'e.g. Grand Palace Hotel',
      taglinePh: 'Comfortable stay, memorable experience',
      aboutPh: 'Tell guests about your hotel, rooms and amenities...',
      offerLabel: 'Room / facility categories',
      offerHelper: 'Add categories like Rooms, Suites, Banquet...',
      featuredLabel: 'Featured offers (optional)',
      featuredPh: 'e.g. Deluxe Room, Family Suite, Conference Hall',
      featuredHint: 'Highlight rooms or packages'
    },
    resorts: {
      label: 'Resorts',
      template: 'modern',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Beach · Hill · Adventure',
      namePh: 'e.g. Green Valley Resort',
      taglinePh: 'Escape, relax, recharge',
      aboutPh: 'Tell guests about your resort and experiences...',
      offerLabel: 'Experience categories',
      offerHelper: 'Add categories like Stays, Activities, Dining...',
      featuredLabel: 'Featured packages (optional)',
      featuredPh: 'e.g. Weekend getaway, Couple package',
      featuredHint: 'Highlight stay packages'
    },
    'cafe-restaurant': {
      label: 'Cafe & Restaurant',
      template: 'restaurant',
      offerMode: 'menu',
      foodLinks: true,
      specialtyPh: 'Café · Lounge · Family Restaurant',
      namePh: 'e.g. Hyde-Out Cafe',
      taglinePh: 'A warm corner for long breakfasts & coffee',
      aboutPh: 'Tell customers about your cafe/restaurant, food and vibe...',
      offerLabel: 'Menu categories',
      offerHelper: 'Add categories like Breakfast, Pizza, Beverages...',
      featuredLabel: 'Featured menu items (optional)',
      featuredPh: 'e.g. English Breakfast, Cold Brew, Margherita Pizza',
      featuredHint: 'List popular dishes or drinks'
    },
    industry: {
      label: 'Industry',
      template: 'modern',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Manufacturing · Trading · Export',
      namePh: 'e.g. Apex Industries',
      taglinePh: 'Quality products, trusted delivery',
      aboutPh: 'Tell clients about your industry and capabilities...',
      offerLabel: 'Product / service categories',
      offerHelper: 'Add categories for what you manufacture or supply...',
      featuredLabel: 'Featured offerings (optional)',
      featuredPh: 'e.g. Main product lines',
      featuredHint: 'Highlight key products or services'
    },
    'home-decors': {
      label: 'Home Decors',
      template: 'modern',
      offerMode: 'products',
      foodLinks: false,
      specialtyPh: 'Furniture · Lighting · Soft furnishings',
      namePh: 'e.g. HomeStyle Decor',
      taglinePh: 'Beautiful spaces start here',
      aboutPh: 'Tell customers about your decor products and style...',
      offerLabel: 'Product categories',
      offerHelper: 'Add categories like Furniture, Lights, Curtains...',
      featuredLabel: 'Featured products (optional)',
      featuredPh: 'e.g. Sofa sets, Wall art, Lamps',
      featuredHint: 'Highlight best sellers'
    },
    jewellers: {
      label: 'Jewellers',
      template: 'modern',
      offerMode: 'products',
      foodLinks: false,
      specialtyPh: 'Gold · Diamond · Silver',
      namePh: 'e.g. Shree Jewellers',
      taglinePh: 'Timeless designs, trusted purity',
      aboutPh: 'Tell customers about your jewellery collections...',
      offerLabel: 'Collection categories',
      offerHelper: 'Add categories like Gold, Diamond, Bridal...',
      featuredLabel: 'Featured collections (optional)',
      featuredPh: 'e.g. Bridal sets, Daily wear, Gold chains',
      featuredHint: 'Highlight popular collections'
    },
    'cake-shops': {
      label: 'Cake Shops',
      template: 'restaurant',
      offerMode: 'menu',
      foodLinks: true,
      specialtyPh: 'Custom cakes · Pastries · Bakery',
      namePh: 'e.g. Sweet Slice Bakery',
      taglinePh: 'Fresh bakes for every celebration',
      aboutPh: 'Tell customers about your cakes and bakery...',
      offerLabel: 'Menu / product categories',
      offerHelper: 'Add categories like Cakes, Pastries, Cookies...',
      featuredLabel: 'Featured items (optional)',
      featuredPh: 'e.g. Chocolate truffle, Red velvet, Cupcakes',
      featuredHint: 'List popular cakes or items'
    },
    automobile: {
      label: 'Automobile',
      template: 'service',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Sales · Service · Spare parts',
      namePh: 'e.g. AutoCare Motors',
      taglinePh: 'Drive with confidence',
      aboutPh: 'Tell customers about your auto sales or service...',
      offerLabel: 'Service / product categories',
      offerHelper: 'Add categories like Service, Sales, Accessories...',
      featuredLabel: 'Featured services (optional)',
      featuredPh: 'e.g. Full service, Oil change, Body work',
      featuredHint: 'List main auto services'
    },
    agro: {
      label: 'Agro',
      template: 'modern',
      offerMode: 'products',
      foodLinks: false,
      specialtyPh: 'Seeds · Fertilizers · Equipment',
      namePh: 'e.g. GreenField Agro',
      taglinePh: 'Growing with farmers',
      aboutPh: 'Tell customers about your agro products and support...',
      offerLabel: 'Product categories',
      offerHelper: 'Add categories like Seeds, Fertilizers, Tools...',
      featuredLabel: 'Featured products (optional)',
      featuredPh: 'e.g. Hybrid seeds, Organic fertilizer',
      featuredHint: 'Highlight key agro products'
    },
    education: {
      label: 'Education',
      template: 'service',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'School · Coaching · Training',
      namePh: 'e.g. Bright Future Academy',
      taglinePh: 'Learning that shapes the future',
      aboutPh: 'Tell students and parents about your institute...',
      offerLabel: 'Course categories',
      offerHelper: 'Add categories like Courses, Batches, Programs...',
      featuredLabel: 'Featured courses (optional)',
      featuredPh: 'e.g. Class 10 Board, JEE Foundation, Spoken English',
      featuredHint: 'List popular courses'
    },
    'general-store': {
      label: 'General Store',
      template: 'modern',
      offerMode: 'products',
      foodLinks: false,
      specialtyPh: 'Grocery · Daily needs',
      namePh: 'e.g. City Mart',
      taglinePh: 'Everything you need, nearby',
      aboutPh: 'Tell customers about your store and products...',
      offerLabel: 'Product categories',
      offerHelper: 'Add categories like Grocery, Snacks, Household...',
      featuredLabel: 'Featured products (optional)',
      featuredPh: 'e.g. Daily essentials, Combo offers',
      featuredHint: 'Highlight popular items'
    },
    'salon-spa': {
      label: 'Salon & Spa',
      template: 'service',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Hair · Skin · Nails · Spa',
      namePh: 'e.g. Glow & Grace Salon',
      taglinePh: 'Look good, feel confident',
      aboutPh: 'Tell customers about your salon, stylists and services...',
      offerLabel: 'Service categories',
      offerHelper: 'Add categories like Hair, Skin, Nails, Spa...',
      featuredLabel: 'Featured services (optional)',
      featuredPh: 'e.g. Haircut ₹300, Facial ₹800, Hair Colour ₹1500',
      featuredHint: 'List popular services and prices'
    },
    transportation: {
      label: 'Transportation',
      template: 'service',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Taxi · Logistics · Fleet',
      namePh: 'e.g. CityRide Transport',
      taglinePh: 'On time. Every time.',
      aboutPh: 'Tell customers about your transport services...',
      offerLabel: 'Service categories',
      offerHelper: 'Add categories like Local, Outstation, Logistics...',
      featuredLabel: 'Featured services (optional)',
      featuredPh: 'e.g. Airport transfer, Tempo hire, Full truck',
      featuredHint: 'List main transport services'
    },
    'gym-fitness': {
      label: 'Gym & Fitness',
      template: 'service',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Gym · Yoga · CrossFit · Personal Training',
      namePh: 'e.g. PowerFit Gym',
      taglinePh: 'Train hard, live strong',
      aboutPh: 'Tell members about your gym, trainers, classes and facilities...',
      offerLabel: 'Membership / class categories',
      offerHelper: 'Add categories like Memberships, Classes, PT...',
      featuredLabel: 'Featured plans (optional)',
      featuredPh: 'e.g. Monthly membership, Zumba, Personal training',
      featuredHint: 'List memberships and popular classes',
    },
    'real-estate': {
      label: 'Real Estate',
      template: 'modern',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Residential · Commercial · Plots',
      namePh: 'e.g. Horizon Realty',
      taglinePh: 'Find your perfect property',
      aboutPh: 'Tell clients about your agency, areas and expertise...',
      offerLabel: 'Listing categories',
      offerHelper: 'Add categories like Sale, Rent, Commercial...',
      featuredLabel: 'Featured listings (optional)',
      featuredPh: 'e.g. 2BHK Jalna Road, Shop for rent',
      featuredHint: 'Highlight key properties',
    },
    'fashion-apparel': {
      label: 'Fashion & Apparel',
      template: 'modern',
      offerMode: 'products',
      foodLinks: false,
      specialtyPh: 'Men · Women · Kids · Ethnic',
      namePh: 'e.g. StyleHub Boutique',
      taglinePh: 'Fashion that fits you',
      aboutPh: 'Tell customers about your collections, brands and style...',
      offerLabel: 'Collection categories',
      offerHelper: 'Add categories like Kurtis, Western, Kids...',
      featuredLabel: 'Featured collections (optional)',
      featuredPh: 'e.g. Wedding collection, Summer wear',
      featuredHint: 'Highlight popular lines',
    },
    'pharmacy': {
      label: 'Pharmacy / Medical Store',
      template: 'modern',
      offerMode: 'products',
      foodLinks: false,
      specialtyPh: 'Medicines · Wellness · Home delivery',
      namePh: 'e.g. CarePlus Pharmacy',
      taglinePh: 'Trusted medicines, delivered',
      aboutPh: 'Tell customers about your store, delivery and care...',
      offerLabel: 'Product categories',
      offerHelper: 'Add categories like OTC, Wellness, Baby care...',
      featuredLabel: 'Featured services (optional)',
      featuredPh: 'e.g. Home delivery, 24x7, Prescription refill',
      featuredHint: 'Highlight delivery and key services',
    },
    'pet-care': {
      label: 'Pet Care / Veterinary',
      template: 'service',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Clinic · Grooming · Pet products',
      namePh: 'e.g. Happy Paws Clinic',
      taglinePh: 'Care your pets deserve',
      aboutPh: 'Tell pet parents about your clinic, doctors and services...',
      offerLabel: 'Service categories',
      offerHelper: 'Add categories like Vaccination, Grooming, Surgery...',
      featuredLabel: 'Featured services (optional)',
      featuredPh: 'e.g. Vaccination, Full grooming, Pet boarding',
      featuredHint: 'List main pet services',
    },
    'electronics-mobile': {
      label: 'Electronics & Mobile',
      template: 'modern',
      offerMode: 'products',
      foodLinks: false,
      specialtyPh: 'Mobiles · Gadgets · Repairs',
      namePh: 'e.g. TechWorld Store',
      taglinePh: 'Gadgets & expert repairs',
      aboutPh: 'Tell customers about products, brands and repair services...',
      offerLabel: 'Product / service categories',
      offerHelper: 'Add categories like Mobiles, Accessories, Repair...',
      featuredLabel: 'Featured offers (optional)',
      featuredPh: 'e.g. Screen replacement, Latest smartphones',
      featuredHint: 'Highlight products or repairs',
    },
    'travel-agency': {
      label: 'Travel Agency',
      template: 'modern',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Domestic · International · Visa',
      namePh: 'e.g. Wanderlust Travels',
      taglinePh: 'Your journey, planned right',
      aboutPh: 'Tell travellers about packages, tours and support...',
      offerLabel: 'Package categories',
      offerHelper: 'Add categories like Honeymoon, Group tours, Visa...',
      featuredLabel: 'Featured packages (optional)',
      featuredPh: 'e.g. Goa weekend, Europe group tour',
      featuredHint: 'Highlight popular packages',
    },
    'event-wedding': {
      label: 'Event / Wedding Planners',
      template: 'service',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Weddings · Corporate · Birthday',
      namePh: 'e.g. Royal Events Co.',
      taglinePh: 'Moments planned to perfection',
      aboutPh: 'Tell clients about your planning style, venues and team...',
      offerLabel: 'Package categories',
      offerHelper: 'Add categories like Wedding, Engagement, Corporate...',
      featuredLabel: 'Featured packages (optional)',
      featuredPh: 'e.g. Destination wedding, Corporate meet',
      featuredHint: 'List signature packages',
    },
    'photography': {
      label: 'Photography Studio',
      template: 'modern',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Wedding · Portrait · Product',
      namePh: 'e.g. LensCraft Studio',
      taglinePh: 'Stories captured in frames',
      aboutPh: 'Tell clients about your style, packages and portfolio...',
      offerLabel: 'Service categories',
      offerHelper: 'Add categories like Wedding, Pre-wedding, Studio...',
      featuredLabel: 'Featured packages (optional)',
      featuredPh: 'e.g. Wedding full day, Portfolio shoot',
      featuredHint: 'Highlight photography packages',
    },
    'legal-services': {
      label: 'Legal Services',
      template: 'service',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Civil · Criminal · Corporate',
      namePh: 'e.g. Adv. Mehta & Associates',
      taglinePh: 'Clear advice, trusted counsel',
      aboutPh: 'Tell clients about your practice areas and experience...',
      offerLabel: 'Service categories',
      offerHelper: 'Add categories like Consultation, Documentation, Court...',
      featuredLabel: 'Featured services (optional)',
      featuredPh: 'e.g. Property law, Family consultation',
      featuredHint: 'List main legal services',
    },
    'construction': {
      label: 'Construction / Contractors',
      template: 'modern',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Residential · Commercial · Renovation',
      namePh: 'e.g. BuildRight Contractors',
      taglinePh: 'Quality builds, on time',
      aboutPh: 'Tell clients about projects, materials and experience...',
      offerLabel: 'Service categories',
      offerHelper: 'Add categories like Construction, Interiors, Renovation...',
      featuredLabel: 'Featured projects (optional)',
      featuredPh: 'e.g. Villa construction, Office interiors',
      featuredHint: 'Highlight key project types',
    },
    'laundry': {
      label: 'Laundry & Dry Clean',
      template: 'service',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Wash · Dry clean · Pickup',
      namePh: 'e.g. FreshFold Laundry',
      taglinePh: 'Fresh clothes, doorstep service',
      aboutPh: 'Tell customers about services, turnaround and pickup...',
      offerLabel: 'Service categories',
      offerHelper: 'Add categories like Wash & fold, Dry clean, Ironing...',
      featuredLabel: 'Featured services (optional)',
      featuredPh: 'e.g. Express dry clean, Monthly plan',
      featuredHint: 'List main laundry services',
    },
    'florist': {
      label: 'Florist / Flower Shop',
      template: 'modern',
      offerMode: 'products',
      foodLinks: false,
      specialtyPh: 'Bouquets · Decoration · Events',
      namePh: 'e.g. Bloom & Petal',
      taglinePh: 'Fresh flowers for every moment',
      aboutPh: 'Tell customers about arrangements, delivery and occasions...',
      offerLabel: 'Product categories',
      offerHelper: 'Add categories like Bouquets, Garlands, Decor...',
      featuredLabel: 'Featured items (optional)',
      featuredPh: 'e.g. Rose bouquet, Wedding stage decor',
      featuredHint: 'Highlight popular products',
    },
    'tailor-boutique': {
      label: 'Tailor / Boutique',
      template: 'service',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Custom stitch · Alterations · Design',
      namePh: 'e.g. StitchPerfect Boutique',
      taglinePh: 'Tailored to your style',
      aboutPh: 'Tell customers about stitching, fabrics and designs...',
      offerLabel: 'Service categories',
      offerHelper: 'Add categories like Custom wear, Alterations, Embroidery...',
      featuredLabel: 'Featured services (optional)',
      featuredPh: 'e.g. Bridal lehenga, Men suits',
      featuredHint: 'List popular services',
    },
    'coaching-tuition': {
      label: 'Coaching / Tuition',
      template: 'service',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Board · Competitive · Spoken English',
      namePh: 'e.g. BrightMind Coaching',
      taglinePh: 'Learn better, score higher',
      aboutPh: 'Tell parents and students about courses, faculty and results...',
      offerLabel: 'Course categories',
      offerHelper: 'Add categories like Class 10, JEE, Spoken English...',
      featuredLabel: 'Featured courses (optional)',
      featuredPh: 'e.g. NEET batch, Board crash course',
      featuredHint: 'List main courses',
    },
    'hardware-tools': {
      label: 'Hardware & Tools',
      template: 'modern',
      offerMode: 'products',
      foodLinks: false,
      specialtyPh: 'Tools · Electrical · Bulk supply',
      namePh: 'e.g. StrongFix Hardware',
      taglinePh: 'Tools & materials you can trust',
      aboutPh: 'Tell customers about products, brands and supply...',
      offerLabel: 'Product categories',
      offerHelper: 'Add categories like Tools, Paints, Plumbing...',
      featuredLabel: 'Featured products (optional)',
      featuredPh: 'e.g. Power tools, Pipe fittings',
      featuredHint: 'Highlight key product lines',
    },
    'furniture-store': {
      label: 'Furniture Store',
      template: 'modern',
      offerMode: 'products',
      foodLinks: false,
      specialtyPh: 'Sofas · Beds · Custom furniture',
      namePh: 'e.g. ComfortCraft Furniture',
      taglinePh: 'Furniture for every home',
      aboutPh: 'Tell customers about designs, materials and customization...',
      offerLabel: 'Product categories',
      offerHelper: 'Add categories like Living room, Bedroom, Office...',
      featuredLabel: 'Featured products (optional)',
      featuredPh: 'e.g. Modular kitchen, King bed',
      featuredHint: 'Highlight popular furniture',
    },
    'beauty-cosmetics': {
      label: 'Beauty / Cosmetics',
      template: 'modern',
      offerMode: 'products',
      foodLinks: false,
      specialtyPh: 'Skincare · Makeup · Online + Offline',
      namePh: 'e.g. GlowMart Cosmetics',
      taglinePh: 'Beauty essentials for every day',
      aboutPh: 'Tell customers about brands, products and offers...',
      offerLabel: 'Product categories',
      offerHelper: 'Add categories like Skincare, Makeup, Haircare...',
      featuredLabel: 'Featured products (optional)',
      featuredPh: 'e.g. Vitamin C serum, Bridal kit',
      featuredHint: 'Highlight bestsellers',
    },
    'bookstore': {
      label: 'Bookstore / Stationery',
      template: 'modern',
      offerMode: 'products',
      foodLinks: false,
      specialtyPh: 'Books · School · Office supplies',
      namePh: 'e.g. PageTurner Books',
      taglinePh: 'Books & supplies for every need',
      aboutPh: 'Tell customers about your collection and location...',
      offerLabel: 'Product categories',
      offerHelper: 'Add categories like Textbooks, Novels, Stationery...',
      featuredLabel: 'Featured items (optional)',
      featuredPh: 'e.g. Competitive exam books, Art supplies',
      featuredHint: 'Highlight popular products',
    },
    'logistics-courier': {
      label: 'Logistics / Courier',
      template: 'service',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Shipping · Tracking · Fleet',
      namePh: 'e.g. SwiftMove Logistics',
      taglinePh: 'Delivered safe, on time',
      aboutPh: 'Tell clients about shipping, coverage and tracking...',
      offerLabel: 'Service categories',
      offerHelper: 'Add categories like Domestic, Express, Bulk...',
      featuredLabel: 'Featured services (optional)',
      featuredPh: 'e.g. Same-day delivery, COD support',
      featuredHint: 'List main logistics services',
    },

    other: {
      label: 'Other',
      template: 'modern',
      offerMode: 'services',
      foodLinks: false,
      specialtyPh: 'Describe your specialty',
      namePh: 'e.g. Your Business Name',
      taglinePh: 'Your short tagline',
      aboutPh: 'Tell customers about your business...',
      offerLabel: 'Service / product categories',
      offerHelper: 'Add categories that fit your business...',
      featuredLabel: 'Featured items (optional)',
      featuredPh: 'e.g. Main services or products',
      featuredHint: 'List what you want to highlight'
    },

  };

  let selectedType = null;
  let editingId = null;
  let editingSlug = null;
  let editingStatus = 'draft';

  function applyTypeConfig(typeKey) {
    if (editingId || document.body.classList.contains('edit-mode-locked')) {
      // template / business type locked in edit mode
      return;
    }
    const cfg = TYPE_CONFIG[typeKey];
    if (!cfg) {
      console.warn('Unknown business type:', typeKey);
      return;
    }
    selectedType = typeKey;

    document.getElementById('field-category').value = typeKey;
    document.getElementById('field-template').value = cfg.template;

    document.querySelectorAll('.biz-type-card').forEach(c => {
      c.classList.toggle('selected', c.dataset.type === typeKey);
    });

    document.querySelectorAll('.type-dependent').forEach(el => { el.hidden = false; });
    const bannerWrap = document.getElementById('block-after-type');
    const banner = document.getElementById('selected-type-banner');
    if (bannerWrap) bannerWrap.hidden = false;
    if (banner) {
      banner.textContent = 'Selected: ' + cfg.label + '  →  Template: ' + cfg.template;
    }

    const err = document.getElementById('biz-type-error');
    if (err) err.hidden = true;

    // Placeholders
    const nameEl = document.getElementById('field-business-name');
    const specEl = document.getElementById('field-specialty');
    const tagEl = document.getElementById('field-tagline');
    const aboutEl = document.getElementById('field-about');
    if (nameEl) { nameEl.placeholder = cfg.namePh; nameEl.required = true; }
    if (specEl) specEl.placeholder = cfg.specialtyPh;
    if (tagEl) { tagEl.placeholder = cfg.taglinePh; tagEl.required = true; }
    if (aboutEl) { aboutEl.placeholder = cfg.aboutPh; aboutEl.required = true; }

    // Step 5 labels
    const offerLabel = document.getElementById('offer-label');
    const offerHelper = document.getElementById('offer-helper');
    const featuredLabel = document.getElementById('featured-label');
    const featured = document.getElementById('field-featured');
    const featuredHint = document.getElementById('featured-hint');
    if (offerLabel) offerLabel.textContent = cfg.offerLabel;
    if (offerHelper) offerHelper.textContent = cfg.offerHelper;
    if (featuredLabel) featuredLabel.textContent = cfg.featuredLabel;
    if (featured) featured.placeholder = cfg.featuredPh;
    if (featuredHint) featuredHint.textContent = cfg.featuredHint;

    // Food links (Zomato / Swiggy)
    document.querySelectorAll('.field-food-only').forEach(el => {
      el.style.display = cfg.foodLinks ? '' : 'none';
    });

    // Show only matching mode blocks (menu / services / products)
    document.querySelectorAll('.field-mode-menu').forEach(el => {
      el.hidden = cfg.offerMode !== 'menu';
    });
    document.querySelectorAll('.field-mode-services').forEach(el => {
      el.hidden = cfg.offerMode !== 'services';
    });
    document.querySelectorAll('.field-mode-products').forEach(el => {
      el.hidden = cfg.offerMode !== 'products';
    });

    // Step 4 labels
    const s4hint = document.getElementById('step4-type-hint');
    const s5hint = document.getElementById('step5-type-hint');
    if (s4hint) s4hint.textContent = 'Business type: ' + cfg.label + ' · Template: ' + cfg.template;
    if (s5hint) s5hint.textContent = 'Business type: ' + cfg.label + ' · Filling as: ' + (cfg.offerMode === 'menu' ? 'Menu' : cfg.offerMode === 'products' ? 'Products' : 'Services');

    const s4cover = document.getElementById('step4-cover-label');
    const s4coverHelp = document.getElementById('step4-cover-help');
    const s4head = document.getElementById('step4-headline-label');
    const s4headHint = document.getElementById('step4-headline-hint');
    const s4sub = document.getElementById('step4-sub-label');
    const heroHead = document.getElementById('field-hero-headline');
    const heroSub = document.getElementById('field-hero-sub');

    if (cfg.offerMode === 'menu') {
      if (s4cover) s4cover.textContent = 'Restaurant / Cafe cover photo';
      if (s4coverHelp) s4coverHelp.textContent = 'Food, interior or ambience photo for the top banner';
      if (s4head) s4head.textContent = 'Headline (on banner)';
      if (s4headHint) s4headHint.textContent = 'Usually your cafe / restaurant name';
      if (s4sub) s4sub.textContent = 'Tagline under the name';
      if (heroHead) heroHead.placeholder = cfg.namePh || 'e.g. Hyde-Out Cafe';
      if (heroSub) heroSub.placeholder = cfg.taglinePh || 'A warm corner for breakfast & coffee';
      stepMeta[4] = { title: 'Cover & Hero', desc: 'Banner photo and buttons for your restaurant profile.' };
      stepMeta[5] = { title: 'Menu', desc: 'Add menu categories and featured dishes.' };
      updateSidebarLabel(5, 'Menu', 'Dishes & categories');
      updateSidebarLabel(4, 'Cover & Hero', 'Banner & buttons');
    } else if (cfg.offerMode === 'products') {
      if (s4cover) s4cover.textContent = 'Shop / brand cover photo';
      if (s4coverHelp) s4coverHelp.textContent = 'Store, products or brand image for the top banner';
      if (s4head) s4head.textContent = 'Headline (on banner)';
      if (s4headHint) s4headHint.textContent = 'Usually your shop / brand name';
      if (s4sub) s4sub.textContent = 'Tagline under the name';
      if (heroHead) heroHead.placeholder = cfg.namePh || 'Your business name';
      if (heroSub) heroSub.placeholder = cfg.taglinePh || 'Your short tagline';
      stepMeta[4] = { title: 'Cover & Hero', desc: 'Banner photo and contact buttons for your shop.' };
      stepMeta[5] = { title: 'Products', desc: 'Add product categories and featured products.' };
      updateSidebarLabel(5, 'Products', 'Catalogue');
      updateSidebarLabel(4, 'Cover & Hero', 'Banner & buttons');
    } else {
      if (s4cover) s4cover.textContent = 'Professional cover / clinic photo';
      if (s4coverHelp) s4coverHelp.textContent = 'Clinic, team or workspace photo for the top banner';
      if (s4head) s4head.textContent = 'Headline (on banner)';
      if (s4headHint) s4headHint.textContent = 'Usually doctor / business name';
      if (s4sub) s4sub.textContent = 'Qualification or tagline';
      if (heroHead) heroHead.placeholder = cfg.namePh || 'e.g. Dr. Sharma Clinic';
      if (heroSub) heroSub.placeholder = cfg.taglinePh || 'Healthcare you can trust';
      stepMeta[4] = { title: 'Cover & Hero', desc: 'Banner photo and enquiry / appointment buttons.' };
      stepMeta[5] = { title: 'Services', desc: 'Add service categories and featured services.' };
      updateSidebarLabel(5, 'Services', 'What you offer');
      updateSidebarLabel(4, 'Cover & Hero', 'Banner & buttons');
    }

    if (cfg.foodLinks) {
      stepMeta[7] = { title: 'Ordering & Social Links', desc: 'Connect Zomato, Swiggy and social accounts.' };
      updateSidebarLabel(7, 'Ordering & Social', 'Zomato, Swiggy, social');
    } else {
      stepMeta[7] = { title: 'Social & External Links', desc: 'Connect Instagram, Facebook and other links.' };
      updateSidebarLabel(7, 'Social Links', 'Instagram, Facebook…');
    }

    // Refresh title if user is currently on step 4 or 5
    if (typeof currentStep !== 'undefined' && stepMeta[currentStep]) {
      if (stepTitle) stepTitle.textContent = stepMeta[currentStep].title;
      if (stepDesc) stepDesc.textContent = stepMeta[currentStep].desc;
    }
  }

  function updateSidebarLabel(stepNum, strongText, spanText) {
    const item = document.querySelector('.step-item[data-step="' + stepNum + '"]');
    if (!item) return;
    const strong = item.querySelector('strong');
    const span = item.querySelector('.step-info span');
    if (strong) strong.textContent = strongText;
    if (span) span.textContent = spanText;
  }



  // About word count 80–100
  function countWords(text) {
    return String(text || '').trim().split(/\s+/).filter(Boolean).length;
  }
  function updateAboutWordCount() {
    var ta = document.getElementById('field-about');
    var el = document.getElementById('about-word-count');
    if (!ta || !el) return countWords(ta && ta.value);
    var n = countWords(ta.value);
    el.textContent = n + ' / 100 words';
    el.classList.remove('ok', 'warn', 'bad');
    if (n === 0) { /* neutral */ }
    else if (n >= 80 && n <= 100) el.classList.add('ok');
    else if (n > 100) el.classList.add('bad');
    else el.classList.add('warn');
    return n;
  }
  var aboutTa = document.getElementById('field-about');
  if (aboutTa) {
    aboutTa.addEventListener('input', updateAboutWordCount);
    updateAboutWordCount();
  }

  // Colour palette selection (Color Hunt style)
  function applyPalette(card) {
    if (!card) return;
    var grid = document.getElementById('palette-grid');
    if (grid) {
      grid.querySelectorAll('.palette-card').forEach(function (c) { c.classList.remove('selected'); });
    }
    card.classList.add('selected');
    var p = card.getAttribute('data-p');
    var s = card.getAttribute('data-s');
    var a = card.getAttribute('data-a');
    var h = card.getAttribute('data-h');
    var elP = document.getElementById('color_primary');
    var elS = document.getElementById('color_secondary');
    var elA = document.getElementById('color_accent');
    var elH = document.getElementById('color_highlight');
    if (elP) elP.value = p || '';
    if (elS) elS.value = s || '';
    if (elA) elA.value = a || '';
    if (elH) elH.value = h || '';
  }
  var paletteGrid = document.getElementById('palette-grid');
  if (paletteGrid) {
    paletteGrid.addEventListener('click', function (e) {
      var card = e.target.closest('.palette-card');
      if (!card) return;
      e.preventDefault();
      e.stopPropagation();
      applyPalette(card);
    });
  }


  // ---------- Business type search / filter ----------
  
  // ---------- Business type search (keywords only) ----------
  function filterBizTypes(query) {
    var q = String(query || '').trim().toLowerCase();
    var grid = document.getElementById('biz-type-grid');
    var empty = document.getElementById('biz-type-search-empty');
    var clearBtn = document.getElementById('biz-type-search-clear');
    if (!grid) return;
    if (clearBtn) clearBtn.hidden = !q;

    var cards = grid.querySelectorAll('.biz-type-card');
    var otherCard = grid.querySelector('.biz-type-card[data-type="other"]');
    var shown = 0;

    cards.forEach(function (card) {
      var type = card.getAttribute('data-type') || '';
      // "Other" handled separately when searching
      if (type === 'other') {
        card.classList.add('biz-type-hidden');
        return;
      }
      if (!q) {
        card.classList.remove('biz-type-hidden');
        shown++;
        return;
      }
      // KEYWORDS ONLY (not card title)
      var kw = (card.getAttribute('data-keywords') || '').toLowerCase();
      var slug = type.toLowerCase().replace(/-/g, ' ');
      var hay = (kw + ' ' + slug).trim();
      var words = q.split(/\s+/).filter(Boolean);
      var ok = words.every(function (w) { return hay.indexOf(w) !== -1; });
      if (!ok && hay.indexOf(q) !== -1) ok = true;
      card.classList.toggle('biz-type-hidden', !ok);
      if (ok) shown++;
    });

    // If search active and nothing matched → show Other
    if (q && shown === 0) {
      if (otherCard) {
        otherCard.classList.remove('biz-type-hidden');
        shown = 1;
      }
      if (empty) {
        empty.hidden = false;
        empty.textContent = 'No exact match. Choose “Other” or try another keyword.';
      }
    } else {
      if (empty) empty.hidden = true;
      // When no search, hide Other (or show at end lightly)
      if (!q && otherCard) {
        otherCard.classList.remove('biz-type-hidden'); // always available at end when browsing all
      }
    }
  }

  var bizSearch = document.getElementById('biz-type-search');
  if (bizSearch) {
    bizSearch.addEventListener('input', function () {
      filterBizTypes(bizSearch.value);
    });
    bizSearch.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        bizSearch.value = '';
        filterBizTypes('');
        bizSearch.blur();
      }
    });
  }
  var bizClear = document.getElementById('biz-type-search-clear');
  if (bizClear) {
    bizClear.addEventListener('click', function () {
      if (bizSearch) bizSearch.value = '';
      filterBizTypes('');
      if (bizSearch) bizSearch.focus();
    });
  }

  const bizGrid = document.getElementById('biz-type-grid');
  if (bizGrid) {
    bizGrid.addEventListener('click', (e) => {
      if (editingId || document.body.classList.contains('edit-mode-locked')) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const card = e.target.closest('.biz-type-card');
      if (!card) return;
      e.preventDefault();
      applyTypeConfig(card.dataset.type);
    });
    // Also bind each card directly (more reliable)
    bizGrid.querySelectorAll('.biz-type-card').forEach(function (card) {
      card.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (editingId || document.body.classList.contains('edit-mode-locked')) return;
        applyTypeConfig(card.getAttribute('data-type'));
      });
    });
  }

  // ---------- Navigation ----------
  function goToStep(step) {
    if (step < 1 || step > totalSteps) return;

    // Hide all steps
    document.querySelectorAll('.form-step').forEach(el => el.classList.remove('active'));
    document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');

    // Update sidebar
    document.querySelectorAll('.step-item').forEach(item => {
      const s = parseInt(item.dataset.step);
      item.classList.remove('active', 'completed');
      if (s === step) item.classList.add('active');
      if (s < step) item.classList.add('completed');
    });

    // Progress
    const percent = (step / totalSteps) * 100;
    progressFill.style.width = percent + '%';
    currentStepDisplay.textContent = step;

    // Title & description
    stepTitle.textContent = stepMeta[step].title;
    stepDesc.textContent = stepMeta[step].desc;

    // Buttons
    prevBtn.disabled = step === 1;
    if (step === totalSteps) {
      nextBtn.style.display = 'none';
      generateBtn.style.display = 'inline-flex';
    } else {
      nextBtn.style.display = 'inline-flex';
      generateBtn.style.display = 'none';
    }

    currentStep = step;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Validation for current step
  function validateCurrentStep() {
    if (currentStep === 1) {
      var wn = updateAboutWordCount();
      var aboutEl = document.getElementById('field-about');
      if (aboutEl && aboutEl.value.trim()) {
        if (wn < 80) {
          alert('About text should be at least 80 words (currently ' + wn + ').');
          aboutEl.focus();
          return false;
        }
        if (wn > 100) {
          alert('About text should be at most 100 words (currently ' + wn + ').');
          aboutEl.focus();
          return false;
        }
      }
    }

    if (currentStep === 1) {
      if (!selectedType) {
        const err = document.getElementById('biz-type-error');
        if (err) err.hidden = false;
        alert('Please select a business type first.');
        return false;
      }
      const name = document.getElementById('field-business-name');
      const tagline = document.getElementById('field-tagline');
      const about = document.getElementById('field-about');
      let valid = true;
      [name, tagline, about].forEach(field => {
        if (field && !field.value.trim()) {
          field.style.borderColor = '#ef4444';
          valid = false;
        } else if (field) {
          field.style.borderColor = '';
        }
      });
      if (!valid) {
        alert('Please fill Business Name, Tagline and About before continuing.');
      }
      return valid;
    }

    const currentSection = document.querySelector(`.form-step[data-step="${currentStep}"]`);
    const requiredFields = currentSection.querySelectorAll('[required]');
    let valid = true;

    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = '#ef4444';
        valid = false;
      } else {
        field.style.borderColor = '';
      }
    });

    if (!valid) {
      alert('Please fill all required fields marked with * before continuing.');
    }
    return valid;
  }

  nextBtn.addEventListener('click', () => {
    if (validateCurrentStep()) {
      goToStep(currentStep + 1);
    }
  });

  prevBtn.addEventListener('click', () => {
    goToStep(currentStep - 1);
  });

  // Allow clicking on completed steps in sidebar
  document.querySelectorAll('.step-item').forEach(item => {
    item.addEventListener('click', () => {
      const target = parseInt(item.dataset.step);
      if (target < currentStep) {
        goToStep(target);
      }
    });
  });

  // ---------- Add / Remove Categories ----------
  const categoriesContainer = document.getElementById('categories-container');
  const addCategoryBtn = document.getElementById('add-category');

  addCategoryBtn.addEventListener('click', () => {
    const row = document.createElement('div');
    row.className = 'category-row';
    row.innerHTML = `
      <input type="text" name="categories[]" placeholder="Category name (e.g. Pizza, Services...)" />
      <button type="button" class="btn-icon remove-category" title="Remove">×</button>
    `;
    categoriesContainer.appendChild(row);
  });

  categoriesContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-category')) {
      const rows = categoriesContainer.querySelectorAll('.category-row');
      if (rows.length > 1) {
        e.target.closest('.category-row').remove();
      }
    }
  });

  // ---------- Image select preview + confirmation ----------
  var MAX_VIDEO_MB = 25;
  var OK_VIDEO = /\.(mp4|webm|mov|m4v)$/i;

  function setupImagePreview(inputName) {
    var input = form.querySelector('input[name="' + inputName + '"]');
    if (!input) return;

    input.addEventListener('change', function () {
      var box = input.closest('.upload-box');
      if (!box) return;

      var preview = box.querySelector('.upload-preview');
      if (!preview) {
        preview = document.createElement('div');
        preview.className = 'upload-preview';
        box.appendChild(preview);
      }

      var files = input.files;
      if (!files || !files.length) {
        preview.innerHTML = '';
        box.classList.remove('has-file');
        return;
      }

      var html = '';
      var validFiles = [];
      for (var i = 0; i < files.length; i++) {
        var file = files[i];
        var isImg = file.type.indexOf('image/') === 0;
        var isVid = file.type.indexOf('video/') === 0 || OK_VIDEO.test(file.name);
        if (!isImg && !isVid) {
          html += '<p class="upload-err">✗ Skip ' + file.name + ' (use JPG/PNG or MP4/WebM)</p>';
          continue;
        }
        if (isVid && file.size > MAX_VIDEO_MB * 1024 * 1024) {
          html += '<p class="upload-err">✗ ' + file.name + ' too large (max ' + MAX_VIDEO_MB + ' MB)</p>';
          continue;
        }
        validFiles.push(file);
        var url = URL.createObjectURL(file);
        var sizeLabel = file.size > 1024 * 1024
          ? (file.size / (1024 * 1024)).toFixed(1) + ' MB'
          : Math.round(file.size / 1024) + ' KB';
        if (isVid) {
          html += '<video class="preview-video" src="' + url + '" controls playsinline></video>';
          html += '<p class="upload-ok">✓ Video: ' + file.name + ' (' + sizeLabel + ')</p>';
        } else {
          html += '<img src="' + url + '" alt="preview" class="preview-thumb" />';
          html += '<p class="upload-ok">✓ Image: ' + file.name + ' (' + sizeLabel + ')</p>';
        }
      }
      if (validFiles.length) box.classList.add('has-file');
      else box.classList.remove('has-file');
      preview.innerHTML = html || '<p class="upload-err">No valid files</p>';
    });
  }

  setupImagePreview('logo');
  setupImagePreview('favicon');
  setupImagePreview('about_image');
  setupImagePreview('hero_media');
  setupImagePreview('gallery_images');
  setupImagePreview('gallery_videos');

  // ---------- Color sync ----------
  document.querySelectorAll('.color-picker').forEach(picker => {
    const colorInput = picker.querySelector('input[type="color"]');
    const textInput = picker.querySelector('input[type="text"]');

    colorInput.addEventListener('input', () => {
      textInput.value = colorInput.value;
    });

    textInput.addEventListener('input', () => {
      if (/^#[0-9A-Fa-f]{6}$/.test(textInput.value)) {
        colorInput.value = textInput.value;
      }
    });
  });


  // ===== Supabase helpers (static / no Node) =====
  

  function lockEditMode(b) {
    document.body.classList.add('edit-mode-locked');

    // —— Business type grid locked ——
    var grid = document.getElementById('biz-type-grid');
    if (grid) {
      grid.classList.add('is-locked');
      grid.querySelectorAll('.biz-type-card').forEach(function (card) {
        card.setAttribute('disabled', 'disabled');
        card.setAttribute('aria-disabled', 'true');
        card.tabIndex = -1;
        card.style.pointerEvents = 'none';
        card.style.cursor = 'not-allowed';
        if (!card.classList.contains('selected')) card.style.opacity = '0.4';
      });
    }
    var search = document.getElementById('biz-type-search');
    if (search) {
      search.disabled = true;
      search.readOnly = true;
      search.value = '';
      search.placeholder = 'Business type locked';
    }
    var clearBtn = document.getElementById('biz-type-search-clear');
    if (clearBtn) clearBtn.hidden = true;

    var banner = document.getElementById('selected-type-banner');
    if (banner && banner.innerHTML.indexOf('Locked') === -1) {
      banner.innerHTML = (banner.textContent || 'Type selected') +
        ' <span class="lock-pill">🔒 Locked</span>';
    }

    // —— Domain / subdomain locked ——
    var sub = form.querySelector('input[name="subdomain"]');
    if (sub) {
      if (b && (b.slug || editingSlug)) sub.value = b.slug || editingSlug;
      sub.readOnly = true;
      sub.disabled = true;
      sub.required = false;
      sub.style.background = '#f1f5f9';
      sub.style.cursor = 'not-allowed';
    }
    var custom = form.querySelector('input[name="custom_domain"]');
    if (custom) {
      custom.readOnly = true;
      custom.disabled = true;
      custom.style.background = '#f1f5f9';
      custom.style.cursor = 'not-allowed';
    }
    var subWrap = document.querySelector('.subdomain-input');
    if (subWrap) {
      subWrap.classList.add('is-locked');
      if (!subWrap.querySelector('.lock-note')) {
        var note = document.createElement('p');
        note.className = 'lock-note';
        note.style.cssText = 'margin:8px 0 0;font-size:.82rem;color:#9a3412;font-weight:600';
        note.textContent = '🔒 Domain / URL is fixed and cannot be changed.';
        subWrap.parentNode.appendChild(note);
      }
    }

    // Scrolling gallery only at create
    var scrollPerm = document.getElementById('scrolling-gallery-permission');
    if (scrollPerm) scrollPerm.style.display = 'none';
    var scrollBox = document.getElementById('field-scrolling-gallery');
    if (scrollBox && b && b.features && b.features.scrolling_gallery) {
      scrollBox.checked = true;
    }

    // Notice
    if (!document.getElementById('edit-lock-notice')) {
      var notice = document.createElement('div');
      notice.id = 'edit-lock-notice';
      notice.style.cssText = 'margin:0 0 16px;padding:14px 16px;border-radius:12px;background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;font-size:.9rem;line-height:1.5';
      notice.innerHTML = '<strong>Editing profile</strong> — Text, images and contact can change. <strong>Business type, template and domain are locked.</strong>';
      var header = document.querySelector('.main-header');
      if (header && header.parentNode) header.parentNode.insertBefore(notice, header.nextSibling);
      else if (form) form.insertBefore(notice, form.firstChild);
    }
  }

  async function requireAuth() {
    const sb = getSupabase();
    const { data } = await sb.auth.getSession();
    if (!data || !data.session) {
      window.location.href = 'auth.html?next=' + encodeURIComponent('form.html');
      return null;
    }
    return data.session.user;
  }

  function getSupabase() {
    if (window.__grobizzzSb) return window.__grobizzzSb;
    var cfg = window.GROBIZZZ_CONFIG || {};
    if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY || cfg.SUPABASE_ANON_KEY === 'YOUR_ANON_KEY') {
      alert('Please set SUPABASE_URL and SUPABASE_ANON_KEY in js/config.js');
      throw new Error('Missing Supabase config');
    }
    if (!window.supabase || !window.supabase.createClient) {
      throw new Error('Supabase SDK not loaded. Check script tag in form.html');
    }
    window.__grobizzzSb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storage: window.localStorage
      }
    });
    return window.__grobizzzSb;
  }

  function slugifyName(name) {
    return String(name || '')
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80) || 'business';
  }

  async function uniqueSlug(sb, base) {
    var slug = base;
    var n = 0;
    while (n < 50) {
      var res = await sb.from('businesses').select('id').eq('slug', slug).maybeSingle();
      if (!res.data) return slug;
      n += 1;
      slug = base + '-' + n;
    }
    return base + '-' + Date.now();
  }

  async function uploadToStorage(sb, file, bucket) {
    var ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
    var path = Date.now() + '-' + Math.random().toString(36).slice(2, 9) + '.' + ext;
    var up = await sb.storage.from(bucket).upload(path, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type || 'image/jpeg'
    });
    if (up.error) throw new Error(up.error.message || 'Upload failed');
    var pub = sb.storage.from(bucket).getPublicUrl(path);
    return pub.data.publicUrl;
  }

  // ---------- Upload one file to Supabase via backend ----------
  async function uploadFile(file, bucket) {
    if (!file || !file.size) return null;
    const sb = getSupabase();
    return uploadToStorage(sb, file, bucket);
  }

  // ---------- Form Submit → upload images → create + publish ----------

  async function loadEditProfile(slug) {
    const sb = getSupabase();
    const user = await requireAuth();
    if (!user) return;
    generateBtn.disabled = true;
    generateBtn.textContent = 'Loading profile…';
    try {
      let q = sb.from('businesses').select('*').eq('slug', slug);
      const res = await q.maybeSingle();
      if (res.error) throw res.error;
      if (!res.data) {
        alert('Profile not found: ' + slug);
        generateBtn.disabled = false;
        generateBtn.textContent = 'Generate My Website 🚀';
        return;
      }
      const b = res.data;
      if (b.user_id && b.user_id !== user.id) {
        alert('You can only edit your own profiles.');
        window.location.href = 'dashboard.html';
        return;
      }
      editingId = b.id;
      editingSlug = b.slug;
      editingStatus = b.status || 'draft';
      window.__editFeatures = b.features || {};

      function setVal(name, val) {
        const el = form.querySelector('[name="' + name + '"]');
        if (el && val != null) el.value = val;
      }
      setVal('business_name', b.business_name);
      setVal('tagline', b.tagline);
      setVal('about', b.about || b.description);
      setVal('phone_primary', b.phone);
      setVal('phone_whatsapp', b.whatsapp);
      setVal('email', b.email);
      setVal('address', b.address);
      setVal('city', b.city);
      setVal('pincode', b.pincode);
      setVal('maps_link', b.google_maps_url);
      setVal('instagram', b.instagram_url);
      setVal('facebook', b.facebook_url);
      setVal('youtube', b.youtube_url);
      setVal('zomato_link', b.zomato_url);
      setVal('swiggy_link', b.swiggy_url);
      setVal('google_business', b.google_business_url);

      const cat = document.getElementById('field-category');
      if (cat && b.category) cat.value = b.category;
      const tpl = document.getElementById('field-template');
      if (tpl && b.template_slug) tpl.value = b.template_slug;

      // Select biz type (before lock) — set selection without allowing changes after
      var typeKey = b.category || '';
      if (typeKey && TYPE_CONFIG[typeKey]) {
        selectedType = typeKey;
        document.getElementById('field-category').value = typeKey;
        document.getElementById('field-template').value = (b.template_slug || TYPE_CONFIG[typeKey].template || 'modern');
        document.querySelectorAll('.biz-type-card').forEach(function (card) {
          card.classList.toggle('selected', card.getAttribute('data-type') === typeKey);
        });
        document.querySelectorAll('.type-dependent').forEach(function (el) { el.hidden = false; });
        var bannerWrap = document.getElementById('block-after-type');
        var banner = document.getElementById('selected-type-banner');
        if (bannerWrap) bannerWrap.hidden = false;
        if (banner) banner.textContent = 'Selected: ' + TYPE_CONFIG[typeKey].label + '  →  Template: ' + (b.template_slug || TYPE_CONFIG[typeKey].template);
      } else if (b.category) {
        document.querySelectorAll('.biz-type-card').forEach(function (card) {
          var t = card.getAttribute('data-type') || '';
          if (t === b.category || (b.category || '').indexOf(t) >= 0) {
            card.classList.add('selected');
            selectedType = t;
          }
        });
      }
      // Prefill subdomain with locked slug
      var subIn = form.querySelector('input[name="subdomain"]');
      if (subIn && b.slug) subIn.value = b.slug;

      if (b.primary_color) {
        const cp = document.getElementById('color_primary');
        if (cp) cp.value = b.primary_color;
      }
      if (b.secondary_color) {
        const cs = document.getElementById('color_secondary');
        if (cs) cs.value = b.secondary_color;
      }
      if (b.accent_color) {
        const ca = document.getElementById('color_accent');
        if (ca) ca.value = b.accent_color;
      }

      generateBtn.textContent = editingStatus === 'published'
        ? 'Save changes (live)'
        : 'Save draft changes';
      const title = document.querySelector('h1, .form-title, .sidebar .logo-text');
      alert('Editing: ' + (b.business_name || slug) + '\\n\\nUpdate text and upload new logo/images if needed, then save.');
    } catch (e) {
      console.error(e);
      alert('Could not load profile for edit: ' + (e.message || e));
    } finally {
      generateBtn.disabled = false;
      if (!editingId) generateBtn.textContent = 'Generate My Website 🚀';
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;

    const formData = new FormData(form);
    const raw = {};
    formData.forEach((value, key) => {
      if (key.endsWith('[]')) {
        const cleanKey = key.slice(0, -2);
        if (!raw[cleanKey]) raw[cleanKey] = [];
        raw[cleanKey].push(value);
      } else {
        raw[key] = value;
      }
    });

    const logoInput = form.querySelector('input[name="logo"]');
    const faviconInput = form.querySelector('input[name="favicon"]');
    const heroInput = form.querySelector('input[name="hero_media"]');
    const galleryInput = form.querySelector('input[name="gallery_images"]');
    const aboutImageInput = form.querySelector('input[name="about_image"]');

    generateBtn.textContent = 'Uploading images…';
    generateBtn.disabled = true;

    try {
      // 1) Upload images
      let logo_url = null;
      let cover_image_url = null;
      let favicon_url = null;
      let about_image_url = null;
      const gallery_urls = [];

      if (logoInput && logoInput.files && logoInput.files[0]) {
        generateBtn.textContent = 'Uploading logo…';
        logo_url = await uploadFile(logoInput.files[0], 'business-logos');
      }

      if (faviconInput && faviconInput.files && faviconInput.files[0]) {
        generateBtn.textContent = 'Uploading favicon…';
        favicon_url = await uploadFile(faviconInput.files[0], 'business-logos');
      }

      if (heroInput && heroInput.files && heroInput.files[0]) {
        const f = heroInput.files[0];
        if (f.type.startsWith('image/')) {
          generateBtn.textContent = 'Uploading cover…';
          cover_image_url = await uploadFile(f, 'business-covers');
        }
      }

      
      if (aboutImageInput && aboutImageInput.files && aboutImageInput.files[0]) {
        generateBtn.textContent = 'Uploading about image…';
        about_image_url = await uploadFile(aboutImageInput.files[0], 'business-gallery');
      }

      if (galleryInput && galleryInput.files && galleryInput.files.length) {
        const files = Array.from(galleryInput.files).slice(0, 20);
        for (let i = 0; i < files.length; i++) {
          generateBtn.textContent = 'Uploading gallery ' + (i + 1) + '/' + files.length + '…';
          const f = files[i];
          const ok = (f.type && (f.type.startsWith('image/') || f.type.startsWith('video/'))) || /\.(mp4|webm|mov|m4v)$/i.test(f.name || '');
          const isVid = (f.type && f.type.startsWith('video/')) || /\.(mp4|webm|mov|m4v)$/i.test(f.name || '');
          if (isVid && f.size > 25 * 1024 * 1024) { alert(f.name + ' is larger than 25 MB'); continue; }
          if (ok) {
            const url = await uploadFile(f, 'business-gallery');
            if (url) gallery_urls.push(url);
          }
        }
      }

      const videoInput = form.querySelector('input[name="gallery_videos"]');
      if (videoInput && videoInput.files && videoInput.files.length) {
        const vfiles = Array.from(videoInput.files).slice(0, 10);
        for (let i = 0; i < vfiles.length; i++) {
          generateBtn.textContent = 'Uploading video ' + (i + 1) + '/' + vfiles.length + '…';
          const url = await uploadFile(vfiles[i], 'business-gallery');
          if (url) gallery_urls.push(url);
        }
      }

      // 2) Build payload
      const cfg = TYPE_CONFIG[selectedType] || TYPE_CONFIG.other;
      const isMenu = cfg.offerMode === 'menu' || cfg.offerMode === 'products';

      const payload = {
        business_name: raw.business_name,
        category: raw.category || selectedType,
        template_slug: raw.template_slug || cfg.template,
        subcategory: raw.specialty_tags || null,
        tagline: raw.tagline,
        about: raw.about,
        description: raw.about,
        year_established: raw.year_established ? Number(raw.year_established) : null,
        phone: raw.phone_primary,
        whatsapp: raw.phone_whatsapp || raw.phone_primary,
        email: raw.email || null,
        address: raw.address,
        city: raw.city,
        pincode: raw.pincode || null,
        google_maps_url: raw.maps_link || null,
        primary_color: (document.getElementById('color_primary') && document.getElementById('color_primary').value) || raw.color_primary || '#c97b3a',
        secondary_color: (document.getElementById('color_secondary') && document.getElementById('color_secondary').value) || raw.color_secondary || '#1a1a1a',
        accent_color: (document.getElementById('color_accent') && document.getElementById('color_accent').value) || raw.color_accent || '#f5f0e8',
        instagram_url: raw.instagram || null,
        facebook_url: raw.facebook || null,
        youtube_url: raw.youtube || null,
        zomato_url: cfg.foodLinks ? (raw.zomato_link || null) : null,
        swiggy_url: cfg.foodLinks ? (raw.swiggy_link || null) : null,
        google_business_url: raw.google_business || null,
        seo_keywords: raw.seo_keywords || null,
        seo_description: raw.meta_description || null,
        logo_url: logo_url,
        cover_image_url: cover_image_url,
        favicon_url: favicon_url,
        gallery_urls: gallery_urls,
        publish: true,
        features: {
          whatsapp: true,
          call: true,
          maps: !!raw.maps_link,
          share: true,
          gallery: true,
          menu: isMenu,
          services: !isMenu,
          social: true,
          vcard: (function(){ var el=document.querySelector('input[name="add_to_contact"]'); return el ? el.checked !== false : true; })(),
          verified: false,
          show_reviews: (function(){ var el=document.querySelector('input[name="show_reviews"]'); return el ? el.checked : true; })(),
          scrolling_gallery: (function(){
            var el = document.querySelector('input[name="scrolling_gallery"]');
            if (editingId) {
              // only asked once at create — keep existing preference on edit
              return !!(window.__editFeatures && window.__editFeatures.scrolling_gallery);
            }
            return el ? !!el.checked : false;
          })(),
          about_image_url: about_image_url || null
        }
      };

      if (raw.hours) {
        payload.hours = [0,1,2,3,4,5,6].map(d => ({
          day_of_week: d, is_closed: false, open_time: '09:00', close_time: '23:00'
        }));
      }

      if (raw.featured_items) {
        payload.featured_items = String(raw.featured_items)
          .split(/[,\n]+/)
          .map(s => s.trim())
          .filter(Boolean);
      }

      // 3) Create + publish via Supabase (no Node)
      generateBtn.textContent = editingId ? 'Saving changes…' : 'Creating profile…';
      const sb = getSupabase();
      const baseSlug = slugifyName(payload.business_name || payload.subdomain || 'business');
      const slug = editingSlug || await uniqueSlug(sb, baseSlug);

      // Resolve template id
      let templateId = null;
      if (payload.template_slug) {
        const { data: tpl } = await sb.from('templates').select('id').eq('slug', payload.template_slug).maybeSingle();
        if (tpl) templateId = tpl.id;
      }

      const row = {
        business_name: payload.business_name,
        slug,
        category: payload.category,
        subcategory: payload.subcategory || null,
        tagline: payload.tagline || null,
        description: payload.description || payload.about || null,
        about: payload.about || null,
        year_established: payload.year_established || null,
        phone: payload.phone || null,
        whatsapp: payload.whatsapp || payload.phone || null,
        email: payload.email || null,
        address: payload.address || null,
        city: payload.city || null,
        pincode: payload.pincode || null,
        google_maps_url: payload.google_maps_url || null,
        google_business_url: payload.google_business_url || null,
        instagram_url: payload.instagram_url || null,
        facebook_url: payload.facebook_url || null,
        youtube_url: payload.youtube_url || null,
        zomato_url: payload.zomato_url || null,
        swiggy_url: payload.swiggy_url || null,
        primary_color: payload.primary_color || '#c97b3a',
        secondary_color: payload.secondary_color || '#1a1a1a',
        accent_color: payload.accent_color || '#f5f0e8',
        template_id: templateId,
        features: payload.features || {},
        seo_keywords: payload.seo_keywords || null,
        seo_description: payload.seo_description || null,
        logo_url: payload.logo_url || null,
        cover_image_url: payload.cover_image_url || null,
        favicon_url: payload.favicon_url || null,
        status: 'draft',
        published_at: null
      };

      // Attach logged-in user
      const user = await requireAuth();
      if (!user) return;
      row.user_id = user.id;
      if (!row.features) row.features = {};
      row.features = Object.assign({}, row.features, {
        payment_status: 'unpaid',
        is_live: false
      });

      // UPDATE existing profile (edit mode) OR INSERT new draft
      let business = null;
      let insErr = null;

      if (editingId) {
        if (editingStatus === 'published') {
          row.status = 'published';
          row.published_at = new Date().toISOString();
        } else {
          row.status = 'draft';
          row.published_at = null;
        }
        // Locked on edit: domain, template, business type
        if (editingSlug) row.slug = editingSlug;
        delete row.template_id;
        delete row.category;
        // keep features.scrolling_gallery from previous if checkbox hidden
        delete row.user_id;
        // Keep existing images unless user uploaded new ones
        if (!row.logo_url) delete row.logo_url;
        if (!row.cover_image_url) delete row.cover_image_url;
        if (!row.favicon_url) delete row.favicon_url;
        ({ data: business, error: insErr } = await sb.from('businesses').update(row).eq('id', editingId).select().single());
        if (insErr) throw new Error(insErr.message || 'Failed to update profile');
      } else {
      ({ data: business, error: insErr } = await sb.from('businesses').insert(row).select().single());

      // Retry without user_id if column missing
      if (insErr && /user_id/i.test(insErr.message || '')) {
        console.warn('Retry without user_id:', insErr.message);
        delete row.user_id;
        ({ data: business, error: insErr } = await sb.from('businesses').insert(row).select().single());
      }

      // Retry without status if column missing / invalid
      if (insErr && /status/i.test(insErr.message || '')) {
        console.warn('Retry without status:', insErr.message);
        delete row.status;
        delete row.published_at;
        ({ data: business, error: insErr } = await sb.from('businesses').insert(row).select().single());
      }

      // Retry minimal required fields only
      if (insErr) {
        console.warn('Full insert failed, trying minimal row:', insErr.message);
        const minimal = {
          business_name: row.business_name,
          slug: row.slug,
          category: row.category || null,
          description: row.description || row.about || null,
          about: row.about || null,
          phone: row.phone || null,
          whatsapp: row.whatsapp || null,
          email: row.email || null,
          address: row.address || null,
          city: row.city || null,
          logo_url: row.logo_url || null,
          cover_image_url: row.cover_image_url || null,
          primary_color: row.primary_color || null,
          secondary_color: row.secondary_color || null,
          accent_color: row.accent_color || null,
          features: row.features || {}
        };
        if (row.user_id) minimal.user_id = row.user_id;
        ({ data: business, error: insErr } = await sb.from('businesses').insert(minimal).select().single());
        if (insErr && /user_id/i.test(insErr.message || '')) {
          delete minimal.user_id;
          ({ data: business, error: insErr } = await sb.from('businesses').insert(minimal).select().single());
        }
      }

      if (insErr) {
        throw new Error(
          (insErr.message || 'Failed to create profile') +
          ' | Tip: run supabase SQL for user_id/status, or check RLS insert policy.'
        );
      }
      if (!business) throw new Error('No business row returned after insert');
      } // end insert else

      // Gallery rows
      const galleryUrls = payload.gallery_urls || [];
      if (galleryUrls.length) {
        const rows = galleryUrls.map((url, i) => ({
          business_id: business.id,
          image_url: url,
          display_order: i
        }));
        await sb.from('gallery').insert(rows);
      }

      const siteCfg = window.GROBIZZZ_CONFIG || {};
      // Preview only — not live until payment + publish
      const previewUrl = 'profile.html?slug=' + encodeURIComponent(slug) + '&preview=1';
      if (editingId && (business.status === 'published' || editingStatus === 'published')) {
        const liveUrl = (siteCfg.PROFILE_BASE || 'profile.html?slug=') + encodeURIComponent(business.slug || editingSlug || slug);
        if (window.GrobizzzBuild) {
          window.GrobizzzBuild.complete({ url: liveUrl, name: business.business_name, mode: 'update' });
        } else {
          alert('Changes saved!\n\nYour live profile was updated.');
          window.location.href = liveUrl;
        }
      } else {
        if (window.GrobizzzBuild) {
          window.GrobizzzBuild.complete({ url: previewUrl, name: business.business_name, mode: 'create' });
        } else {
          alert(
            'Draft saved!\n\n' +
            (business.business_name || '') + '\n' +
            'Preview your website next.\n' +
            'It stays private until you Pay & Publish.'
          );
          window.location.href = previewUrl;
        }
      }
    } catch (err) {
      console.error(err);
      if (window.GrobizzzBuild) window.GrobizzzBuild.fail();
      alert('Unable to create profile. ' + (err.message || 'Please try again.'));
      generateBtn.textContent = 'Generate My Website 🚀';
      generateBtn.disabled = false;
    }
  });


  // Smart text helper — main create form
  function bindSmartTextButtons() {
    function addSmart(el, label, kind) {
      if (!el || el.dataset.smartBound) return;
      el.dataset.smartBound = '1';
      var row = document.createElement('div');
      row.className = 'smart-text-row';
      row.style.cssText = 'margin-top:8px;display:flex;flex-wrap:wrap;gap:8px;align-items:center';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'smart-text-btn';
      btn.innerHTML = label;
      btn.style.cssText = 'padding:9px 14px;border-radius:10px;border:1px solid #fecdd3;background:#fff1f2;font-weight:700;font-size:.82rem;cursor:pointer;color:#be123c';
      btn.addEventListener('click', function () {
        if (!window.GrobizzzSmartText) {
          alert('Smart text helper not loaded. Check js/smart-text.js');
          return;
        }
        var nameEl = form.querySelector('[name="business_name"]') || document.getElementById('field-business-name');
        var name = (nameEl && nameEl.value) || '';
        var type = (document.getElementById('field-category') && document.getElementById('field-category').value) || selectedType || '';
        if (kind === 'about') {
          el.value = window.GrobizzzSmartText.improveAbout(name, type, el.value);
        } else {
          el.value = window.GrobizzzSmartText.writeTagline(name, type);
        }
        el.dispatchEvent(new Event('input', { bubbles: true }));
      });
      row.appendChild(btn);
      var hint = document.createElement('small');
      hint.style.cssText = 'color:#64748b;font-size:.78rem';
      hint.textContent = 'Uses your business name & type';
      row.appendChild(hint);
      el.parentNode.appendChild(row);
    }
    addSmart(document.getElementById('field-about') || form.querySelector('[name="about"]'), '✨ Improve About', 'about');
    addSmart(document.getElementById('field-tagline') || form.querySelector('[name="tagline"]'), '✨ Write tagline', 'tagline');
  }
  bindSmartTextButtons();

  // Init — must be logged in
  requireAuth().then(function (user) {
    if (!user) return;
    goToStep(1);
    var editSlug = new URLSearchParams(window.location.search).get('edit');
    if (editSlug) loadEditProfile(editSlug);
  });
});

