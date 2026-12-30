import type { Recipe } from '../types/recipe';

export const RECIPES_PART_1: Recipe[] = [
  // ── BANGLADESH (Featured Heritage) ──────────────────────────────────────
  {
    id: 'bd-kacchi-biryani',
    plateNumber: '01',
    name: 'Old Dhaka Kacchi Biryani',
    nativeName: 'কাচ্চি বিরিয়ানি',
    country: 'Bangladesh',
    countryCode: 'BGD',
    region: 'South Asia',
    category: 'Rice Feast',
    summary:
      'Marinated raw mutton sealed under fragrant saffron basmati rice, golden fried potatoes, and crisp beresta onions.',
    culturalNote:
      'Old Dhaka’s crown jewel of wedding feasts. "Kacchi" means raw — meat and parboiled rice steam together inside a dough-sealed brass handi so every grain drinks in spiced marrow and saffron.',
    prepMinutes: 45,
    cookMinutes: 90,
    servings: 4,
    difficulty: 'Traditional',
    dietary: ['Halal', 'Gluten-Free', 'Spicy'],
    imageUrl: '/src/assets/images/hero_kacchi_biryani_1798636407090.jpg',
    plateMotif: 'rice',
    plateTone: '#1D352B',
    featured: true,
    ingredients: [
      { id: 'kb-1', item: 'bone-in mutton shoulder, cut large', amount: 800, unit: 'g' },
      { id: 'kb-2', item: 'aged basmati rice, soaked 30 min', amount: 500, unit: 'g' },
      { id: 'kb-3', item: 'plain yogurt, whisked', amount: 180, unit: 'g' },
      { id: 'kb-4', item: 'Yukon potatoes, halved and browned', amount: 300, unit: 'g' },
      { id: 'kb-5', item: 'fried crispy shallots (beresta)', amount: 120, unit: 'g' },
      { id: 'kb-6', item: 'ghee, melted', amount: 90, unit: 'ml' },
      { id: 'kb-7', item: 'warm milk steeped with saffron', amount: 120, unit: 'ml' },
      { id: 'kb-8', item: 'ginger-garlic paste', amount: 3, unit: 'tbsp' },
      { id: 'kb-9', item: 'green cardamom pods & cloves', amount: 10, unit: 'pieces' },
      { id: 'kb-10', item: 'ground mace, nutmeg & shahi jeera', amount: 2, unit: 'tsp' },
      { id: 'kb-11', item: 'dried sour plums (alu bokhara)', amount: 6, unit: 'pieces' },
      { id: 'kb-12', item: 'kewra water', amount: 1, unit: 'tbsp' },
    ],
    steps: [
      {
        id: 'kb-s1',
        title: 'Marinate the mutton',
        instruction:
          'Combine mutton, yogurt, ginger-garlic paste, half the beresta, mace, nutmeg, salt, and 1 tbsp ghee. Cover and marinate for 2 hours so the spices tenderize the meat.',
      },
      {
        id: 'kb-s2',
        title: 'Parboil the basmati rice',
        instruction:
          'Bring salted water with cardamom pods and cloves to a rolling boil. Add soaked rice and cook for 5 minutes until 70% tender, then drain promptly.',
      },
      {
        id: 'kb-s3',
        title: 'Layer the brass handi',
        instruction:
          'Spread the marinated mutton across the bottom of a heavy pot. Tuck in browned potatoes, alu bokhara, remaining beresta, and mint leaves. Spoon the parboiled rice evenly over top.',
      },
      {
        id: 'kb-s4',
        title: 'Perfume and seal',
        instruction:
          'Drizzle saffron milk, remaining ghee, and kewra water over the rice. Seal the lid tightly with flour dough or folded foil so no steam escapes.',
      },
      {
        id: 'kb-s5',
        title: 'Slow dum steam',
        instruction:
          'Set over high heat for 8 minutes, then lower to gentle heat for 65 minutes on a heavy skillet diffuser. Rest off the heat for 15 minutes before gently folding upward from the bottom.',
      },
    ],
  },
  {
    id: 'bd-shorshe-ilish',
    plateNumber: '02',
    name: 'Shorshe Ilish',
    nativeName: 'সর্ষে ইলিশ',
    country: 'Bangladesh',
    countryCode: 'BGD',
    region: 'South Asia',
    category: 'Fish Curry',
    summary:
      'Silvery Padma hilsa steaks gently simmered in freshly ground yellow mustard, poppy seed, and raw mustard oil.',
    culturalNote:
      'The national fish of Bangladesh, celebrated during monsoon rains and Pohela Boishakh. Freshly ground mustard and pungent cold-pressed oil balance the rich, delicate fat of hilsa.',
    prepMinutes: 20,
    cookMinutes: 20,
    servings: 4,
    difficulty: 'Medium',
    dietary: ['Halal', 'Gluten-Free', 'Seafood', 'Spicy'],
    imageUrl: '/src/assets/images/dish_shorshe_ilish_1798636406611.jpg',
    plateMotif: 'fish',
    plateTone: '#2D3A24',
    featured: true,
    ingredients: [
      { id: 'si-1', item: 'hilsa (ilish) fish steaks', amount: 700, unit: 'g' },
      { id: 'si-2', item: 'yellow mustard seeds, soaked', amount: 45, unit: 'g' },
      { id: 'si-3', item: 'black mustard seeds, soaked', amount: 15, unit: 'g' },
      { id: 'si-4', item: 'white poppy seeds (posto)', amount: 2, unit: 'tbsp' },
      { id: 'si-5', item: 'cold-pressed mustard oil', amount: 60, unit: 'ml' },
      { id: 'si-6', item: 'green chilies, slit lengthwise', amount: 5, unit: 'pieces' },
      { id: 'si-7', item: 'turmeric powder', amount: 1.5, unit: 'tsp' },
      { id: 'si-8', item: 'nigella seeds (kalojira)', amount: 0.5, unit: 'tsp' },
      { id: 'si-9', item: 'warm water', amount: 240, unit: 'ml' },
    ],
    steps: [
      {
        id: 'si-s1',
        title: 'Grind the mustard paste',
        instruction:
          'Blend soaked yellow and black mustard seeds, poppy seeds, 2 green chilies, and a pinch of salt with a splash of water into a velvety, lump-free paste.',
      },
      {
        id: 'si-s2',
        title: 'Season the hilsa',
        instruction:
          'Rub the hilsa steaks gently with half the turmeric, salt, and 1 tbsp mustard oil. Rest for 10 minutes so the delicate flesh holds together.',
      },
      {
        id: 'si-s3',
        title: 'Temper the oil',
        instruction:
          'Heat remaining mustard oil in a wide shallow pan until shimmering. Add nigella seeds and remaining slit chilies for 20 seconds until aromatic.',
      },
      {
        id: 'si-s4',
        title: 'Simmer gently',
        instruction:
          'Whisk the mustard paste, remaining turmeric, and warm water into the pan. Slide in the fish steaks, cover, and simmer on low heat for 12 minutes, turning once carefully.',
      },
      {
        id: 'si-s5',
        title: 'Finish with raw oil',
        instruction:
          'Remove from heat, drizzle 1 tbsp raw mustard oil over the glistening gravy, and serve immediately beside hot steamed white rice.',
      },
    ],
  },
  {
    id: 'bd-bhuna-khichuri',
    plateNumber: '03',
    name: 'Bhuna Khichuri',
    nativeName: 'ভুনা খিচুড়ি',
    country: 'Bangladesh',
    countryCode: 'BGD',
    region: 'South Asia',
    category: 'Comfort Rice',
    summary:
      'Fluffy aromatic chinigura rice toasted with golden roasted moong lentils, whole warm spices, and ghee.',
    culturalNote:
      'Whenever monsoon clouds gather over Dhaka, kitchens across the country instinctively roast moong dal for bhuna khichuri, traditionally served alongside begun bhaja and beef bhuna.',
    prepMinutes: 15,
    cookMinutes: 35,
    servings: 4,
    difficulty: 'Easy',
    dietary: ['Vegetarian', 'Halal', 'Gluten-Free'],
    plateMotif: 'rice',
    plateTone: '#363222',
    ingredients: [
      { id: 'bk-1', item: 'aromatic chinigura or kalijira rice', amount: 300, unit: 'g' },
      { id: 'bk-2', item: 'split yellow moong dal', amount: 150, unit: 'g' },
      { id: 'bk-3', item: 'red onion, finely sliced', amount: 120, unit: 'g' },
      { id: 'bk-4', item: 'ghee', amount: 45, unit: 'ml' },
      { id: 'bk-5', item: 'ginger paste', amount: 1.5, unit: 'tbsp' },
      { id: 'bk-6', item: 'turmeric & cumin powder', amount: 2, unit: 'tsp' },
      { id: 'bk-7', item: 'cinnamon stick, bay leaf & cardamom', amount: 6, unit: 'pieces' },
      { id: 'bk-8', item: 'boiling water', amount: 850, unit: 'ml' },
    ],
    steps: [
      {
        id: 'bk-s1',
        title: 'Dry-roast the lentils',
        instruction:
          'Toast moong dal in a dry pan over medium heat for 4 minutes until pale golden and nutty. Rinse rice and roasted dal together, then drain completely.',
      },
      {
        id: 'bk-s2',
        title: 'Bloom the spices',
        instruction:
          'Melt ghee in a heavy pot. Fry cinnamon, bay leaf, cardamom, and sliced onions for 6 minutes until lightly golden. Stir in ginger paste, turmeric, and cumin.',
      },
      {
        id: 'bk-s3',
        title: 'Toast grains and steam',
        instruction:
          'Fold in drained rice and lentils, stirring for 3 minutes until glossy. Pour in boiling water and salt, cover tightly, and simmer on lowest heat for 18 minutes.',
      },
      {
        id: 'bk-s4',
        title: 'Rest and fluff',
        instruction:
          'Leave covered off the heat for 5 minutes. Fluff gently with a fork and serve hot with fried eggplant and lime.',
      },
    ],
  },
  {
    id: 'bd-beef-tehari',
    plateNumber: '04',
    name: 'Old Dhaka Beef Tehari',
    nativeName: 'পুরান ঢাকার তেহারি',
    country: 'Bangladesh',
    countryCode: 'BGD',
    region: 'South Asia',
    category: 'Rice Feast',
    summary:
      'Bite-sized spiced beef cooked in sharp mustard oil and folded directly with pearl-short chinigura rice and green chilies.',
    culturalNote:
      'Distinct from kacchi biryani because it uses pungent mustard oil instead of heavy ghee and small beef cubes steeped with crushed whole chilies.',
    prepMinutes: 25,
    cookMinutes: 60,
    servings: 5,
    difficulty: 'Medium',
    dietary: ['Halal', 'Gluten-Free', 'Spicy'],
    plateMotif: 'spice',
    plateTone: '#2E2320',
    ingredients: [
      { id: 'bt-1', item: 'beef chuck, diced into small cubes', amount: 750, unit: 'g' },
      { id: 'bt-2', item: 'chinigura rice, washed and drained', amount: 500, unit: 'g' },
      { id: 'bt-3', item: 'mustard oil', amount: 110, unit: 'ml' },
      { id: 'bt-4', item: 'plain yogurt', amount: 120, unit: 'g' },
      { id: 'bt-5', item: 'yellow onions, thinly sliced', amount: 200, unit: 'g' },
      { id: 'bt-6', item: 'whole green chilies', amount: 10, unit: 'pieces' },
      { id: 'bt-7', item: 'ginger-garlic paste', amount: 2.5, unit: 'tbsp' },
      { id: 'bt-8', item: 'hot water', amount: 900, unit: 'ml' },
    ],
    steps: [
      {
        id: 'bt-s1',
        title: 'Cook the spiced beef',
        instruction:
          'Heat mustard oil until smoking lightly, cool briefly, and soften onions. Add beef, ginger-garlic paste, yogurt, and warm garam masala. Braise covered for 35 minutes until tender.',
      },
      {
        id: 'bt-s2',
        title: 'Separate spiced oil',
        instruction:
          'Lift the beef and half the flavored oil out into the cooking pot. Toast the drained chinigura rice in the spiced oil for 3 minutes until fragrant.',
      },
      {
        id: 'bt-s3',
        title: 'Combine and finish on dum',
        instruction:
          'Add hot water, beef, and whole green chilies. Simmer uncovered until water levels with rice, then cover tightly on lowest heat for 18 minutes.',
      },
    ],
  },

  // ── SOUTH ASIA ──────────────────────────────────────────────────────────
  {
    id: 'in-masala-dosa',
    plateNumber: '05',
    name: 'Crisp Masala Dosa',
    nativeName: 'मसाला डोसा',
    country: 'India',
    countryCode: 'IND',
    region: 'South Asia',
    category: 'Savory Crepe',
    summary:
      'Fermented rice-and-lentil crepe griddled lace-crisp around a golden curry-leaf potato filling.',
    culturalNote:
      'A South Indian breakfast pillar whose gentle overnight fermentation creates tangy depth and a blistered mahogany crust.',
    prepMinutes: 30,
    cookMinutes: 25,
    servings: 4,
    difficulty: 'Medium',
    dietary: ['Vegetarian', 'Halal', 'Gluten-Free'],
    plateMotif: 'bread',
    plateTone: '#332C22',
    ingredients: [
      { id: 'md-1', item: 'fermented dosa batter', amount: 600, unit: 'ml' },
      { id: 'md-2', item: 'boiled potatoes, roughly mashed', amount: 450, unit: 'g' },
      { id: 'md-3', item: 'onion, thinly sliced', amount: 120, unit: 'g' },
      { id: 'md-4', item: 'mustard seeds & urad dal', amount: 2, unit: 'tsp' },
      { id: 'md-5', item: 'fresh curry leaves', amount: 12, unit: 'pieces' },
      { id: 'md-6', item: 'ghee or neutral oil', amount: 45, unit: 'ml' },
    ],
    steps: [
      {
        id: 'md-s1',
        title: 'Temper the potato masala',
        instruction:
          'Pop mustard seeds and urad dal in hot oil. Fry curry leaves, onions, and turmeric for 5 minutes. Fold in mashed potatoes and warm water until plush.',
      },
      {
        id: 'md-s2',
        title: 'Spread paper-thin crepes',
        instruction:
          'Pour a ladle of batter onto a seasoned cast-iron tawa and spiral outward into a wide thin circle. Drizzle ghee around the edges and cook for 3 minutes until golden.',
      },
      {
        id: 'md-s3',
        title: 'Fill and fold',
        instruction:
          'Spoon potato masala down the center, roll neatly, and serve hot with coconut chutney and tangy sambar.',
      },
    ],
  },
  {
    id: 'pk-chapli-kebab',
    plateNumber: '06',
    name: 'Peshawari Chapli Kebab',
    nativeName: 'چپلی کباب',
    country: 'Pakistan',
    countryCode: 'PAK',
    region: 'South Asia',
    category: 'Grill & Skillet',
    summary:
      'Flat, crisp-edged minced beef patties studded with crushed coriander, pomegranate seeds, and fresh tomato slices.',
    culturalNote:
      'Born along the historic Khyber Pass in Peshawar, these wide patties owe their crisp char to toasted maize flour and coarse-ground whole spices.',
    prepMinutes: 20,
    cookMinutes: 15,
    servings: 4,
    difficulty: 'Easy',
    dietary: ['Halal', 'Spicy'],
    plateMotif: 'grill',
    plateTone: '#362624',
    ingredients: [
      { id: 'ck-1', item: 'beef mince (20% fat)', amount: 600, unit: 'g' },
      { id: 'ck-2', item: 'red onion, grated and squeezed dry', amount: 150, unit: 'g' },
      { id: 'ck-3', item: 'dried pomegranate seeds (anardana)', amount: 2, unit: 'tbsp' },
      { id: 'ck-4', item: 'roasted maize flour', amount: 45, unit: 'g' },
      { id: 'ck-5', item: 'crushed coriander & cumin seeds', amount: 2, unit: 'tbsp' },
      { id: 'ck-6', item: 'plum tomato, thinly sliced', amount: 120, unit: 'g' },
    ],
    steps: [
      {
        id: 'ck-s1',
        title: 'Bind the spiced mince',
        instruction:
          'Knead beef mince with onion, anardana, crushed seeds, chopped green chilies, cilantro, salt, and maize flour until tacky and cohesive.',
      },
      {
        id: 'ck-s2',
        title: 'Press and sear',
        instruction:
          'Flatten into wide thin discs and gently press one tomato slice into each patty. Shallow-fry in hot oil for 4 minutes per side until deeply browned.',
      },
    ],
  },
  {
    id: 'np-momos',
    plateNumber: '07',
    name: 'Steamed Nepali Momos',
    nativeName: 'मःम',
    country: 'Nepal',
    countryCode: 'NPL',
    region: 'South Asia',
    category: 'Dumplings',
    summary:
      'Delicately pleated Himalayan dumplings filled with ginger-scallion chicken and served beside roasted sesame tomato achar.',
    culturalNote:
      'Enjoyed from Kathmandu street stalls to family gatherings across the foothills, paired with vibrant roasted chili-tomato dipping sauce.',
    prepMinutes: 35,
    cookMinutes: 15,
    servings: 4,
    difficulty: 'Medium',
    dietary: ['Halal', 'Spicy'],
    plateMotif: 'dumpling',
    plateTone: '#2D2A32',
    ingredients: [
      { id: 'nm-1', item: 'all-purpose flour (for wrappers)', amount: 300, unit: 'g' },
      { id: 'nm-2', item: 'minced chicken thigh', amount: 400, unit: 'g' },
      { id: 'nm-3', item: 'scallions & cilantro, minced', amount: 80, unit: 'g' },
      { id: 'nm-4', item: 'fresh ginger & garlic, grated', amount: 2, unit: 'tbsp' },
      { id: 'nm-5', item: 'roasted sesame tomato chutney', amount: 120, unit: 'ml' },
    ],
    steps: [
      {
        id: 'nm-s1',
        title: 'Make silky dough',
        instruction:
          'Mix flour, salt, and warm water into a smooth dough. Knead for 6 minutes and rest covered for 20 minutes.',
      },
      {
        id: 'nm-s2',
        title: 'Season and pleat',
        instruction:
          'Combine chicken, scallions, ginger, garlic, turmeric, and a splash of warm oil. Roll thin rounds, place a spoonful inside, and pleat snugly.',
      },
      {
        id: 'nm-s3',
        title: 'Steam until glossy',
        instruction:
          'Arrange in an oiled steamer basket and steam over boiling water for 12 minutes. Serve piping hot with tomato achar.',
      },
    ],
  },

  // ── EAST ASIA ───────────────────────────────────────────────────────────
  {
    id: 'jp-shoyu-ramen',
    plateNumber: '08',
    name: 'Tokyo Shoyu Ramen',
    nativeName: '醤油ラーメン',
    country: 'Japan',
    countryCode: 'JPN',
    region: 'East Asia',
    category: 'Noodle Soup',
    summary:
      'Clear amber chicken-and-kombu broth layered over aged soy tare, springy noodles, jammy egg, and nori.',
    culturalNote:
      'Tokyo’s original ramen style balances clear dashi umami with crisp aromatics and silky marinated egg yolk.',
    prepMinutes: 25,
    cookMinutes: 45,
    servings: 2,
    difficulty: 'Medium',
    dietary: ['Seafood'],
    imageUrl: '/src/assets/images/dish_tokyo_ramen_1798636406853.jpg',
    plateMotif: 'noodle',
    plateTone: '#25292E',
    featured: true,
    ingredients: [
      { id: 'jr-1', item: 'fresh alkaline ramen noodles', amount: 260, unit: 'g' },
      { id: 'jr-2', item: 'rich chicken & kombu broth', amount: 850, unit: 'ml' },
      { id: 'jr-3', item: 'soy sauce (shoyu) tare', amount: 60, unit: 'ml' },
      { id: 'jr-4', item: 'mirin', amount: 2, unit: 'tbsp' },
      { id: 'jr-5', item: 'soft-boiled marinated eggs', amount: 2, unit: 'pieces' },
      { id: 'jr-6', item: 'sliced braised chashu or roast chicken', amount: 160, unit: 'g' },
      { id: 'jr-7', item: 'roasted nori sheets & scallions', amount: 2, unit: 'pieces' },
    ],
    steps: [
      {
        id: 'jr-s1',
        title: 'Build the tare base',
        instruction:
          'Simmer shoyu, mirin, and a square of dried kombu gently for 5 minutes without boiling, then divide between two warmed stoneware bowls.',
      },
      {
        id: 'jr-s2',
        title: 'Heat the clear broth',
        instruction:
          'Bring chicken and kombu stock to a lively simmer for 10 minutes with smashed garlic and ginger slices, then ladle into the bowls over tare.',
      },
      {
        id: 'jr-s3',
        title: 'Cook noodles al dente',
        instruction:
          'Boil fresh ramen noodles for 2 minutes until springy. Drain briskly and tuck neatly into each steaming bowl.',
      },
      {
        id: 'jr-s4',
        title: 'Compose toppings',
        instruction:
          'Arrange sliced chashu, halved jammy egg, crisp bamboo shoots, ribboned scallions, and a sheet of nori just before serving.',
      },
    ],
  },
  {
    id: 'kr-bibimbap',
    plateNumber: '09',
    name: 'Dolsot Bibimbap',
    nativeName: '돌솥 비빔밥',
    country: 'South Korea',
    countryCode: 'KOR',
    region: 'East Asia',
    category: 'Rice Bowl',
    summary:
      'Steamed short-grain rice arranged with colorful seasoned namul vegetables, marinated beef, fried egg, and gochujang.',
    culturalNote:
      '"Bibimbap" translates literally to mixed rice—each vegetable is blanched or sautéed separately before uniting in a sesame-scented bowl.',
    prepMinutes: 30,
    cookMinutes: 20,
    servings: 2,
    difficulty: 'Easy',
    dietary: ['Halal', 'Spicy'],
    plateMotif: 'rice',
    plateTone: '#2E2A26',
    ingredients: [
      { id: 'kr-1', item: 'cooked short-grain rice', amount: 380, unit: 'g' },
      { id: 'kr-2', item: 'spinach & soybean sprouts', amount: 200, unit: 'g' },
      { id: 'kr-3', item: 'julienned carrots & zucchini', amount: 160, unit: 'g' },
      { id: 'kr-4', item: 'thinly sliced beef sirloin', amount: 180, unit: 'g' },
      { id: 'kr-5', item: 'gochujang chili paste', amount: 2, unit: 'tbsp' },
      { id: 'kr-6', item: 'toasted sesame oil', amount: 2, unit: 'tbsp' },
      { id: 'kr-7', item: 'fresh eggs', amount: 2, unit: 'pieces' },
    ],
    steps: [
      {
        id: 'kr-s1',
        title: 'Season each namul',
        instruction:
          'Blanch spinach and sprouts separately for 2 minutes, squeeze dry, and dress with garlic and sesame oil. Quickly sauté carrot and zucchini strips with salt.',
      },
      {
        id: 'kr-s2',
        title: 'Sear beef and fry eggs',
        instruction:
          'Stir-fry beef with soy sauce, garlic, and brown sugar for 3 minutes until caramelized. Fry two sunny-side-up eggs with crisp edges.',
      },
      {
        id: 'kr-s3',
        title: 'Arrange and mix tableside',
        instruction:
          'Fan vegetables and beef in distinct wedges over hot rice, crown with the fried egg, and spoon gochujang over top.',
      },
    ],
  },
  {
    id: 'cn-mapo-tofu',
    plateNumber: '10',
    name: 'Sichuan Mapo Tofu',
    nativeName: '麻婆豆腐',
    country: 'China',
    countryCode: 'CHN',
    region: 'East Asia',
    category: 'Tofu & Braise',
    summary:
      'Silken tofu gently braised in ruby doubanjiang chili-bean sauce scented with numbing roasted Sichuan peppercorns.',
    culturalNote:
      'Celebrated in Chengdu for its signature "mala" balance—aromatic heat layered with tingling citrusy peppercorn fragrance.',
    prepMinutes: 15,
    cookMinutes: 20,
    servings: 4,
    difficulty: 'Easy',
    dietary: ['Spicy'],
    plateMotif: 'stew',
    plateTone: '#3B2320',
    ingredients: [
      { id: 'cn-1', item: 'soft silken tofu, cubed', amount: 450, unit: 'g' },
      { id: 'cn-2', item: 'fermented broad-bean paste (doubanjiang)', amount: 2.5, unit: 'tbsp' },
      { id: 'cn-3', item: 'minced mushrooms or beef', amount: 150, unit: 'g' },
      { id: 'cn-4', item: 'roasted Sichuan peppercorns, ground', amount: 1.5, unit: 'tsp' },
      { id: 'cn-5', item: 'garlic & ginger, finely minced', amount: 2, unit: 'tbsp' },
      { id: 'cn-6', item: 'stock', amount: 300, unit: 'ml' },
    ],
    steps: [
      {
        id: 'cn-s1',
        title: 'Blanch tofu cubes',
        instruction:
          'Slip tofu into gently salted hot water for 3 minutes so the delicate cubes stay whole while simmering.',
      },
      {
        id: 'cn-s2',
        title: 'Fry chili-bean paste',
        instruction:
          'Brown mince or mushrooms, then stir in doubanjiang, ginger, and garlic over medium-low heat until the oil turns deep red.',
      },
      {
        id: 'cn-s3',
        title: 'Simmer and gloss',
        instruction:
          'Pour in stock, slide in drained tofu, and simmer for 6 minutes. Thicken lightly with cornstarch slurry, finish with scallions and toasted Sichuan pepper.',
      },
    ],
  },

  // ── SOUTHEAST ASIA ──────────────────────────────────────────────────────
  {
    id: 'th-pad-thai',
    plateNumber: '11',
    name: 'Classic Pad Thai',
    nativeName: 'ผัดไทย',
    country: 'Thailand',
    countryCode: 'THA',
    region: 'Southeast Asia',
    category: 'Stir-Fry Noodles',
    summary:
      'Chewy flat rice noodles glazed in tangy tamarind-palm sugar sauce with charred shrimp, chives, bean sprouts, and peanuts.',
    culturalNote:
      'Thailand’s quintessential balance of sour tamarind, savory umami, gentle sweetness, and bright lime squeezed fresh at the table.',
    prepMinutes: 20,
    cookMinutes: 12,
    servings: 2,
    difficulty: 'Easy',
    dietary: ['Gluten-Free', 'Seafood'],
    plateMotif: 'noodle',
    plateTone: '#2E3629',
    ingredients: [
      { id: 'th-1', item: 'flat rice noodles, soaked in warm water', amount: 200, unit: 'g' },
      { id: 'th-2', item: 'peeled shrimp', amount: 180, unit: 'g' },
      { id: 'th-3', item: 'tamarind paste', amount: 3, unit: 'tbsp' },
      { id: 'th-4', item: 'palm sugar & fish sauce', amount: 4, unit: 'tbsp' },
      { id: 'th-5', item: 'fresh bean sprouts & garlic chives', amount: 100, unit: 'g' },
      { id: 'th-6', item: 'roasted peanuts, crushed', amount: 40, unit: 'g' },
      { id: 'th-7', item: 'eggs', amount: 2, unit: 'pieces' },
    ],
    steps: [
      {
        id: 'th-s1',
        title: 'Whisk the tamarind glaze',
        instruction:
          'Dissolve palm sugar in tamarind paste and fish sauce until smooth and balanced.',
      },
      {
        id: 'th-s2',
        title: 'Sear shrimp and noodles',
        instruction:
          'Flash-sear shrimp in a smoking wok and set aside. Toss drained noodles with the tamarind glaze for 2 minutes until supple and glossy.',
      },
      {
        id: 'th-s3',
        title: 'Scramble egg and toss',
        instruction:
          'Push noodles aside, scramble eggs softly, then return shrimp, bean sprouts, and chives. Crown with crushed peanuts and lime wedges.',
      },
    ],
  },
  {
    id: 'vn-pho-bo',
    plateNumber: '12',
    name: 'Hanoi Pho Bo',
    nativeName: 'Phở Bò',
    country: 'Vietnam',
    countryCode: 'VNM',
    region: 'Southeast Asia',
    category: 'Aromatic Soup',
    summary:
      'Fragrant star-anise and charred-ginger beef broth poured steaming over silky rice noodles and fresh herb platters.',
    culturalNote:
      'A revered morning ritual across Vietnam where broth clarity and aromatic warmth take center stage.',
    prepMinutes: 25,
    cookMinutes: 90,
    servings: 4,
    difficulty: 'Traditional',
    dietary: ['Halal', 'Gluten-Free'],
    plateMotif: 'soup',
    plateTone: '#23322E',
    ingredients: [
      { id: 'vn-1', item: 'beef broth', amount: 1500, unit: 'ml' },
      { id: 'vn-2', item: 'flat dried rice noodles', amount: 320, unit: 'g' },
      { id: 'vn-3', item: 'thinly shaved beef eye round', amount: 300, unit: 'g' },
      { id: 'vn-4', item: 'charred fresh ginger & shallots', amount: 90, unit: 'g' },
      { id: 'vn-5', item: 'star anise, cinnamon & black cardamom', amount: 6, unit: 'pieces' },
      { id: 'vn-6', item: 'Thai basil, cilantro & lime wedges', amount: 60, unit: 'g' },
    ],
    steps: [
      {
        id: 'vn-s1',
        title: 'Char aromatics and infuse',
        instruction:
          'Blister ginger and shallots over open flame or dry skillet. Toast star anise, cinnamon, and cardamom, then simmer inside the beef broth for 45 minutes.',
      },
      {
        id: 'vn-s2',
        title: 'Strain crystal clear',
        instruction:
          'Season broth with fish sauce and a whisper of rock sugar, then strain through a fine sieve.',
      },
      {
        id: 'vn-s3',
        title: 'Pour boiling broth to serve',
        instruction:
          'Divide cooked noodles and raw shaved beef among deep bowls. Ladle boiling broth directly over top to gently poach the beef.',
      },
    ],
  },
  {
    id: 'id-nasi-goreng',
    plateNumber: '13',
    name: 'Nasi Goreng',
    nativeName: 'Nasi Goreng Kampung',
    country: 'Indonesia',
    countryCode: 'IDN',
    region: 'Southeast Asia',
    category: 'Fried Rice',
    summary:
      'Wok-charred day-old jasmine rice glossy with sweet dark kecap manis, shallots, garlic, and crisp fried egg.',
    culturalNote:
      'Indonesia’s beloved national comfort dish transforms simple pantry grains into smoky, caramel-edged perfection.',
    prepMinutes: 10,
    cookMinutes: 15,
    servings: 2,
    difficulty: 'Easy',
    dietary: ['Halal', 'Spicy'],
    plateMotif: 'rice',
    plateTone: '#322922',
    ingredients: [
      { id: 'id-1', item: 'cold day-old jasmine rice', amount: 400, unit: 'g' },
      { id: 'id-2', item: 'sweet soy sauce (kecap manis)', amount: 2.5, unit: 'tbsp' },
      { id: 'id-3', item: 'shallots, garlic & red chili', amount: 60, unit: 'g' },
      { id: 'id-4', item: 'diced chicken or shrimp', amount: 150, unit: 'g' },
      { id: 'id-5', item: 'eggs for topping', amount: 2, unit: 'pieces' },
    ],
    steps: [
      {
        id: 'id-s1',
        title: 'Sauté the bumbu paste',
        instruction:
          'Crush shallots, garlic, and chili coarsely. Stir-fry in hot oil until deeply fragrant and golden.',
      },
      {
        id: 'id-s2',
        title: 'Caramelize the rice',
        instruction:
          'Add chicken, then tumble cold rice over high heat with kecap manis until every grain smokes lightly and turns rich mahogany. Top with crispy fried eggs.',
      },
    ],
  },

  // ── MIDDLE EAST ─────────────────────────────────────────────────────────
  {
    id: 'tr-menemen',
    plateNumber: '14',
    name: 'Turkish Menemen',
    nativeName: 'Menemen',
    country: 'Turkey',
    countryCode: 'TUR',
    region: 'Middle East',
    category: 'Breakfast Skillet',
    summary:
      'Softly scrambled eggs folded directly into blistered sweet green peppers, ripe tomatoes, olive oil, and Aleppo pepper.',
    culturalNote:
      'Traditionally shared straight from a copper sahan pan at unhurried Turkish breakfast tables alongside warm crusty simit or flatbread.',
    prepMinutes: 10,
    cookMinutes: 20,
    servings: 3,
    difficulty: 'Easy',
    dietary: ['Vegetarian', 'Halal', 'Gluten-Free'],
    plateMotif: 'herb',
    plateTone: '#382B22',
    ingredients: [
      { id: 'tr-1', item: 'ripe plum tomatoes, grated', amount: 400, unit: 'g' },
      { id: 'tr-2', item: 'sweet green peppers, diced', amount: 140, unit: 'g' },
      { id: 'tr-3', item: 'free-range eggs', amount: 5, unit: 'pieces' },
      { id: 'tr-4', item: 'extra-virgin olive oil & butter', amount: 3, unit: 'tbsp' },
      { id: 'tr-5', item: 'Aleppo pepper (pul biber)', amount: 1, unit: 'tsp' },
    ],
    steps: [
      {
        id: 'tr-s1',
        title: 'Soften peppers and tomatoes',
        instruction:
          'Sauté diced peppers in olive oil and butter for 6 minutes. Pour in grated tomatoes and simmer until jammy and thickened.',
      },
      {
        id: 'tr-s2',
        title: 'Fold in eggs softly',
        instruction:
          'Crack eggs into the pan, gently swirl the whites into the tomato sauce for 3 minutes until custardy, and scatter Aleppo pepper over top.',
      },
    ],
  },
  {
    id: 'lb-fattoush',
    plateNumber: '15',
    name: 'Lebanese Fattoush',
    nativeName: 'فتوش',
    country: 'Lebanon',
    countryCode: 'LBN',
    region: 'Middle East',
    category: 'Garden Salad',
    summary:
      'Crisp cucumber, radish, mint, and purslane tossed with toasted pita shards and bright sumac-pomegranate vinaigrette.',
    culturalNote:
      'Ruby sumac berries and tangy pomegranate molasses give Lebanon’s favorite bread salad its unmistakable citrus snap.',
    prepMinutes: 15,
    cookMinutes: 8,
    servings: 4,
    difficulty: 'Easy',
    dietary: ['Vegetarian', 'Halal'],
    plateMotif: 'salad',
    plateTone: '#253528',
    ingredients: [
      { id: 'lb-1', item: 'Persian cucumbers & cherry tomatoes', amount: 400, unit: 'g' },
      { id: 'lb-2', item: 'fresh mint & flat-leaf parsley', amount: 45, unit: 'g' },
      { id: 'lb-3', item: 'thin pita bread, torn into squares', amount: 100, unit: 'g' },
      { id: 'lb-4', item: 'olive oil', amount: 60, unit: 'ml' },
      { id: 'lb-5', item: 'sumac & pomegranate molasses', amount: 2.5, unit: 'tbsp' },
    ],
    steps: [
      {
        id: 'lb-s1',
        title: 'Crisp the pita',
        instruction:
          'Toss torn pita with olive oil and bake at 190°C for 8 minutes until blistered and golden.',
      },
      {
        id: 'lb-s2',
        title: 'Dress and toss',
        instruction:
          'Whisk lemon juice, pomegranate molasses, olive oil, garlic, and sumac. Toss crisp vegetables and herbs right before serving, folding in warm pita last.',
      },
    ],
  },
];
