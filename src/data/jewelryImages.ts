export interface JewelryPresetImage {
  id: string;
  title: string;
  category: 'Earrings & Drops' | 'Bangles & Bracelets' | 'Necklaces & Chains' | 'Complete Jewellery Sets' | 'Studio Details' | 'Model Lifestyle';
  imageUrl: string;
  thumbnailUrl: string;
  tags: string[];
}

export const JEWELRY_PRESET_IMAGES: JewelryPresetImage[] = [
  // --- EARRINGS & DROPS ---
  {
    id: 'preset-agate-drop-1',
    title: 'Emerald Green Agate Tear Drops',
    category: 'Earrings & Drops',
    imageUrl: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=300&q=80',
    tags: ['agate', 'emerald', 'drops', 'danglers', 'green']
  },
  {
    id: 'preset-agate-drop-2',
    title: 'Warm Amber Agate Double Drops',
    category: 'Earrings & Drops',
    imageUrl: 'https://images.unsplash.com/photo-1611591475155-4286fa7c2e7f?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1611591475155-4286fa7c2e7f?auto=format&fit=crop&w=300&q=80',
    tags: ['agate', 'amber', 'gold', 'drops']
  },
  {
    id: 'preset-butterfly-clipon',
    title: 'Korean Butterfly Cut Crystal Clip-on',
    category: 'Earrings & Drops',
    imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=300&q=80',
    tags: ['korean', 'butterfly', 'clip-on', 'crystal', 'silver']
  },
  {
    id: 'preset-pearl-stud-1',
    title: 'Lustrous Mother of Pearl Minimal Studs',
    category: 'Earrings & Drops',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=300&q=80',
    tags: ['pearl', 'mother of pearl', 'studs', 'minimal']
  },
  {
    id: 'preset-pearl-stud-2',
    title: 'Surgical Steel Solitaire Pearl Studs',
    category: 'Earrings & Drops',
    imageUrl: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=300&q=80',
    tags: ['pearl', 'steel', 'daily wear', 'classic']
  },
  {
    id: 'preset-crystal-floral',
    title: 'Artisan Crystal Floral Cluster Drops',
    category: 'Earrings & Drops',
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=300&q=80',
    tags: ['crystal', 'floral', 'antique gold', 'festive']
  },
  {
    id: 'preset-silver-tassel',
    title: 'Cascading Seoul Silver Linear Tassels',
    category: 'Earrings & Drops',
    imageUrl: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=300&q=80',
    tags: ['tassel', 'linear', 'silver', 'korean']
  },
  {
    id: 'preset-oxidised-jhumka-1',
    title: 'Bengali Tribal Oxidised Silver Jhumkas',
    category: 'Earrings & Drops',
    imageUrl: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=300&q=80',
    tags: ['jhumka', 'oxidised silver', 'ethnic', 'ghungroo']
  },
  {
    id: 'preset-oxidised-jhumka-2',
    title: 'Antique Steel Filigree Jhumki',
    category: 'Earrings & Drops',
    imageUrl: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=300&q=80',
    tags: ['jhumki', 'filigree', 'steel', 'antique']
  },
  {
    id: 'preset-chandbali-peacock',
    title: 'Royal Peacock Motif Agate Chandbalis',
    category: 'Earrings & Drops',
    imageUrl: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=300&q=80',
    tags: ['chandbali', 'peacock', 'kundan', 'festive']
  },
  {
    id: 'preset-cz-huggies',
    title: 'Micro-Pave Cubic Zirconia Huggie Hoops',
    category: 'Earrings & Drops',
    imageUrl: 'https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=300&q=80',
    tags: ['hoop', 'cz', 'diamond', 'huggies']
  },

  // --- BANGLES & BRACELETS ---
  {
    id: 'preset-bangle-emerald-gold',
    title: 'Emerald Zirconia 18K Gold Plated Bangles',
    category: 'Bangles & Bracelets',
    imageUrl: 'https://images.unsplash.com/photo-1611591475155-4286fa7c2e7f?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1611591475155-4286fa7c2e7f?auto=format&fit=crop&w=300&q=80',
    tags: ['bangles', 'emerald', 'gold', 'zirconia']
  },
  {
    id: 'preset-bracelet-link-silver',
    title: 'High-Polish Interlocking Rhodium Chain Bracelet',
    category: 'Bangles & Bracelets',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=300&q=80',
    tags: ['bracelet', 'chain', 'silver', 'rhodium']
  },
  {
    id: 'preset-bracelet-cuff-oxidised',
    title: 'Carved Oxidised Silver Open Cuff Kada',
    category: 'Bangles & Bracelets',
    imageUrl: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=300&q=80',
    tags: ['cuff', 'kada', 'oxidised silver', 'carved']
  },
  {
    id: 'preset-bracelet-agate-gold',
    title: 'Natural Agate Oval 18K Gold Plated Bangle',
    category: 'Bangles & Bracelets',
    imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=300&q=80',
    tags: ['agate', 'gold bangle', 'adjustable', 'filigree']
  },

  // --- NECKLACES & CHAINS ---
  {
    id: 'preset-necklace-choker-stone',
    title: 'Brass Plated Natural Stone Heritage Choker',
    category: 'Necklaces & Chains',
    imageUrl: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=300&q=80',
    tags: ['choker', 'necklace', 'heritage', 'kundan', 'bridal']
  },
  {
    id: 'preset-necklace-multistrand-gold',
    title: 'Layered Pure Brass Multi-Strand Gold Chain',
    category: 'Necklaces & Chains',
    imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=300&q=80',
    tags: ['multi-strand', 'layered', 'gold chain', 'brass']
  },
  {
    id: 'preset-necklace-rani-haar',
    title: 'Long Tribal Oxidised Silver Rani Haar Beaded Chain',
    category: 'Necklaces & Chains',
    imageUrl: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=300&q=80',
    tags: ['rani haar', 'long necklace', 'oxidised silver', 'agate beads']
  },

  // --- COMPLETE JEWELLERY SETS ---
  {
    id: 'preset-set-oxidised-combo-3pc',
    title: 'Complete 3-Piece Festive Oxidised Combo Set',
    category: 'Complete Jewellery Sets',
    imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=300&q=80',
    tags: ['combo set', '3 piece', 'necklace set', 'jhumki set']
  },
  {
    id: 'preset-set-bridal-kundan',
    title: 'Grand Royal Kundan Polki Choker & Earring Ensemble',
    category: 'Complete Jewellery Sets',
    imageUrl: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=300&q=80',
    tags: ['bridal', 'kundan', 'polki', 'wedding set']
  },

  // --- STUDIO & EDITORIAL DETAILS ---
  {
    id: 'preset-detail-gemstones',
    title: 'Faceted Gemstones & Micro-Pave Studio Close-up',
    category: 'Studio Details',
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=300&q=80',
    tags: ['gemstones', 'macro', 'craftsmanship', 'detail']
  },
  {
    id: 'preset-detail-box-packaging',
    title: 'Luxury Velvet Cushioned Packaging & Care Box',
    category: 'Studio Details',
    imageUrl: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1000&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=300&q=80',
    tags: ['box', 'packaging', 'unboxing', 'gift']
  }
];
