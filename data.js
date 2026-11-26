/**
 * Shiv Pharma & Pet Shop - Master Store Configuration & Product Catalog
 * Kedgaon, Ahmednagar (Ahilyanagar), Maharashtra, India
 * 
 * Edit this file to change contact details, addresses, delivery zones, or product inventory.
 */

const SHOP_CONFIG = {
  name: "Shiv Pharma & Pet Shop",
  tagline: "Kedgaon's Trusted Pet Care & Veterinary Chemist",
  phone: "+91 98220 12345",
  phoneDisplay: "+91 98220 12345",
  whatsapp: "+919822012345",
  whatsappDisplay: "+91 98220 12345",
  email: "contact@shivpetshop.com",
  address: "Shop No. 4, Devi Road, Near Kedgaon Railway Crossing, Kedgaon",
  city: "Ahmednagar (Ahilyanagar)",
  state: "Maharashtra",
  pincode: "414005",
  hours: "9:00 AM - 9:00 PM (All 7 Days Open)",
  upiId: "shivpetshop@oksbi",
  firstOrderCoupon: "SHIVPET10",
  firstOrderDiscountPercent: 10,
  indieCoupon: "INDIEHERO15",
  indieDiscountPercent: 15,
  freeDeliveryThreshold: 499,
  defaultDeliveryFee: 40,
  localFreeDeliveryArea: "Kedgaon (Free Delivery within 3 Hours)",
  googleRating: 4.9,
  googleReviewCount: 385,
  googleMapsUrl: "https://maps.google.com/?q=Kedgaon+Ahmednagar+Maharashtra",
  deliveryZones: [
    { pincode: "414005", area: "Kedgaon & Railway Colony", time: "2-3 Hours", fee: 0, status: "Express Free" },
    { pincode: "414001", area: "Ahmednagar Station & Maliwada", time: "4-6 Hours", fee: 30, status: "Available" },
    { pincode: "414003", area: "Savedi & Pipeline Road", time: "Same Day", fee: 40, status: "Available" },
    { pincode: "414002", area: "Bhingar & Camp", time: "Same Day", fee: 50, status: "Available" }
  ]
};

const CATEGORIES = [
  { id: "dog-food", name: "Dog Food", petType: "dog", count: 24, icon: "fa-bone", image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500&auto=format&fit=crop&q=80" },
  { id: "cat-food", name: "Cat Food", petType: "cat", count: 18, icon: "fa-fish", image: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=500&auto=format&fit=crop&q=80" },
  { id: "pharmacy", name: "Pet Pharmacy", petType: "all", count: 32, icon: "fa-prescription-bottle-medical", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80" },
  { id: "treats", name: "Treats & Chews", petType: "dog", count: 16, icon: "fa-cookie-bite", image: "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=500&auto=format&fit=crop&q=80" },
  { id: "toys", name: "Pet Toys", petType: "all", count: 22, icon: "fa-baseball", image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=500&auto=format&fit=crop&q=80" },
  { id: "grooming", name: "Grooming & Skin", petType: "all", count: 19, icon: "fa-pump-soap", image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=500&auto=format&fit=crop&q=80" },
  { id: "accessories", name: "Collars & Leashes", petType: "all", count: 15, icon: "fa-shield-dog", image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=500&auto=format&fit=crop&q=80" },
  { id: "beds", name: "Beds & Mats", petType: "dog", count: 12, icon: "fa-bed", image: "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?w=500&auto=format&fit=crop&q=80" }
];

const BRANDS = [
  { name: "Royal Canin", badge: "Super Premium", logoText: "ROYAL CANIN" },
  { name: "Pedigree", badge: "Value Daily", logoText: "Pedigree" },
  { name: "Drools", badge: "Popular Nutrition", logoText: "drools" },
  { name: "Whiskas", badge: "Feline Specialist", logoText: "whiskas" },
  { name: "Farmina N&D", badge: "Grain Free", logoText: "Farmina" },
  { name: "Purepet", badge: "Budget Friendly", logoText: "Purepet" },
  { name: "Himalaya Pet", badge: "Herbal Care", logoText: "Himalaya" },
  { name: "Virbac", badge: "Vet Pharma", logoText: "Virbac" },
  { name: "Boehringer", badge: "Tick Care", logoText: "Frontline" },
  { name: "Intas", badge: "Pharma Leader", logoText: "INTAS" }
];

const BREEDS = [
  { name: "Golden Retriever", type: "dog", popularFood: "Royal Canin Maxi Adult", image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&auto=format&fit=crop&q=80" },
  { name: "Labrador Retriever", type: "dog", popularFood: "Drools Focus Adult", image: "https://images.unsplash.com/photo-1579213838051-dc0b616fa1b1?w=400&auto=format&fit=crop&q=80" },
  { name: "German Shepherd", type: "dog", popularFood: "Pedigree Pro Active", image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5455?w=400&auto=format&fit=crop&q=80" },
  { name: "Beagle", type: "dog", popularFood: "Farmina N&D Medium", image: "https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=400&auto=format&fit=crop&q=80" },
  { name: "Pug", type: "dog", popularFood: "Royal Canin Pug Adult", image: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?w=400&auto=format&fit=crop&q=80" },
  { name: "Shih Tzu", type: "dog", popularFood: "Drools Small Breed Puppy", image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&auto=format&fit=crop&q=80" },
  { name: "Indie Cat", type: "cat", popularFood: "Whiskas Ocean Fish", image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&auto=format&fit=crop&q=80" },
  { name: "Persian Cat", type: "cat", popularFood: "Royal Canin Persian Adult", image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=400&auto=format&fit=crop&q=80" }
];

const REVIEWS = [
  {
    name: "Dr. Shubham Patil",
    area: "Kedgaon Devi Road",
    pet: "Rocky (German Shepherd)",
    rating: 5,
    date: "2 days ago",
    comment: "Best pet shop and pharmacy in Kedgaon! Got Drontal dewormers and Royal Canin delivered in under 2 hours. Very polite staff and authentic medicines."
  },
  {
    name: "Sneha Deshmukh",
    area: "Savedi, Ahmednagar",
    pet: "Milo & Snow (Persian Cats)",
    rating: 5,
    date: "1 week ago",
    comment: "They always have fresh Whiskas wet gravy pouches and bentonite cat litter in stock. The WhatsApp ordering is super smooth."
  },
  {
    name: "Rahul Kulkarni",
    area: "Station Road, Kedgaon",
    pet: "Bruno (Golden Retriever)",
    rating: 5,
    date: "2 weeks ago",
    comment: "Reasonable prices compared to online apps, plus you get immediate delivery in Kedgaon. Great advice on puppy calcium supplements too."
  },
  {
    name: "Pooja Gaikwad",
    area: "Ahilyanagar Camp",
    pet: "Bella (Labrador)",
    rating: 5,
    date: "3 weeks ago",
    comment: "Tick spray and Virbac shampoo were authentic and priced below MRP. Glad to have a reliable veterinary chemist in our city."
  }
];

const BLOG_POSTS = [
  {
    id: 1,
    title: "How to Bathe Your Dog at Home Without Stress",
    summary: "Simple tips for warm water bathing, ear protection, and using vet-approved shampoos for Indian weather.",
    category: "Grooming Guide",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    title: "Tick and Flea Prevention: A Guide for Ahmednagar Pet Parents",
    summary: "Why monsoon and summer cause tick surges and how spot-on treatments and herbal sprays protect your dog.",
    category: "Pet Health & Pharma",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 3,
    title: "Puppy Nutrition 101: Dry Food vs Home Cooked Meals",
    summary: "Understanding protein, calcium ratios, and why growing pups need balanced kibble alongside home food.",
    category: "Nutrition",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=600&auto=format&fit=crop&q=80"
  }
];

const FAQS = [
  {
    q: "Where is Shiv Pharma & Pet Shop located in Kedgaon?",
    a: "We are conveniently located at Shop No. 4, Devi Road, Near Kedgaon Railway Crossing, Kedgaon, Ahmednagar (Ahilyanagar) 414005. Free parking is available right in front of our store."
  },
  {
    q: "How does the home delivery service work in Kedgaon and Ahmednagar?",
    a: "Orders placed for Kedgaon addresses are delivered within 2 to 3 hours with FREE delivery on orders above ₹499. Orders for Savedi, Station Road, and Bhingar are dispatched same-day within 4-6 hours."
  },
  {
    q: "How do I purchase prescription veterinary medicines?",
    a: "Click on the 'Upload Prescription' button on our website or share your prescription via WhatsApp. As a licensed veterinary pharmacy, we only dispense Schedule H and prescription drugs against a valid vet prescription."
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept Cash on Delivery (COD), UPI (Google Pay, PhonePe, Paytm, BHIM via shivpetshop@oksbi), and direct Debit/Credit cards."
  },
  {
    q: "Are all products, dog foods, and medicines 100% genuine?",
    a: "Yes, 100%. All our inventory is directly procured from authorized manufacturers (Royal Canin, Mars Petcare, Virbac, Himalaya, Drools) with valid batch numbers and verified expiration dates."
  }
];

const PRODUCTS = [
  {
    id: "prod-1",
    name: "Royal Canin Maxi Adult Dry Dog Food",
    brand: "Royal Canin",
    category: "dog-food",
    subCategory: "Dry Food",
    petType: "dog",
    lifeStage: "Adult",
    isBestseller: true,
    rxRequired: false,
    rating: 4.9,
    reviewsCount: 142,
    image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "4 kg", price: 2550, mrp: 2850 },
      { size: "10 kg", price: 5890, mrp: 6600 },
      { size: "15 kg", price: 8200, mrp: 9200 }
    ],
    description: "Tailored nutritional solution designed for large breed adult dogs (26-44 kg). Supports optimal digestive health, bone and joint integrity, and radiant skin coat.",
    benefits: ["Supports bone & joint health for active large breeds", "Enriched with Omega 3 fatty acids (EPA-DHA)", "High digestibility proteins (L.I.P.)", "Appealing aroma for fussy eaters"]
  },
  {
    id: "prod-2",
    name: "Pedigree Pro Expert Nutrition for Active Adult Dogs",
    brand: "Pedigree",
    category: "dog-food",
    subCategory: "Dry Food",
    petType: "dog",
    lifeStage: "Adult",
    isBestseller: true,
    rxRequired: false,
    rating: 4.7,
    reviewsCount: 98,
    image: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "3 kg", price: 990, mrp: 1150 },
      { size: "10 kg", price: 2950, mrp: 3400 }
    ],
    description: "Professional dog food formulated with 27% crude protein, vital prebiotics, and essential minerals for active working and guard dogs.",
    benefits: ["27% High crude protein for lean muscle mass", "Prebiotics for gut microbiota health", "Antioxidants for strong immunity", "Promotes energetic agility"]
  },
  {
    id: "prod-3",
    name: "Drools Focus Puppy Super Premium Dog Food",
    brand: "Drools",
    category: "dog-food",
    subCategory: "Puppy Food",
    petType: "dog",
    lifeStage: "Puppy",
    isBestseller: true,
    rxRequired: false,
    rating: 4.8,
    reviewsCount: 110,
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "1.2 kg", price: 720, mrp: 850 },
      { size: "4 kg", price: 2150, mrp: 2500 }
    ],
    description: "Formulated with real chicken as the #1 ingredient. Free from wheat, corn, and soy. Provides DHA for healthy cognitive and brain development.",
    benefits: ["Real chicken meat for optimal growth", "No corn, wheat or artificial fillers", "DHA for sharper puppy trainability", "Fortified with organic minerals"]
  },
  {
    id: "prod-4",
    name: "Farmina N&D Pumpkin Grain-Free Lamb & Blueberry",
    brand: "Farmina N&D",
    category: "dog-food",
    subCategory: "Grain Free",
    petType: "dog",
    lifeStage: "Adult",
    isBestseller: false,
    rxRequired: false,
    rating: 4.9,
    reviewsCount: 64,
    image: "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "2.5 kg", price: 2350, mrp: 2600 },
      { size: "7 kg", price: 5900, mrp: 6600 }
    ],
    description: "Ultra-premium Italian grain-free formulation crafted with grass-fed fresh lamb, nutrient-dense pumpkin, and antioxidant blueberries.",
    benefits: ["96% Protein of animal origin", "Low glycemic index to prevent obesity", "Pumpkin fiber soothes delicate digestions", "Free of grains, GMOs and gluten"]
  },
  {
    id: "prod-5",
    name: "Whiskas Adult Wet Cat Food (Ocean Fish & Salmon Gravy)",
    brand: "Whiskas",
    category: "cat-food",
    subCategory: "Wet Food",
    petType: "cat",
    lifeStage: "Adult",
    isBestseller: true,
    rxRequired: false,
    rating: 4.8,
    reviewsCount: 210,
    image: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "Pack of 12 (85g each)", price: 540, mrp: 600 },
      { size: "Pack of 24 (85g each)", price: 1020, mrp: 1200 }
    ],
    description: "Delicious wet cat food chunks cooked in luscious gravy. Rich in moisture, taurine, and vital vitamins to ensure optimal urinary tract health.",
    benefits: ["Hydrating meal prevents urinary stones", "Taurine for razor-sharp eyesight", "Omega fatty acids for silky coat", "Irresistible real fish aroma"]
  },
  {
    id: "prod-6",
    name: "Purepet Ocean Fish Adult Dry Cat Food",
    brand: "Purepet",
    category: "cat-food",
    subCategory: "Dry Food",
    petType: "cat",
    lifeStage: "Adult",
    isBestseller: true,
    rxRequired: false,
    rating: 4.6,
    reviewsCount: 88,
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "1.2 kg", price: 299, mrp: 350 },
      { size: "3 kg", price: 680, mrp: 800 }
    ],
    description: "Economical everyday balanced kibble for adult cats. Delivers complete nutrition, tartar control, and essential amino acids.",
    benefits: ["Crunchy kibbles reduce plaque and tartar", "Enriched with prebiotics and beet pulp", "Formulated with balanced magnesium level", "Budget-friendly everyday diet"]
  },
  {
    id: "prod-7",
    name: "Drontal Plus Tasty Dog Dewormer Tablets",
    brand: "Virbac",
    category: "pharmacy",
    subCategory: "Dewormers",
    petType: "dog",
    lifeStage: "All",
    isBestseller: true,
    rxRequired: true,
    rating: 4.9,
    reviewsCount: 165,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "Strip of 2 Tablets", price: 240, mrp: 270 },
      { size: "Box of 20 Tablets", price: 2150, mrp: 2450 }
    ],
    description: "Broad-spectrum bone-shaped deworming tablet for the control and elimination of roundworms, hookworms, whipworms, and tapeworms in dogs.",
    benefits: ["Single-dose broad spectrum efficacy", "Tasty artificial beef flavor easy to administer", "Veterinary gold standard dewormer", "Safe for puppies above 2 weeks of age"]
  },
  {
    id: "prod-8",
    name: "Boehringer Frontline Plus Tick & Flea Spot-On for Dogs",
    brand: "Boehringer",
    category: "pharmacy",
    subCategory: "Tick & Flea",
    petType: "dog",
    lifeStage: "All",
    isBestseller: true,
    rxRequired: false,
    rating: 4.9,
    reviewsCount: 130,
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "Medium Dog (10-20 kg)", price: 420, mrp: 480 },
      { size: "Large Dog (20-40 kg)", price: 490, mrp: 550 }
    ],
    description: "Fast-acting, waterproof spot-on applicator that kills adult fleas, flea eggs, larvae, and ticks. Provides full 30 days of continuous protection.",
    benefits: ["Kills ticks and fleas within 24-48 hours", "Breaks the flea lifecycle by destroying eggs", "Waterproof after 24 hours of application", "Guards against tick fever & flea allergy dermatitis"]
  },
  {
    id: "prod-9",
    name: "Virbac Episoothe Oatmeal Therapeutic Dog & Cat Shampoo",
    brand: "Virbac",
    category: "pharmacy",
    subCategory: "Skin Care",
    petType: "all",
    lifeStage: "All",
    isBestseller: false,
    rxRequired: false,
    rating: 4.8,
    reviewsCount: 72,
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "200 ml", price: 540, mrp: 620 },
      { size: "500 ml", price: 1100, mrp: 1250 }
    ],
    description: "Soap-free soothing colloidal oatmeal shampoo with Spherulite technology. Specially formulated for dry, sensitive, irritated, or allergic skin.",
    benefits: ["Provides instant relief from severe itching", "Soap-free hypoallergenic formula", "Restores natural lipid barrier of pet coat", "Fresh clean apple fragrance"]
  },
  {
    id: "prod-10",
    name: "Himalaya HimCal Calcium & Phosphorus Tonic for Pets",
    brand: "Himalaya Pet",
    category: "pharmacy",
    subCategory: "Supplements",
    petType: "all",
    lifeStage: "All",
    isBestseller: true,
    rxRequired: false,
    rating: 4.8,
    reviewsCount: 195,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "200 ml", price: 175, mrp: 200 },
      { size: "500 ml", price: 340, mrp: 390 }
    ],
    description: "Ayurvedic veterinary suspension with Mucuna pruriens. Strengthens bone density, teeth, and prevents rickets and calcium deficiency in pups and nursing mothers.",
    benefits: ["1:1 Optimum Calcium to Phosphorus ratio", "Enhanced with natural herbal extracts", "Prevents rickets and joint weakness", "Highly palatable sweet suspension"]
  },
  {
    id: "prod-11",
    name: "Petcare Nutricoat Advance Skin & Coat Tonic",
    brand: "Petcare",
    category: "pharmacy",
    subCategory: "Supplements",
    petType: "all",
    lifeStage: "All",
    isBestseller: false,
    rxRequired: false,
    rating: 4.7,
    reviewsCount: 84,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "200 ml", price: 320, mrp: 360 },
      { size: "400 ml", price: 580, mrp: 650 }
    ],
    description: "Scientific blend of Omega 6 and Omega 3 fatty acids, zinc, selenium, and biotin. Stops excessive hair shedding and imparts a glossy shine.",
    benefits: ["Reduces seasonal shedding drastically", "Relieves flaky dry dandruff", "Boosts fur luster and silkiness", "Easily mixed with daily food"]
  },
  {
    id: "prod-12",
    name: "Intas Kiskin Veterinary Antifungal & Antibacterial Skin Lotion",
    brand: "Intas",
    category: "pharmacy",
    subCategory: "Skin Care",
    petType: "all",
    lifeStage: "All",
    isBestseller: false,
    rxRequired: true,
    rating: 4.9,
    reviewsCount: 91,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "20 ml", price: 120, mrp: 135 },
      { size: "100 ml", price: 390, mrp: 440 }
    ],
    description: "Triple active lotion combining Clobetasol, Ofloxacin, Miconazole, and Zinc. Clinically proven against stubborn hot-spots, fungal ringworms, and mixed skin infections.",
    benefits: ["Rapidly calms redness and burning sensation", "Eradicates dermatophytes and yeasts", "Prevents secondary bacterial pustules", "Direct topical application"]
  },
  {
    id: "prod-13",
    name: "Drools Absolute Calcium Bone Treats (40 Pieces)",
    brand: "Drools",
    category: "treats",
    subCategory: "Calcium Treats",
    petType: "dog",
    lifeStage: "All",
    isBestseller: true,
    rxRequired: false,
    rating: 4.7,
    reviewsCount: 155,
    image: "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "Jar of 40 bones (300g)", price: 290, mrp: 350 },
      { size: "Jar of 80 bones (600g)", price: 540, mrp: 650 }
    ],
    description: "Delicious bone-shaped chewy treats enriched with bio-available calcium and phosphorus. Keeps dogs occupied while reinforcing healthy jaws.",
    benefits: ["Promotes healthy teeth and gums", "Satisfies dog's innate instinct to chew", "Fortified with essential vitamins", "Ideal rewarding treat during training"]
  },
  {
    id: "prod-14",
    name: "Premium Bentonite Clumping Cat Litter (Lavender Fresh)",
    brand: "Purepet",
    category: "cat-food",
    subCategory: "Litter",
    petType: "cat",
    lifeStage: "All",
    isBestseller: true,
    rxRequired: false,
    rating: 4.8,
    reviewsCount: 115,
    image: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "5 kg Bag", price: 399, mrp: 499 },
      { size: "10 kg Bag", price: 749, mrp: 950 }
    ],
    description: "99.9% dust-free ultra-clumping natural sodium bentonite litter. Locks away pungent ammonia odors with refreshing natural lavender fragrance.",
    benefits: ["Instant firm clumping for effortless scooping", "99.9% Dust-free prevents cat respiratory issues", "Continuous 14-day odor neutralization", "Gentle on sensitive feline paws"]
  },
  {
    id: "prod-15",
    name: "Indestructible Natural Rubber Dental Chewer Spiky Ball",
    brand: "Drools",
    category: "toys",
    subCategory: "Rubber Toys",
    petType: "dog",
    lifeStage: "All",
    isBestseller: false,
    rxRequired: false,
    rating: 4.8,
    reviewsCount: 68,
    image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "Medium (7.5 cm)", price: 220, mrp: 299 },
      { size: "Large (9 cm)", price: 310, mrp: 399 }
    ],
    description: "Non-toxic food-grade natural rubber chew ball with dental cleaning ridges and a built-in joyful squeaker. Great for fetch in the yard.",
    benefits: ["Cleans plaque while dog bites and chews", "Built-in squeaker stimulates playful drive", "Tear-resistant natural vulcanized rubber", "Bounces erratically for active exercise"]
  },
  {
    id: "prod-16",
    name: "Reflective Padded No-Pull Dog Harness with Leash Set",
    brand: "Royal Canin",
    category: "accessories",
    subCategory: "Harness",
    petType: "dog",
    lifeStage: "All",
    isBestseller: false,
    rxRequired: false,
    rating: 4.9,
    reviewsCount: 52,
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "Medium (Fits 12-25 kg)", price: 599, mrp: 799 },
      { size: "Large (Fits 25-45 kg)", price: 749, mrp: 999 }
    ],
    description: "Breathable oxford mesh padded harness that distributes pulling force evenly across the chest instead of the trachea. Includes 1.5m matching leash.",
    benefits: ["Zero-choke design protects pet neck", "3M High-visibility reflective stitching for night walks", "Heavy-duty zinc alloy D-rings", "Quick-release safety buckles"]
  },
  {
    id: "prod-17",
    name: "Taiyo Special Red Tropical Aquarium Fish Food Pellets",
    brand: "Drools",
    category: "small-pets",
    subCategory: "Fish Food",
    petType: "fish",
    lifeStage: "All",
    isBestseller: true,
    rxRequired: false,
    rating: 4.7,
    reviewsCount: 78,
    image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "100g Jar", price: 95, mrp: 120 },
      { size: "330g Economy Jar", price: 240, mrp: 290 }
    ],
    description: "Color-enhancing floating pellets with spirulina and astaxanthin. Does not cloud tank water and provides vibrant natural scales.",
    benefits: ["Enhances vivid reds and golds in aquarium fish", "Will not cloud clean tank water", "High in natural spirulina protein", "Floating pellets suited for top feeders"]
  },
  {
    id: "prod-18",
    name: "Vitapol Daily Balanced Seed Blend for Parrots & Birds",
    brand: "Purepet",
    category: "small-pets",
    subCategory: "Bird Food",
    petType: "birds",
    lifeStage: "All",
    isBestseller: false,
    rxRequired: false,
    rating: 4.8,
    reviewsCount: 45,
    image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "500g Pouch", price: 180, mrp: 220 },
      { size: "1 kg Pack", price: 340, mrp: 400 }
    ],
    description: "Triple-cleaned premium seed mix containing yellow millet, sunflower seeds, safflower, and dried berries for budgies, lovebirds, and cockatiels.",
    benefits: ["Rich in natural calcium and essential fatty acids", "No artificial coloring or preservatives", "Encourages natural foraging behavior", "Promotes bright plumage and beak strength"]
  },
  {
    id: "prod-19",
    name: "Versele-Laga Crispy Muesli Food for Rabbits & Guinea Pigs",
    brand: "Farmina N&D",
    category: "small-pets",
    subCategory: "Rabbit Food",
    petType: "rabbit",
    lifeStage: "All",
    isBestseller: false,
    rxRequired: false,
    rating: 4.8,
    reviewsCount: 39,
    image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "1 kg Bag", price: 420, mrp: 495 },
      { size: "2.75 kg Bag", price: 990, mrp: 1180 }
    ],
    description: "Gourmet fiber-rich crunchy muesli blend containing extruded vegetable pellets, crispy flakes, and Timothy hay stems for proper dental wear.",
    benefits: ["High crude fiber (16%) prevents gut stasis", "Natural roughage maintains optimal tooth wear", "Enriched with Vitamin C for immunity", "Tasty varied texture rabbits love"]
  },
  {
    id: "prod-20",
    name: "Orthopedic Memory Foam Washable Dog Bed & Lounger",
    brand: "Pedigree",
    category: "beds",
    subCategory: "Dog Beds",
    petType: "dog",
    lifeStage: "All",
    isBestseller: false,
    rxRequired: false,
    rating: 4.9,
    reviewsCount: 31,
    image: "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?w=600&auto=format&fit=crop&q=80",
    variants: [
      { size: "Medium (75 x 50 cm)", price: 1290, mrp: 1699 },
      { size: "Large (100 x 70 cm)", price: 1890, mrp: 2499 }
    ],
    description: "High density pressure-relieving memory foam mattress with water-resistant inner lining and machine-washable velvet cover.",
    benefits: ["Relieves pressure points for senior dogs & arthritis", "Removable zippered cover for easy washing", "Non-skid silicone dotted bottom", "Raised bolster edge for neck support"]
  }
];
