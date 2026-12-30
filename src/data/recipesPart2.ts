import type { Recipe } from '../types/recipe';

export const RECIPES_PART_2: Recipe[] = [
  {
    id: 'ir-tahdig',
    plateNumber: '16',
    name: 'Persian Saffron Tahdig',
    nativeName: 'تهدیگ زعفرانی',
    country: 'Iran',
    countryCode: 'IRN',
    region: 'Middle East',
    category: 'Rice Feast',
    summary:
      'Cloud-light steamed basmati rice crowned with a shattering, golden-crusted layer of saffron yogurt rice.',
    culturalNote:
      'In Persian kitchens, "tahdig" (bottom of the pot) is the prized centerpiece inverted cleanly onto a platter at the dinner table.',
    prepMinutes: 25,
    cookMinutes: 55,
    servings: 4,
    difficulty: 'Traditional',
    dietary: ['Vegetarian', 'Halal', 'Gluten-Free'],
    plateMotif: 'rice',
    plateTone: '#3B3020',
    ingredients: [
      { id: 'ir-1', item: 'long-grain basmati rice', amount: 400, unit: 'g' },
      { id: 'ir-2', item: 'thick plain yogurt', amount: 90, unit: 'g' },
      { id: 'ir-3', item: 'brewed saffron infusion', amount: 4, unit: 'tbsp' },
      { id: 'ir-4', item: 'unsalted butter & neutral oil', amount: 75, unit: 'ml' },
    ],
    steps: [
      {
        id: 'ir-s1',
        title: 'Parboil rice',
        instruction:
          'Boil soaked basmati in generously salted water for 6 minutes until tender outside yet firm at the core, then drain.',
      },
      {
        id: 'ir-s2',
        title: 'Press the saffron crust',
        instruction:
          'Stir yogurt, half the saffron, and 2 cups parboiled rice together. Press evenly across the bottom of a buttered pot and mound remaining fluffy rice into a cone.',
      },
      {
        id: 'ir-s3',
        title: 'Steam to golden crisp',
        instruction:
          'Wrap the lid in a clean kitchen towel and cook over medium-low heat for 45 minutes until aromatic and deeply crisp underneath. Invert onto a warm platter.',
      },
    ],
  },

  // ── EUROPE ──────────────────────────────────────────────────────────────
  {
    id: 'it-tagliatelle-pomodoro',
    plateNumber: '17',
    name: 'Tagliatelle al Pomodoro',
    nativeName: 'Tagliatelle al Pomodoro',
    country: 'Italy',
    countryCode: 'ITA',
    region: 'Europe',
    category: 'Handmade Pasta',
    summary:
      'Silky egg tagliatelle emulsified with sweet San Marzano tomatoes, bruised garlic, fresh basil, and aged Parmigiano-Reggiano.',
    culturalNote:
      'Restraint is the soul of Italian cooking: five luminous ingredients united by starchy pasta water until velvet-glossy.',
    prepMinutes: 15,
    cookMinutes: 25,
    servings: 4,
    difficulty: 'Easy',
    dietary: ['Vegetarian', 'Halal'],
    imageUrl: '/src/assets/images/dish_italian_pasta_1798636408342.jpg',
    plateMotif: 'noodle',
    plateTone: '#382522',
    featured: true,
    ingredients: [
      { id: 'it-1', item: 'fresh egg tagliatelle', amount: 400, unit: 'g' },
      { id: 'it-2', item: 'whole peeled San Marzano tomatoes', amount: 800, unit: 'g' },
      { id: 'it-3', item: 'extra-virgin olive oil', amount: 45, unit: 'ml' },
      { id: 'it-4', item: 'garlic cloves, gently smashed', amount: 3, unit: 'cloves' },
      { id: 'it-5', item: 'aged Parmigiano-Reggiano, shaved', amount: 60, unit: 'g' },
      { id: 'it-6', item: 'fresh sweet basil leaves', amount: 20, unit: 'g' },
    ],
    steps: [
      {
        id: 'it-s1',
        title: 'Infuse the olive oil',
        instruction:
          'Warm smashed garlic cloves gently in olive oil over medium-low heat for 3 minutes until fragrant without browning.',
      },
      {
        id: 'it-s2',
        title: 'Simmer sweet pomodoro',
        instruction:
          'Crush tomatoes by hand directly into the pan with basil stems and sea salt. Simmer steadily for 20 minutes until bright and thickened.',
      },
      {
        id: 'it-s3',
        title: 'Emulsify with pasta water',
        instruction:
          'Cook tagliatelle until al dente, reserving a ladle of pasta water. Toss pasta, sauce, torn basil, and a splash of pasta water together off the heat. Finish with shaved Parmigiano.',
      },
    ],
  },
  {
    id: 'fr-ratatouille',
    plateNumber: '18',
    name: 'Provençal Ratatouille',
    nativeName: 'Ratatouille Niçoise',
    country: 'France',
    countryCode: 'FRA',
    region: 'Europe',
    category: 'Vegetable Stew',
    summary:
      'Sun-ripened eggplant, zucchini, sweet bell pepper, and tomato slow-stewed individually with thyme and olive oil.',
    culturalNote:
      'Cooking each Provençal summer vegetable until sweet before marrying them yields remarkable clarity of flavor.',
    prepMinutes: 25,
    cookMinutes: 45,
    servings: 4,
    difficulty: 'Easy',
    dietary: ['Vegetarian', 'Halal', 'Gluten-Free'],
    plateMotif: 'herb',
    plateTone: '#2B3135',
    ingredients: [
      { id: 'fr-1', item: 'eggplant, cut into chunks', amount: 350, unit: 'g' },
      { id: 'fr-2', item: 'zucchini, thick-sliced', amount: 300, unit: 'g' },
      { id: 'fr-3', item: 'red & yellow bell peppers', amount: 280, unit: 'g' },
      { id: 'fr-4', item: 'ripe tomatoes, crushed', amount: 400, unit: 'g' },
      { id: 'fr-5', item: 'olive oil & fresh thyme', amount: 60, unit: 'ml' },
    ],
    steps: [
      {
        id: 'fr-s1',
        title: 'Caramelize separately',
        instruction:
          'Brown eggplant, zucchini, and peppers in separate batches in olive oil so each edges golden rather than steaming.',
      },
      {
        id: 'fr-s2',
        title: 'Marry with tomato and thyme',
        instruction:
          'Sweat onions and garlic, add crushed tomatoes and thyme, then fold in all vegetables and simmer uncovered for 20 minutes until silky.',
      },
    ],
  },
  {
    id: 'es-paella',
    plateNumber: '19',
    name: 'Seafood Paella',
    nativeName: 'Paella de Marisco',
    country: 'Spain',
    countryCode: 'ESP',
    region: 'Europe',
    category: 'Rice Feast',
    summary:
      'Short-grain bomba rice infused with smoked paprika, saffron broth, mussels, shrimp, and coveted crispy socarrat.',
    culturalNote:
      'Cooked wide and shallow in a Valencian pan so the rice finishes undisturbed, developing a toasted golden crust below.',
    prepMinutes: 25,
    cookMinutes: 35,
    servings: 4,
    difficulty: 'Medium',
    dietary: ['Halal', 'Gluten-Free', 'Seafood'],
    plateMotif: 'fish',
    plateTone: '#392D20',
    ingredients: [
      { id: 'es-1', item: 'bomba or Calasparra rice', amount: 350, unit: 'g' },
      { id: 'es-2', item: 'warm seafood stock with saffron', amount: 950, unit: 'ml' },
      { id: 'es-3', item: 'shell-on shrimp & cleaned mussels', amount: 450, unit: 'g' },
      { id: 'es-4', item: 'grated tomato & sweet smoked paprika', amount: 160, unit: 'g' },
      { id: 'es-5', item: 'extra-virgin olive oil', amount: 45, unit: 'ml' },
    ],
    steps: [
      {
        id: 'es-s1',
        title: 'Build the sofrito',
        instruction:
          'Sauté finely diced garlic, onion, grated tomato, and smoked paprika in olive oil until dark and jammy.',
      },
      {
        id: 'es-s2',
        title: 'Simmer rice undisturbed',
        instruction:
          'Coat rice evenly, pour in saffron stock, and cook gently for 18 minutes without stirring. Nestle shrimp and mussels in for the final 6 minutes.',
      },
    ],
  },
  {
    id: 'gr-horiatiki',
    plateNumber: '20',
    name: 'Horiatiki Village Salad',
    nativeName: 'Χωριάτικη σαλάτα',
    country: 'Greece',
    countryCode: 'GRC',
    region: 'Europe',
    category: 'Salad',
    summary:
      'Sun-warmed tomatoes, crisp cucumber, Kalamata olives, and a slab of creamy sheep’s-milk feta crowned with dried oregano.',
    culturalNote:
      'Never dressed with lettuce in Greece—the juices of salted tomato mingle with peppery olive oil to create liquid gold for bread.',
    prepMinutes: 15,
    cookMinutes: 0,
    servings: 4,
    difficulty: 'Easy',
    dietary: ['Vegetarian', 'Halal', 'Gluten-Free'],
    plateMotif: 'salad',
    plateTone: '#21333B',
    ingredients: [
      { id: 'gr-1', item: 'vine-ripened tomatoes, wedged', amount: 550, unit: 'g' },
      { id: 'gr-2', item: 'cucumber, thickly sliced', amount: 250, unit: 'g' },
      { id: 'gr-3', item: 'block of Greek feta cheese', amount: 200, unit: 'g' },
      { id: 'gr-4', item: 'Kalamata olives', amount: 80, unit: 'g' },
      { id: 'gr-5', item: 'extra-virgin olive oil & oregano', amount: 60, unit: 'ml' },
    ],
    steps: [
      {
        id: 'gr-s1',
        title: 'Layer vegetables and salt',
        instruction:
          'Tumble tomatoes, cucumbers, red onion rings, green bell pepper, and olives into a wide shallow bowl. Season generously with flaky sea salt.',
      },
      {
        id: 'gr-s2',
        title: 'Crown with feta',
        instruction:
          'Rest the whole slab of feta across the top, drizzle generously with fruity olive oil, and crush wild dried oregano directly over the cheese.',
      },
    ],
  },

  // ── AMERICAS ────────────────────────────────────────────────────────────
  {
    id: 'mx-tacos-al-pastor',
    plateNumber: '21',
    name: 'Tacos al Pastor',
    nativeName: 'Tacos al Pastor',
    country: 'Mexico',
    countryCode: 'MEX',
    region: 'Americas',
    category: 'Street Tacos',
    summary:
      'Charred achiote-and-guajillo marinated shoulder folded into heirloom corn tortillas with roasted pineapple, cilantro, and lime.',
    culturalNote:
      'A celebrated Mexico City fusion born when Lebanese immigrants adapted vertical spit-roasting to native dried chilies and corn masa.',
    prepMinutes: 25,
    cookMinutes: 25,
    servings: 4,
    difficulty: 'Medium',
    dietary: ['Gluten-Free', 'Spicy'],
    imageUrl: '/src/assets/images/dish_mexican_tacos_1798636409018.jpg',
    plateMotif: 'grill',
    plateTone: '#392822',
    featured: true,
    ingredients: [
      { id: 'mx-1', item: 'thinly sliced pork shoulder (or chicken)', amount: 650, unit: 'g' },
      { id: 'mx-2', item: 'achiote paste & guajillo chili puree', amount: 90, unit: 'g' },
      { id: 'mx-3', item: 'fresh pineapple, cut into cubes', amount: 220, unit: 'g' },
      { id: 'mx-4', item: 'heirloom corn tortillas', amount: 12, unit: 'pieces' },
      { id: 'mx-5', item: 'diced white onion & fresh cilantro', amount: 90, unit: 'g' },
      { id: 'mx-6', item: 'fresh limes, quartered', amount: 2, unit: 'pieces' },
    ],
    steps: [
      {
        id: 'mx-s1',
        title: 'Marinate in achiote',
        instruction:
          'Blend achiote, rehydrated guajillo chilies, garlic, cumin, vinegar, and pineapple juice. Coat meat slices thoroughly and marinate for 2 hours.',
      },
      {
        id: 'mx-s2',
        title: 'Char meat and pineapple',
        instruction:
          'Sear marinated meat in a blazing cast-iron skillet until edges blister dark and smoky, then caramelize pineapple cubes alongside.',
      },
      {
        id: 'mx-s3',
        title: 'Warm tortillas and dress',
        instruction:
          'Toast corn tortillas lightly on a dry griddle. Pile high with chopped meat, roasted pineapple, onion, cilantro, salsa, and fresh lime.',
      },
    ],
  },
  {
    id: 'br-moqueca',
    plateNumber: '22',
    name: 'Bahian Moqueca',
    nativeName: 'Moqueca Baiana',
    country: 'Brazil',
    countryCode: 'BRA',
    region: 'Americas',
    category: 'Coastal Stew',
    summary:
      'Firm white fish gently poached in lime, sweet peppers, coconut milk, cilantro, and golden dendê palm oil.',
    culturalNote:
      'From coastal Salvador da Bahia, this clay-pot seafood stew brings together Afro-Brazilian, Indigenous, and Portuguese flavors.',
    prepMinutes: 20,
    cookMinutes: 25,
    servings: 4,
    difficulty: 'Easy',
    dietary: ['Halal', 'Gluten-Free', 'Seafood'],
    plateMotif: 'fish',
    plateTone: '#362D1F',
    ingredients: [
      { id: 'br-1', item: 'firm white fish fillets', amount: 650, unit: 'g' },
      { id: 'br-2', item: 'full-fat coconut milk', amount: 400, unit: 'ml' },
      { id: 'br-3', item: 'bell peppers & tomatoes, sliced', amount: 350, unit: 'g' },
      { id: 'br-4', item: 'lime juice & garlic', amount: 3, unit: 'tbsp' },
      { id: 'br-5', item: 'fresh cilantro & olive oil', amount: 45, unit: 'g' },
    ],
    steps: [
      {
        id: 'br-s1',
        title: 'Marinate fish in lime',
        instruction:
          'Dress fish fillets gently with lime juice, grated garlic, and salt for 15 minutes.',
      },
      {
        id: 'br-s2',
        title: 'Simmer in coconut milk',
        instruction:
          'Layer sliced onion, peppers, tomato, and fish in a wide clay or enamel pot. Pour in coconut milk and simmer gently for 18 minutes until flaky.',
      },
    ],
  },
  {
    id: 'pe-ceviche',
    plateNumber: '23',
    name: 'Lima Classic Ceviche',
    nativeName: 'Ceviche Clásico',
    country: 'Peru',
    countryCode: 'PER',
    region: 'Americas',
    category: 'Chilled Seafood',
    summary:
      'Fresh sea bass bright-cured in chilled key lime leche de tigre with ají limo, red onion, sweet potato, and toasted corn.',
    culturalNote:
      'Declared part of Peru’s national cultural heritage, the best ceviche is cured in just minutes so the fish stays tender and vibrant.',
    prepMinutes: 20,
    cookMinutes: 0,
    servings: 3,
    difficulty: 'Easy',
    dietary: ['Halal', 'Gluten-Free', 'Seafood', 'Spicy'],
    plateMotif: 'fish',
    plateTone: '#21323A',
    ingredients: [
      { id: 'pe-1', item: 'sushi-grade white sea bass, cubed', amount: 450, unit: 'g' },
      { id: 'pe-2', item: 'freshly squeezed lime juice', amount: 180, unit: 'ml' },
      { id: 'pe-3', item: 'red onion, paper-thin slices', amount: 100, unit: 'g' },
      { id: 'pe-4', item: 'cooked sweet potato, sliced', amount: 220, unit: 'g' },
      { id: 'pe-5', item: 'cilantro & minced fresh chili', amount: 20, unit: 'g' },
    ],
    steps: [
      {
        id: 'pe-s1',
        title: 'Chill and salt fish',
        instruction:
          'Keep fish very cold. Toss gently with flaky sea salt and minced chili for 2 minutes.',
      },
      {
        id: 'pe-s2',
        title: 'Cure in lime juice',
        instruction:
          'Pour freshly squeezed lime juice over the fish and fold with soaked red onion and cilantro. Wait 6 minutes until lightly opaque and serve immediately with sweet potato.',
      },
    ],
  },
  {
    id: 'us-jambalaya',
    plateNumber: '24',
    name: 'Louisiana Creole Jambalaya',
    nativeName: 'Creole Jambalaya',
    country: 'United States',
    countryCode: 'USA',
    region: 'Americas',
    category: 'One-Pot Rice',
    summary:
      'Smoky spiced chicken, shrimp, and the aromatic trinity of onion, celery, and bell pepper simmered together with long-grain rice.',
    culturalNote:
      'New Orleans’ convivial one-pot centerpiece reflects centuries of French, Spanish, West African, and Caribbean kitchen traditions.',
    prepMinutes: 20,
    cookMinutes: 35,
    servings: 4,
    difficulty: 'Easy',
    dietary: ['Halal', 'Gluten-Free', 'Spicy', 'Seafood'],
    plateMotif: 'rice',
    plateTone: '#342724',
    ingredients: [
      { id: 'us-1', item: 'boneless chicken thighs, diced', amount: 400, unit: 'g' },
      { id: 'us-2', item: 'peeled shrimp', amount: 250, unit: 'g' },
      { id: 'us-3', item: 'long-grain white rice', amount: 300, unit: 'g' },
      { id: 'us-4', item: 'diced onion, celery & bell pepper', amount: 320, unit: 'g' },
      { id: 'us-5', item: 'crushed tomatoes & chicken stock', amount: 800, unit: 'ml' },
    ],
    steps: [
      {
        id: 'us-s1',
        title: 'Sweat the holy trinity',
        instruction:
          'Brown spiced chicken thighs, then soften diced onion, celery, and bell pepper with garlic, thyme, and smoked paprika for 8 minutes.',
      },
      {
        id: 'us-s2',
        title: 'Steam rice and fold shrimp',
        instruction:
          'Stir in rice, tomatoes, and stock. Simmer covered for 20 minutes, tuck in shrimp for the last 5 minutes, and fluff with scallions.',
      },
    ],
  },

  // ── AFRICA ──────────────────────────────────────────────────────────────
  {
    id: 'ma-lamb-tagine',
    plateNumber: '25',
    name: 'Lamb & Apricot Tagine',
    nativeName: 'طاجين اللحم بالمشمش',
    country: 'Morocco',
    countryCode: 'MAR',
    region: 'Africa',
    category: 'Slow Braise',
    summary:
      'Melt-tender braised lamb perfumed with saffron, cinnamon, and ginger, studded with honeyed apricots and toasted almonds.',
    culturalNote:
      'The conical clay lid of a Moroccan tagine captures rising aromatic steam and condenses it right back onto the braising meat.',
    prepMinutes: 25,
    cookMinutes: 105,
    servings: 4,
    difficulty: 'Traditional',
    dietary: ['Halal', 'Gluten-Free'],
    imageUrl: '/src/assets/images/dish_moroccan_tagine_1798636409278.jpg',
    plateMotif: 'stew',
    plateTone: '#392A20',
    featured: true,
    ingredients: [
      { id: 'ma-1', item: 'bone-in lamb shoulder', amount: 900, unit: 'g' },
      { id: 'ma-2', item: 'dried apricots', amount: 160, unit: 'g' },
      { id: 'ma-3', item: 'yellow onions, finely grated', amount: 200, unit: 'g' },
      { id: 'ma-4', item: 'toasted slivered almonds', amount: 45, unit: 'g' },
      { id: 'ma-5', item: 'saffron threads steeped in warm water', amount: 250, unit: 'ml' },
      { id: 'ma-6', item: 'ground ginger, cinnamon & turmeric', amount: 2.5, unit: 'tsp' },
      { id: 'ma-7', item: 'honey & sesame seeds', amount: 2, unit: 'tbsp' },
    ],
    steps: [
      {
        id: 'ma-s1',
        title: 'Spice and brown the lamb',
        instruction:
          'Rub lamb with ginger, cinnamon, turmeric, and salt. Brown gently in olive oil alongside grated onions until glossy and fragrant.',
      },
      {
        id: 'ma-s2',
        title: 'Low and slow braise',
        instruction:
          'Pour in saffron infusion, cover tightly, and simmer on gentle heat for 75 minutes until the lamb yields effortlessly to a fork.',
      },
      {
        id: 'ma-s3',
        title: 'Glaze apricots',
        instruction:
          'Nestle dried apricots and honey around the lamb and cook uncovered for 15 minutes until syrupy. Shower with toasted almonds, sesame seeds, and parsley.',
      },
    ],
  },
  {
    id: 'et-doro-wat',
    plateNumber: '26',
    name: 'Ethiopian Doro Wat',
    nativeName: 'ዶሮ ወጥ',
    country: 'Ethiopia',
    countryCode: 'ETH',
    region: 'Africa',
    category: 'Spiced Stew',
    summary:
      'Velvety slow-caramelized red onion chicken stew deep with berbere spice blend, niter kibbeh butter, and whole eggs.',
    culturalNote:
      'Ethiopia’s celebratory centerpiece owes its astonishing richness to patience—finely chopped red onions cook dry for nearly half an hour before spices even touch the pot.',
    prepMinutes: 25,
    cookMinutes: 75,
    servings: 4,
    difficulty: 'Traditional',
    dietary: ['Halal', 'Gluten-Free', 'Spicy'],
    plateMotif: 'spice',
    plateTone: '#38221F',
    ingredients: [
      { id: 'et-1', item: 'bone-in chicken drumsticks & thighs', amount: 900, unit: 'g' },
      { id: 'et-2', item: 'red onions, finely minced', amount: 550, unit: 'g' },
      { id: 'et-3', item: 'berbere spice blend', amount: 3.5, unit: 'tbsp' },
      { id: 'et-4', item: 'spiced clarified butter (niter kibbeh)', amount: 75, unit: 'g' },
      { id: 'et-5', item: 'hard-boiled eggs, gently scored', amount: 4, unit: 'pieces' },
    ],
    steps: [
      {
        id: 'et-s1',
        title: 'Caramelize onions dry',
        instruction:
          'Sweat minced red onions in a dry heavy pot over medium-low heat for 25 minutes until deeply reduced and jammy.',
      },
      {
        id: 'et-s2',
        title: 'Bloom berbere and simmer',
        instruction:
          'Fold in niter kibbeh, ginger-garlic paste, and berbere spice for 6 minutes. Nestle chicken pieces inside, cover, and braise gently for 40 minutes. Add scored eggs for the last 8 minutes.',
      },
    ],
  },
  {
    id: 'ng-jollof-rice',
    plateNumber: '27',
    name: 'Nigerian Party Jollof',
    nativeName: 'Jollof Rice',
    country: 'Nigeria',
    countryCode: 'NGA',
    region: 'Africa',
    category: 'Rice Feast',
    summary:
      'Vibrant parboiled long-grain rice steamed in roasted red bell pepper, scotch bonnet, tomato, and thyme until delicately smoky.',
    culturalNote:
      'The unmistakable perfume of West African celebrations comes from reducing the red pepper stew thick and sealing the pot tight over low heat.',
    prepMinutes: 20,
    cookMinutes: 45,
    servings: 5,
    difficulty: 'Medium',
    dietary: ['Vegetarian', 'Halal', 'Gluten-Free', 'Spicy'],
    plateMotif: 'rice',
    plateTone: '#3B2620',
    ingredients: [
      { id: 'ng-1', item: 'long-grain parboiled rice', amount: 500, unit: 'g' },
      { id: 'ng-2', item: 'red bell peppers & plum tomatoes', amount: 600, unit: 'g' },
      { id: 'ng-3', item: 'red onion & scotch bonnet chili', amount: 150, unit: 'g' },
      { id: 'ng-4', item: 'tomato paste', amount: 3, unit: 'tbsp' },
      { id: 'ng-5', item: 'thyme, bay leaves & curry powder', amount: 2, unit: 'tsp' },
      { id: 'ng-6', item: 'vegetable stock', amount: 550, unit: 'ml' },
    ],
    steps: [
      {
        id: 'ng-s1',
        title: 'Reduce the pepper stew',
        instruction:
          'Blend red peppers, tomatoes, onion, and chili smooth. Fry tomato paste first, then reduce the puree with thyme, bay leaves, and curry until glossy and thick.',
      },
      {
        id: 'ng-s2',
        title: 'Steam sealed in foil',
        instruction:
          'Stir in washed rice and stock, cover tightly with foil beneath the lid, and steam on lowest heat for 30 minutes until tender with light smoky edges.',
      },
    ],
  },

  // ── OCEANIA ─────────────────────────────────────────────────────────────
  {
    id: 'au-pavlova',
    plateNumber: '28',
    name: 'Classic Berry Pavlova',
    nativeName: 'Pavlova',
    country: 'Australia',
    countryCode: 'AUS',
    region: 'Oceania',
    category: 'Dessert',
    summary:
      'Crackling snowy meringue wreath filled with marshmallow-soft center, clouds of unsweetened cream, and tart passionfruit berries.',
    culturalNote:
      'Shared proudly across Australian and New Zealand summer tables, balancing crisp caramelized sugar shell with tart seasonal fruit.',
    prepMinutes: 20,
    cookMinutes: 75,
    servings: 6,
    difficulty: 'Medium',
    dietary: ['Vegetarian', 'Halal', 'Gluten-Free'],
    plateMotif: 'pastry',
    plateTone: '#24343A',
    ingredients: [
      { id: 'au-1', item: 'egg whites, room temperature', amount: 4, unit: 'pieces' },
      { id: 'au-2', item: 'caster (superfine) sugar', amount: 220, unit: 'g' },
      { id: 'au-3', item: 'heavy whipping cream', amount: 300, unit: 'ml' },
      { id: 'au-4', item: 'mixed berries & kiwi slices', amount: 280, unit: 'g' },
      { id: 'au-5', item: 'fresh passionfruit pulp', amount: 3, unit: 'tbsp' },
    ],
    steps: [
      {
        id: 'au-s1',
        title: 'Whip glossy peaks',
        instruction:
          'Beat egg whites to soft peaks, then stream in sugar spoon by spoon until thick, glossy, and completely smooth between your fingers. Fold in cornstarch and vinegar.',
      },
      {
        id: 'au-s2',
        title: 'Bake low and cool slowly',
        instruction:
          'Shape into a high-walled nest on parchment and bake at 110°C for 75 minutes. Leave to cool inside the switched-off oven so the shell stays snowy.',
      },
      {
        id: 'au-s3',
        title: 'Dress just before serving',
        instruction:
          'Pile softly whipped cream into the hollow and top dramatically with tart berries, kiwi, and spoonfuls of passionfruit.',
      },
    ],
  },
];
