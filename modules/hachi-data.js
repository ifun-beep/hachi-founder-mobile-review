(function () {
  const s = document.currentScript;
  const base = (s && s.src) ? new URL('../', s.src).href.replace(/\/$/, '') : '';
  window.HACHI_ASSET_BASE = base;
})();
/* ==========================================================================
   Hachi Takoyaki Edmonton — Shared Culinary & Brand Data Module
   Single source of truth shared across all modular website prototypes.
   ========================================================================== */
window.HACHI_DATA = {
  brand: {
    name: 'Hachi Takoyaki',
    tagline: "Edmonton's favorite since 2021",
    founder: 'Chef Lineth',
    phone: '587-990-1391',
    phoneHref: 'tel:+15879901391',
    smsHref: 'sms:+15879901391',
    email: 'talkabouttakoyaki.ltd@gmail.com',
    website: 'https://hachitakoyaki.ca',
    websiteLabel: 'hachitakoyaki.ca',
    ubereats: 'https://www.ubereats.com/ca/store/hachi-takoyaki/hEP6Y_AJWXylIkCkH1Eb7w',
    streetfood: 'https://streetfoodapp.com/edmonton/hachi-takoyaki',
    instagram: 'https://www.instagram.com/hachitakoyaki_yeg/',
    instagramHandle: '@hachitakoyaki_yeg',
    tiktok: 'https://www.tiktok.com/@hachitakoyaki_yeg',
    tiktokHandle: '@hachitakoyaki_yeg',
    facebook: 'https://www.facebook.com/talk.about.takoyaki/',
    rating: '5.0 ★',
    press: [
      'Daily Hive Edmonton',
      'Edify Magazine',
      'Street Food App YEG',
      'City of Edmonton Approved Vendor'
    ]
  },

  photos: {
    logo: '/assets/images/brand/hachi-logo-transparent.png',
    hero: '/assets/images/photos-vibrant/hero-takoyaki.jpg',
    boat: '/assets/images/photos-vibrant/takoyaki-boat.jpg',
    griddleSteam: '/assets/images/photos-vibrant/takoyaki-griddle-steam.jpg',
    allFillings: '/assets/images/photos-v3/craft-all-fillings.jpg',
    cloudDrinks: '/assets/images/photos-vibrant/cloud-drinks.jpg',
    rollsBanner: '/assets/images/photos-vibrant/hachi-rolls.jpg',
    foodTruck: '/assets/images/photos-vibrant/takoyaki-boat.jpg'
  },

  craftSteps: [
    {
      step: '01',
      title: 'Savory House Batter',
      desc: 'Poured fresh onto oiled cast-iron pans for a crisp, delicate golden crust.',
      img: '/assets/images/photos-v3/craft-1-batter.jpg',
      alt: 'Pouring fresh savory dashi batter into a hot cast-iron takoyaki pan'
    },
    {
      step: '02',
      title: 'Generous Fillings & Pickled Ginger',
      desc: 'Loaded with octopus, crab, cheese, or veggies plus vibrant red pickled ginger inside every bite.',
      img: '/assets/images/photos-v3/craft-2-ginger.jpg',
      alt: 'Sprinkling vibrant red pickled ginger over sizzling takoyaki batter on cast iron'
    },
    {
      step: '03',
      title: 'Hand-Turned on Cast Iron',
      desc: 'Flipped carefully until perfectly round, piping hot, and caramelized all around.',
      img: '/assets/images/photos-v3/craft-3-flip.jpg',
      alt: 'Lifting a crisp golden takoyaki ball off the sizzling cast-iron griddle with wooden chopsticks'
    },
    {
      step: '04',
      title: 'Crowned to Order',
      desc: 'Finished with dark takoyaki glaze, your choice of 5 house mayos, smoky bonito & aonori.',
      img: '/assets/images/photos-v3/craft-4-drizzle.jpg',
      alt: 'Drizzling creamy Kewpie mayo from a triple-nozzle bottle over steaming golden takoyaki on slate'
    }
  ],

  sauces: [
    { id: 'classic', name: 'Classic Kewpie Mayo', color: '#FFF4D2', desc: 'Sweet-savory Osaka takoyaki glaze & creamy Japanese Kewpie mayo.' },
    { id: 'mild', name: 'Mild Mayo', color: '#F2A472', desc: 'Gentle, balanced warmth with a smooth, creamy savory finish.' },
    { id: 'spicy', name: 'Spicy Mayo', color: '#E64B28', desc: 'Zesty chili kick paired with rich creamy mayo drizzle.' },
    { id: 'garlic', name: 'Garlic Mayo', color: '#E9C265', desc: 'Savory roasted garlic mayo—rich, aromatic, and bold.' },
    { id: 'sesame', name: 'Sesame Mayo', color: '#B88652', desc: 'Nutty toasted sesame mayo with a velvety savory finish.' }
  ],

  menu: [
    /* Signature Takoyaki */
    {
      id: 'original',
      cat: 'takoyaki',
      title: 'Original Takoyaki',
      meta: 'House Classic',
      sizes: '4 · 6 · 8 · 32 pcs',
      desc: 'Tender diced octopus and red pickled ginger inside crisp golden batter—dressed with takoyaki glaze, Classic Kewpie Mayo, smoky bonito flakes, and aonori seaweed.',
      tags: ['Seafood', 'House Classic'],
      diet: ['seafood', 'bestseller'],
      img: '/assets/images/photos-vibrant/menu-original.jpg',
      alt: 'Original Takoyaki served in a checkered paper boat topped with glaze, Kewpie mayo, and bonito',
      atelierFilling: 'original'
    },
    {
      id: 'chizuyaki',
      cat: 'takoyaki',
      title: 'Chizuyaki',
      meta: 'Cheesy Favorite',
      sizes: '4 · 6 · 8 · 32 pcs',
      desc: 'Warm, gooey melted cheese nestled inside our crispy golden batter with red pickled ginger—zero seafood, pure comfort.',
      tags: ['No Seafood', 'Kid Friendly'],
      diet: ['no-seafood', 'bestseller'],
      img: '/assets/images/photos-vibrant/menu-chizuyaki.jpg',
      alt: 'Chizuyaki topped with creamy garlic mayo, takoyaki glaze, and savory seasoning',
      atelierFilling: 'chizuyaki'
    },
    {
      id: 'kaniyaki',
      cat: 'takoyaki',
      title: 'Kaniyaki',
      meta: 'Sweet Crab',
      sizes: '4 · 6 · 8 · 32 pcs',
      desc: 'Tender Japanese crab stick folded into hot crisp batter with red pickled ginger, finished with your choice of sauce and dancing bonito.',
      tags: ['Seafood'],
      diet: ['seafood'],
      img: '/assets/images/photos-vibrant/menu-kaniyaki.jpg',
      alt: 'Golden glazed Kaniyaki crab takoyaki served warm on an olivewood board',
      atelierFilling: 'kaniyaki'
    },
    {
      id: 'veggieyaki',
      cat: 'takoyaki',
      title: 'Veggieyaki',
      meta: 'Vegetarian',
      sizes: '4 · 6 · 8 · 32 pcs',
      desc: 'Savory mushrooms, sweet golden corn, and red pickled ginger inside crisp golden batter. Ask for no bonito flakes to keep it 100% vegetarian!',
      tags: ['Vegetarian Friendly', 'No Seafood'],
      diet: ['vegetarian', 'no-seafood'],
      img: '/assets/images/photos-vibrant/menu-veggieyaki.jpg',
      alt: 'Freshly poured Veggieyaki batter with red pickled ginger on cast iron',
      atelierFilling: 'veggieyaki'
    },
    {
      id: 'loaded',
      cat: 'takoyaki',
      title: 'Loaded Takoyaki',
      meta: 'All-In House Special',
      sizes: '4 · 6 · 8 · 32 pcs',
      desc: 'Everything in one indulgent bite: octopus, crab stick, melty cheese, mushroom, sweet corn, and red pickled ginger—dressed generously with your favorite sauce and toppings.',
      tags: ['Signature Loaded', 'Fan Favorite'],
      diet: ['seafood', 'bestseller'],
      img: '/assets/images/photos-vibrant/menu-loaded.jpg',
      alt: 'Halved Loaded Takoyaki revealing crispy golden shell and creamy generously filled center',
      atelierFilling: 'loaded'
    },

    /* Cloud Drinks & Refreshers */
    {
      id: 'ube-matcha-cloud',
      cat: 'drinks',
      title: 'Ube Matcha Cloud',
      meta: 'Signature Cloud',
      sizes: 'Iced 16 oz',
      desc: 'Earthy ceremonial Japanese matcha layered beneath a velvety, dreamy cloud of whipped purple ube cream—rich, balanced, and unmistakably Hachi.',
      tags: ['Signature Cloud', 'Fan Favorite'],
      diet: ['vegetarian', 'no-seafood', 'bestseller'],
      img: '/assets/images/photos-vibrant/menu-ube-cloud.jpg',
      alt: 'Ube Matcha Cloud Drink layered with whipped purple ube foam over iced matcha milk'
    },
    {
      id: 'matcha-cloud',
      cat: 'drinks',
      title: 'Matcha Strawberry Cloud',
      meta: 'Signature Cloud',
      sizes: 'Iced 16 oz',
      desc: 'Chilled strawberry milk crowned with rich, earthy whipped Japanese matcha foam—balanced, refreshing, and cooling alongside spicy takoyaki.',
      tags: ['Matcha', 'Signature Cloud'],
      diet: ['vegetarian', 'no-seafood', 'bestseller'],
      img: '/assets/images/photos-vibrant/menu-matcha-cloud.jpg',
      alt: 'Matcha Strawberry Cloud Drink layered with whipped green ceremonial matcha foam over strawberry milk'
    },
    {
      id: 'ube-cloud',
      cat: 'drinks',
      title: 'Strawberry Ube Cloud',
      meta: 'Crowd Favorite',
      sizes: 'Iced 16 oz',
      desc: 'Chilled creamy strawberry milk layered beneath a thick, dreamy cloud of whipped ube cream. Sweet, velvety, and crafted to pair with savory takoyaki.',
      tags: ['Signature Cloud', 'Fan Favorite'],
      diet: ['vegetarian', 'no-seafood', 'bestseller'],
      img: '/assets/images/photos-vibrant/menu-strawberry-ube.jpg',
      alt: 'Strawberry Ube Cloud Drink layered with whipped ube cloud foam over strawberry milk'
    },
    {
      id: 'honeydew',
      cat: 'drinks',
      title: 'Honeydew Refresher',
      meta: 'Iced Refresher',
      sizes: 'Iced 16 oz',
      desc: 'Crisp, lightly sweet chilled honeydew melon refresher over ice—super cooling on warm Edmonton market days.',
      tags: ['Refreshing'],
      diet: ['vegetarian', 'no-seafood'],
      img: '/assets/images/photos-vibrant/menu-honeydew.jpg',
      alt: 'Chilled green Honeydew Refresher served cold over ice'
    },
    {
      id: 'peach',
      cat: 'drinks',
      title: 'Peach Refresher',
      meta: 'Iced Refresher',
      sizes: 'Iced 16 oz',
      desc: 'Bright, juicy iced peach refresher bursting with sunny fruit flavor—the lightest way to wash down rich garlic mayo or cheesy takoyaki.',
      tags: ['Fruity'],
      diet: ['vegetarian', 'no-seafood'],
      img: '/assets/images/photos-vibrant/menu-peach.jpg',
      alt: 'Bright golden iced Peach Refresher served cold over ice'
    },

    /* Rolls, Street Specials & Sweets */
    {
      id: 'hachi-rolls',
      cat: 'specials',
      title: 'Hachi Rolls',
      meta: 'Crispy Favorite',
      sizes: 'Order Fresh',
      desc: 'Golden fried spring rolls packed with seasoned pork and crisp veggies, finished with a generous zig-zag drizzle of our creamy house garlic mayo.',
      tags: ['Fan Favorite', 'No Seafood'],
      diet: ['no-seafood', 'bestseller'],
      img: '/assets/images/photos-vibrant/menu-rolls.jpg',
      alt: 'Crispy golden Hachi Rolls drizzled with rich creamy sauce'
    },
    {
      id: 'quesabirria',
      cat: 'specials',
      title: 'Hachi Quesabirria Tacos',
      meta: 'Truck Special',
      sizes: 'Served w/ Consommé',
      desc: 'Rich, savory, melty slow-braised Halal beef street tacos griddled crisp and gluten-free, served hot with warm consommé—featured at select truck pop-ups and seasonal events.',
      tags: ['Halal & Gluten-Free', 'No Seafood'],
      diet: ['no-seafood', 'bestseller'],
      img: '/assets/images/photos-vibrant/menu-quesabirria.jpg',
      alt: 'Four crispy golden Hachi Quesabirria Tacos filled with braised beef, melted cheese, onion, and cilantro'
    },
    {
      id: 'hachi-soba',
      cat: 'specials',
      title: 'Hachi Soba',
      meta: 'Savory Noodles',
      sizes: 'Full Bowl',
      desc: 'Comforting Osaka-style stir-fried yakisoba tossed in savory sauce with crisp veggies, vibrant red pickled ginger, and smoky dancing bonito flakes.',
      tags: ['Street Classic'],
      diet: ['no-seafood'],
      img: '/assets/images/photos-vibrant/menu-soba.jpg',
      alt: 'Savory stir-fried Hachi Soba noodles topped with red pickled ginger and dancing bonito flakes'
    },
    {
      id: 'hachi-glaze',
      cat: 'specials',
      title: 'Hachi Glaze',
      meta: 'Hearty Rice Bowl',
      sizes: 'Full Bowl',
      desc: 'Fluffy steamed rice crowned with rich house-glazed savory bites, toasted sesame, and creamy mayo drizzle—crafted for big appetites.',
      tags: ['Hearty Bowl'],
      diet: ['no-seafood'],
      img: '/assets/images/photos-vibrant/menu-glaze.jpg',
      alt: 'Steaming rice bowl topped with house-glazed savory bites and creamy mayo drizzle'
    },
    {
      id: 'tiramisu',
      cat: 'specials',
      title: 'House Tiramisu',
      meta: 'Sweet Treat',
      sizes: 'Small Batch',
      desc: 'Creamy, delicate layered tiramisu made fresh in small batches—the coziest dessert to end your Hachi meal.',
      tags: ['Dessert', 'Vegetarian Friendly'],
      diet: ['vegetarian', 'no-seafood'],
      img: '',
      placeholderLabel: 'Photo Slot · House Tiramisu',
      alt: 'House Tiramisu placeholder'
    }
  ],

  reviews: [
    {
      quote: 'The best takoyaki in town — hot, crispy on the outside, creamy inside, and packed with flavor!',
      author: 'Edmonton Customer',
      source: '5.0 ★ Local Review'
    },
    {
      quote: 'The Garlic Mayo Chizuyaki + Strawberry Ube Cloud combo is unreal. We hunt down their truck every weekend!',
      author: 'YEG Street Food Fan',
      source: 'Instagram Community'
    },
    {
      quote: 'We ordered 32-piece Party Packs for our office lunch and every single piece vanished in ten minutes.',
      author: 'Downtown Edmonton Team',
      source: 'Corporate Catering'
    }
  ]
};

(function () {
  const base = window.HACHI_ASSET_BASE || '';
  if (!base) return;
  function prefix(o) {
    if (!o || typeof o !== 'object') return;
    for (const k of Object.keys(o)) {
      const v = o[k];
      if (typeof v === 'string' && v.startsWith('/assets/')) o[k] = base + v;
      else if (v && typeof v === 'object') prefix(v);
    }
  }
  prefix(window.HACHI_DATA);
})();
