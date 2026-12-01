/**
 * Default recipe catalog and curated image presets for Kitchen Chronicles.
 */
window.KITCHEN_SEED_RECIPES = [
  {
    id: "spaghetti-bolognese",
    title: "Spaghetti Bolognese",
    titleAccent: "Bolognese",
    category: "Comfort food",
    badge: "Community Favorite",
    cuisine: "Italian Inspired",
    prepMinutes: 35,
    servings: 4,
    difficulty: "Easy",
    image: "images/bolognese-4.jpg",
    summary: "A rich, slow-simmered tomato and beef sauce over pasta. The kind of dinner that makes everyone linger at the table.",
    tip: "Save a splash of starchy pasta water to loosen the sauce just before serving so it clings to every strand.",
    closingNote: "Good food tastes even better when there's enough to share.",
    featured: true,
    ingredients: [
      { item: "Spaghetti", amount: 400, unit: "g" },
      { item: "Ground beef", amount: 500, unit: "g" },
      { item: "Onion, finely chopped", amount: 1, unit: "" },
      { item: "Garlic, minced", amount: 2, unit: "cloves" },
      { item: "Crushed tomatoes", amount: 400, unit: "g" },
      { item: "Tomato paste", amount: 2, unit: "tbsp" },
      { item: "Dried oregano", amount: 1, unit: "tsp" },
      { item: "Dried basil", amount: 1, unit: "tsp" },
      { item: "Salt and black pepper", amount: null, unit: "To taste" },
      { item: "Grated Parmesan", amount: null, unit: "To serve" }
    ],
    steps: [
      { title: "Get the pasta going", text: "Bring a large pot of salted water to a boil. Cook the spaghetti until al dente, following packet directions, then reserve a cup of pasta water before draining." },
      { title: "Brown the beef", text: "Warm a large skillet over medium heat. Add the ground beef and cook until deeply browned, breaking it up with a wooden spoon." },
      { title: "Build the sauce", text: "Add the chopped onion and garlic to the skillet. Cook until softened, then stir in crushed tomatoes, tomato paste, oregano, basil, salt, and pepper." },
      { title: "Let it simmer", text: "Lower the heat and simmer gently for 15-20 minutes, stirring occasionally, until thick and fragrant." },
      { title: "Bring it to the table", text: "Toss the pasta with the sauce and a splash of pasta water. Finish with fresh basil and grated Parmesan." }
    ]
  },
  {
    id: "chicken-alfredo",
    title: "Creamy Chicken Alfredo",
    titleAccent: "Alfredo",
    category: "Weeknight",
    badge: "Weeknight",
    cuisine: "Comfort Classic",
    prepMinutes: 30,
    servings: 4,
    difficulty: "Easy",
    image: "images/Homemade-Chicken-Fettuccine-Alfredo-10.jpg",
    summary: "Pan-seared seasoned chicken and silky garlic Parmesan cream sauce tossed with tender fettuccine.",
    tip: "Grate Parmesan fresh off the block so it melts smoothly into the cream without clumping.",
    closingNote: "Twenty-minute prep, restaurant-worthy comfort.",
    featured: true,
    ingredients: [
      { item: "Fettuccine pasta", amount: 380, unit: "g" },
      { item: "Chicken breasts", amount: 2, unit: "large" },
      { item: "Unsalted butter", amount: 3, unit: "tbsp" },
      { item: "Garlic, minced", amount: 3, unit: "cloves" },
      { item: "Heavy cream", amount: 300, unit: "ml" },
      { item: "Freshly grated Parmesan", amount: 120, unit: "g" },
      { item: "Italian seasoning", amount: 1, unit: "tsp" },
      { item: "Fresh parsley, chopped", amount: 2, unit: "tbsp" },
      { item: "Salt and cracked black pepper", amount: null, unit: "To taste" }
    ],
    steps: [
      { title: "Sear the chicken", text: "Season chicken breasts with salt, pepper, and Italian seasoning. Sear in 1 tbsp butter over medium-high heat for 5-6 minutes per side until golden, then rest before slicing." },
      { title: "Boil the fettuccine", text: "Cook fettuccine in well-salted water until al dente. Reserve half a cup of pasta water before draining." },
      { title: "Make the garlic cream", text: "Melt remaining butter in the skillet over medium-low heat. Add garlic for 45 seconds, then pour in heavy cream and simmer gently for 3 minutes." },
      { title: "Melt in the Parmesan", text: "Whisk in grated Parmesan off the heat until glossy and smooth, loosening with a splash of pasta water if needed." },
      { title: "Toss and serve", text: "Fold the fettuccine into the sauce, top with sliced seared chicken, cracked pepper, and fresh parsley." }
    ]
  },
  {
    id: "tuscan-bean-soup",
    title: "Tuscan White Bean Soup",
    titleAccent: "Bean Soup",
    category: "Comfort food",
    badge: "One Pot",
    cuisine: "Tuscan Kitchen",
    prepMinutes: 35,
    servings: 4,
    difficulty: "Easy",
    image: "images/tuscan-bean-soup.jpg",
    summary: "Velvety cannellini beans simmered with rosemary, garlic, and ribbons of Tuscan kale in a savory broth.",
    tip: "Lightly mash a third of the beans against the side of the pot to thicken the broth naturally without cream.",
    closingNote: "Even better with warm sourdough for dipping.",
    featured: false,
    ingredients: [
      { item: "Cannellini beans, drained", amount: 800, unit: "g" },
      { item: "Tuscan kale, stems removed", amount: 150, unit: "g" },
      { item: "Yellow onion, diced", amount: 1, unit: "" },
      { item: "Carrots, finely diced", amount: 2, unit: "" },
      { item: "Garlic, thinly sliced", amount: 4, unit: "cloves" },
      { item: "Fresh rosemary sprig", amount: 1, unit: "" },
      { item: "Vegetable broth", amount: 1000, unit: "ml" },
      { item: "Extra-virgin olive oil", amount: 2, unit: "tbsp" },
      { item: "Shaved Parmesan & crusty bread", amount: null, unit: "To serve" }
    ],
    steps: [
      { title: "Saute the aromatics", text: "Warm olive oil in a Dutch oven. Cook the onion and carrots with a pinch of salt for 6 minutes until sweet and tender." },
      { title: "Bloom garlic and rosemary", text: "Stir in sliced garlic and rosemary for 1 minute until aromatic." },
      { title: "Simmer the beans", text: "Add the cannellini beans and vegetable broth. Bring to a gentle simmer for 15 minutes, lightly mashing a portion of the beans." },
      { title: "Wilt the greens", text: "Stir in torn Tuscan kale and cook 4 minutes until vibrant and tender. Season to taste." },
      { title: "Finish and serve", text: "Ladle into warm bowls with a drizzle of olive oil, shaved Parmesan, and toasted sourdough." }
    ]
  },
  {
    id: "rosemary-focaccia",
    title: "Rosemary Sea Salt Focaccia",
    titleAccent: "Focaccia",
    category: "Sweet & Baking",
    badge: "Bakery Favorite",
    cuisine: "Artisan Bread",
    prepMinutes: 45,
    servings: 8,
    difficulty: "Medium",
    image: "images/rosemary-focaccia.jpg",
    summary: "Golden, crisp-edged olive oil focaccia with an airy crumb, fragrant rosemary needles, and flaky sea salt.",
    tip: "Oil your fingertips generously right before dimpling the dough so you press clean pockets without tearing the surface.",
    closingNote: "Wait ten minutes before slicing—if you can resist the aroma.",
    featured: false,
    ingredients: [
      { item: "Bread flour", amount: 500, unit: "g" },
      { item: "Warm water", amount: 400, unit: "ml" },
      { item: "Instant yeast", amount: 7, unit: "g" },
      { item: "Fine sea salt", amount: 10, unit: "g" },
      { item: "Extra-virgin olive oil", amount: 60, unit: "ml" },
      { item: "Fresh rosemary needles", amount: 2, unit: "tbsp" },
      { item: "Flaky sea salt", amount: 1, unit: "tsp" }
    ],
    steps: [
      { title: "Mix a shaggy dough", text: "Whisk warm water, yeast, and half the olive oil. Stir in flour and fine sea salt until no dry streaks remain; rest 20 minutes." },
      { title: "Fold for strength", text: "Perform two sets of gentle stretch-and-folds 20 minutes apart, then let rise in an oiled baking pan until puffy and doubled." },
      { title: "Dimple the surface", text: "Drizzle the remaining olive oil over the dough and press straight down with oiled fingers to create deep dimples." },
      { title: "Scatter herbs and salt", text: "Tuck fresh rosemary needles into the dimples and finish with flaky sea salt." },
      { title: "Bake until golden", text: "Bake at 220°C (425°F) for 22-25 minutes until deeply golden and crisp underneath." }
    ]
  },
  {
    id: "tomato-bruschetta",
    title: "Roasted Tomato Bruschetta",
    titleAccent: "Bruschetta",
    category: "Fresh & Light",
    badge: "15-Min Starter",
    cuisine: "Mediterranean",
    prepMinutes: 20,
    servings: 4,
    difficulty: "Easy",
    image: "images/tomato-bruschetta.jpg",
    summary: "Crisp garlic-rubbed sourdough slices piled with jammy roasted cherry tomatoes, basil, and sweet balsamic glaze.",
    tip: "Rub the warm toasted bread lightly with a cut clove of raw garlic right out of the oven for gentle warmth without sharpness.",
    closingNote: "Made for sunny afternoons and easy gatherings.",
    featured: false,
    ingredients: [
      { item: "Cherry tomatoes", amount: 450, unit: "g" },
      { item: "Sourdough bread slices", amount: 8, unit: "" },
      { item: "Garlic cloves", amount: 2, unit: "" },
      { item: "Extra-virgin olive oil", amount: 3, unit: "tbsp" },
      { item: "Fresh basil leaves, torn", amount: 1, unit: "handful" },
      { item: "Balsamic glaze", amount: 1, unit: "tbsp" },
      { item: "Flaky salt and pepper", amount: null, unit: "To taste" }
    ],
    steps: [
      { title: "Roast the tomatoes", text: "Toss cherry tomatoes with 2 tbsp olive oil, salt, and pepper. Roast at 210°C (410°F) for 12 minutes until blistered." },
      { title: "Toast the sourdough", text: "Brush sourdough slices with remaining olive oil and toast on a baking sheet for 6-8 minutes until crisp and golden." },
      { title: "Rub with garlic", text: "While the toast is hot, lightly rub one side of each slice with a halved garlic clove." },
      { title: "Assemble and drizzle", text: "Spoon the warm roasted tomatoes over the toast, scatter torn basil leaves, and finish with balsamic glaze." }
    ]
  },
  {
    id: "lemon-ricotta-pancakes",
    title: "Lemon Ricotta Pancakes",
    titleAccent: "Pancakes",
    category: "Sweet & Baking",
    badge: "Weekend Brunch",
    cuisine: "Morning Table",
    prepMinutes: 25,
    servings: 4,
    difficulty: "Easy",
    image: "images/lemon-pancakes.jpg",
    summary: "Cloud-soft pancakes brightened with fresh lemon zest, creamy ricotta, and warm honey-kissed blueberries.",
    tip: "Do not overmix the batter—leaving a few tiny lumps of ricotta keeps the pancakes tender and airy.",
    closingNote: "Slow weekend mornings deserve warm plates.",
    featured: false,
    ingredients: [
      { item: "Whole-milk ricotta", amount: 250, unit: "g" },
      { item: "All-purpose flour", amount: 150, unit: "g" },
      { item: "Eggs, separated", amount: 2, unit: "large" },
      { item: "Milk", amount: 120, unit: "ml" },
      { item: "Lemon zest", amount: 1, unit: "tbsp" },
      { item: "Fresh lemon juice", amount: 2, unit: "tbsp" },
      { item: "Baking powder", amount: 2, unit: "tsp" },
      { item: "Sugar", amount: 2, unit: "tbsp" },
      { item: "Fresh blueberries & honey", amount: null, unit: "To serve" }
    ],
    steps: [
      { title: "Whisk the wet base", text: "Whisk ricotta, egg yolks, milk, sugar, lemon zest, and lemon juice until smooth." },
      { title: "Fold in dry ingredients", text: "Sift flour, baking powder, and a pinch of salt into the ricotta mixture and stir gently until just combined." },
      { title: "Whip the egg whites", text: "Beat egg whites to soft peaks and fold carefully into the batter in two additions." },
      { title: "Griddle to golden", text: "Cook 1/4-cup scoops on a lightly buttered skillet over medium-low heat for 2-3 minutes per side until puffed and golden." },
      { title: "Serve warm", text: "Stack high and top with fresh blueberries, whipped butter, and a drizzle of warm honey." }
    ]
  }
];

window.KITCHEN_IMAGE_PRESETS = [
  { label: "Spaghetti Bolognese", path: "images/bolognese-4.jpg" },
  { label: "Chicken Alfredo", path: "images/Homemade-Chicken-Fettuccine-Alfredo-10.jpg" },
  { label: "Tuscan Bean Soup", path: "images/tuscan-bean-soup.jpg" },
  { label: "Rosemary Focaccia", path: "images/rosemary-focaccia.jpg" },
  { label: "Tomato Bruschetta", path: "images/tomato-bruschetta.jpg" },
  { label: "Lemon Pancakes", path: "images/lemon-pancakes.jpg" },
  { label: "Spices & Kitchen Prep", path: "images/photo1.jpeg" }
];
