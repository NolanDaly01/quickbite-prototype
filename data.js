// ============================================================
// data.js — ALL the fake data for your prototype lives here.
//
// There is no database. Recipe examples are made up; photo credits
// identify the photographers of the licensed images used below.
// Never put customer names, emails, phone numbers, or addresses here.
//
// To change what appears on the Explore page, edit LISTINGS.
// Each item is one card. Keep the same fields (id, name, category,
// description, ingredients, directions, photo) consistent across the app.
// ============================================================

const STARTUP = {
  name: "QuickBite",
  tagline: "Make something delicious with what you have.",
  pitch: "Add your fridge and pantry ingredients. QuickBite finds recipes you can make and adds missing items to your shopping list."
};

function unsplashPhoto(id, alt) {
  const url = "https://images.unsplash.com/" + id + "?auto=format&fit=crop&w=900&h=600&q=85";
  return {
    url: url,
    alt: alt,
    credit: "Unsplash",
    license: "Unsplash License",
    source: url
  };
}

const FOOD_PHOTOS = {
  brightPasta: unsplashPhoto("photo-1473093295043-cdd812d0e601", "Fresh pasta with tomatoes and herbs"),
  brightFriedRice: unsplashPhoto("photo-1512058564366-18510be2db19", "Colorful fried rice with vegetables"),
  brightChickpeaBowl: unsplashPhoto("photo-1512621776951-a57141f2eefd", "Colorful vegetable and chickpea bowl"),
  brightSalmonBowl: unsplashPhoto("photo-1546069901-ba9599a7e63c", "Grain bowl with vegetables and grilled salmon"),
  brightPizza: unsplashPhoto("photo-1565299624946-b28f40a0ae38", "Golden vegetable-topped pizza"),
  chickenTacos: unsplashPhoto("photo-1552332386-f8dd00dc2f85", "Tacos with fresh toppings"),
  ramen: unsplashPhoto("photo-1569718212165-3a8278d5f624", "A bowl of ramen noodles with toppings"),
  greekSalad: unsplashPhoto("photo-1547592180-85f173990554", "Fresh Greek-style salad with vegetables"),
  tomatoPasta: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Pasta_al_pomodoro_2.jpg/960px-Pasta_al_pomodoro_2.jpg",
    alt: "Pasta with tomato sauce",
    credit: "10Rosso",
    license: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Pasta_al_pomodoro_2.jpg"
  },
  chickenStirFry: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Stir_fried_chicken_with_satay_sauce_-_Stir_Fry_by_CK_2025-04-06.jpg/960px-Stir_fried_chicken_with_satay_sauce_-_Stir_Fry_by_CK_2025-04-06.jpg",
    alt: "Chicken stir-fried with satay sauce",
    credit: "Andy Li",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Stir_fried_chicken_with_satay_sauce_-_Stir_Fry_by_CK_2025-04-06.jpg"
  },
  chickenRice: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Chicken_fried_rice_-_Stir_Fry_by_CK_2023-12-02.jpg/960px-Chicken_fried_rice_-_Stir_Fry_by_CK_2023-12-02.jpg",
    alt: "Chicken fried rice",
    credit: "Andy Li",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Chicken_fried_rice_-_Stir_Fry_by_CK_2023-12-02.jpg"
  },
  vegetableFriedRice: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Malapascua%2C_Vegetable_fried_rice%2C_Philippines.jpg/960px-Malapascua%2C_Vegetable_fried_rice%2C_Philippines.jpg",
    alt: "Vegetable fried rice",
    credit: "Vyacheslav Argenberg",
    license: "CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Malapascua,_Vegetable_fried_rice,_Philippines.jpg"
  },
  blackBeanTacos: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Vegetables_and_Black_Bean_Tacos_%287212559656%29.jpg/960px-Vegetables_and_Black_Bean_Tacos_%287212559656%29.jpg",
    alt: "Vegetable and black bean tacos",
    credit: "Jennifer from Vancouver, Canada",
    license: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Vegetables_and_Black_Bean_Tacos_(7212559656).jpg"
  },
  chickpeaSalad: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Plant-fruit-bowl-dish-food-salad-1200225-pxhere.jpg/960px-Plant-fruit-bowl-dish-food-salad-1200225-pxhere.jpg",
    alt: "Chickpea salad bowl",
    credit: "PxHere contributor",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Plant-fruit-bowl-dish-food-salad-1200225-pxhere.jpg"
  },
  sausageVegetables: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Sausage%2C_fried_red_potato%2C_and_frozen_mixed_vegetables_%285010050320%29.jpg/960px-Sausage%2C_fried_red_potato%2C_and_frozen_mixed_vegetables_%285010050320%29.jpg",
    alt: "Sausage with fried potatoes and mixed vegetables",
    credit: "Gwen from Ottawa, Canada",
    license: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Sausage,_fried_red_potato,_and_frozen_mixed_vegetables_(5010050320).jpg"
  },
  mushroomPasta: {
    url: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Creamy_Mushroom_Pasta.jpg",
    alt: "Creamy mushroom pasta",
    credit: "Sharon Chen",
    license: "CC BY 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Creamy_Mushroom_Pasta.jpg"
  },
  omelette: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/FoodOmelete.jpg/960px-FoodOmelete.jpg",
    alt: "Omelette",
    credit: "Renee Comet",
    license: "Public domain",
    source: "https://commons.wikimedia.org/wiki/File:FoodOmelete.jpg"
  },
  bakedPotato: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/BakedPotatoWithButter.jpg/960px-BakedPotatoWithButter.jpg",
    alt: "Baked potato with butter",
    credit: "Renee Comet",
    license: "Public domain",
    source: "https://commons.wikimedia.org/wiki/File:BakedPotatoWithButter.jpg"
  },
  salmon: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Baked_salmon_2.jpg/960px-Baked_salmon_2.jpg",
    alt: "Baked salmon",
    credit: "Tiia Monto",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Baked_salmon_2.jpg"
  },
  quesadilla: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Vegetable_quesadilla.jpg/960px-Vegetable_quesadilla.jpg",
    alt: "Vegetable quesadilla",
    credit: "StellarD",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Vegetable_quesadilla.jpg"
  },
  chickpeaCurry: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Chickpea_Curry.jpg/960px-Chickpea_Curry.jpg",
    alt: "Chickpea curry",
    credit: "Gaurav Dhwaj Khadka",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Chickpea_Curry.jpg"
  },
  chickenCaesarWrap: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Wegmans_Chicken_Caesar_Wheat_Wrap.jpeg/960px-Wegmans_Chicken_Caesar_Wheat_Wrap.jpeg",
    alt: "Chicken Caesar wheat wrap",
    credit: "Dough4872",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Wegmans_Chicken_Caesar_Wheat_Wrap.jpeg"
  },
  lentilSoup: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Lentil_Soup_-_Schnitzel_%26_Co._2026-05-16.jpg/960px-Lentil_Soup_-_Schnitzel_%26_Co._2026-05-16.jpg",
    alt: "Red lentil soup with tomato",
    credit: "Andy Li",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Lentil_Soup_-_Schnitzel_%26_Co._2026-05-16.jpg"
  },
  pizza: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Margherita_pizza_on_plate.jpg/960px-Margherita_pizza_on_plate.jpg",
    alt: "Margherita pizza",
    credit: "Shisma",
    license: "CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Margherita_pizza_on_plate.jpg"
  },
  vegetablePizza: {
    url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=720&q=82",
    alt: "Vegetable-topped pizza",
    credit: "Unsplash",
    license: "Unsplash License",
    source: "https://unsplash.com"
  },
  tunaMelt: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Tuna_Melt_-_Cafe_de_la_mer_2024-04-17.jpg/960px-Tuna_Melt_-_Cafe_de_la_mer_2024-04-17.jpg",
    alt: "Tuna melt sandwich",
    credit: "Andy Li",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Tuna_Melt_-_Cafe_de_la_mer_2024-04-17.jpg"
  },
  greekPita: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Daphne%27s_California_Greek_Gyro_Pita_Sandwich_%2820881850688%29.jpg/960px-Daphne%27s_California_Greek_Gyro_Pita_Sandwich_%2820881850688%29.jpg",
    alt: "Greek gyro pita sandwich",
    credit: "Willis Lam",
    license: "CC BY-SA 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Daphne%27s_California_Greek_Gyro_Pita_Sandwich_(20881850688).jpg"
  },
  beefNoodles: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Beef_Pad_See_Eiw_Noodles%2C_Egg%2C_Chinese_Broccoli_%28%2410.95%29.jpg/960px-Beef_Pad_See_Eiw_Noodles%2C_Egg%2C_Chinese_Broccoli_%28%2410.95%29.jpg",
    alt: "Beef noodles with Chinese broccoli",
    credit: "Lou Stejskal",
    license: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Beef_Pad_See_Eiw_Noodles,_Egg,_Chinese_Broccoli_($10.95).jpg"
  },
  avocadoToast: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Avocado_toast_with_sesame_seeds.jpg/960px-Avocado_toast_with_sesame_seeds.jpg",
    alt: "Avocado toast",
    credit: "Jami430",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Avocado_toast_with_sesame_seeds.jpg"
  },
  oatmeal: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Tropical_Fruit_%26_Nut_Overnight_Oats_Bowl.jpg/960px-Tropical_Fruit_%26_Nut_Overnight_Oats_Bowl.jpg",
    alt: "Overnight oats with tropical fruit and nuts",
    credit: "Sannidhishetty",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Tropical_Fruit_%26_Nut_Overnight_Oats_Bowl.jpg"
  },
  shakshuka: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Shakshuka_by_Calliopejen1.jpg/960px-Shakshuka_by_Calliopejen1.jpg",
    alt: "Shakshuka with eggs in tomato sauce",
    credit: "Calliopejen1",
    license: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Shakshuka_by_Calliopejen1.jpg"
  },
  tofuBowl: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Salt_%26_Pepper_Tofu_Rice_Bowl_-_Tiger_Bites_Pig_2025-11-20.jpg/960px-Salt_%26_Pepper_Tofu_Rice_Bowl_-_Tiger_Bites_Pig_2025-11-20.jpg",
    alt: "Salt and pepper tofu rice bowl",
    credit: "Andy Li",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Salt_%26_Pepper_Tofu_Rice_Bowl_-_Tiger_Bites_Pig_2025-11-20.jpg"
  },
  turkeyAvocadoSandwich: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Liat_Portal_for_Foodie_Disorder_-_Open_turkey_sandwich_with_avocado_salad_and_pickles.jpg/960px-Liat_Portal_for_Foodie_Disorder_-_Open_turkey_sandwich_with_avocado_salad_and_pickles.jpg",
    alt: "Open turkey sandwich with avocado",
    credit: "HaJunkiyada",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Open_turkey_sandwich_with_avocado_salad_and_pickles.jpg"
  },
  butternutSoup: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Butternut_squash_soup_-_El_Dorado_Kitchen_-_Nov_2018_-_Sarah_Stierch_01.jpg/960px-Butternut_squash_soup_-_El_Dorado_Kitchen_-_Nov_2018_-_Sarah_Stierch_01.jpg",
    alt: "Butternut squash soup",
    credit: "Missvain",
    license: "CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Butternut_squash_soup_-_El_Dorado_Kitchen_-_Nov_2018_-_Sarah_Stierch_01.jpg"
  },
  shrimpPasta: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Shrimp_Pasta.jpg/960px-Shrimp_Pasta.jpg",
    alt: "Shrimp pasta with garlic bread",
    credit: "Punker1999",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Shrimp_Pasta.jpg"
  },
  sweetPotatoTacos: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Roasted_sweet_potato_%2B_black_bean_tacos_%287784822910%29.jpg/960px-Roasted_sweet_potato_%2B_black_bean_tacos_%287784822910%29.jpg",
    alt: "Roasted sweet potato and black bean tacos",
    credit: "Karen and Brad Emerson",
    license: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Roasted_sweet_potato_%2B_black_bean_tacos_(7784822910).jpg"
  },
  applePancakes: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Stewed_apple_%26_ginger_crumb_pancake_-_Green_Kitchen_2024-03-11.jpg/960px-Stewed_apple_%26_ginger_crumb_pancake_-_Green_Kitchen_2024-03-11.jpg",
    alt: "Apple and ginger pancakes",
    credit: "Andy Li",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Stewed_apple_%26_ginger_crumb_pancake_-_Green_Kitchen_2024-03-11.jpg"
  }
};

const LISTINGS = [
  { id: 1, name: "Pantry Tomato Pasta", category: "Vegetarian", description: "A quick pasta made with pantry tomatoes, herbs, and whatever pasta you have on hand.", ingredients: ["pasta", "canned tomatoes", "garlic", "olive oil", "parmesan", "basil"], directions: ["Bring a large pot of salted water to a boil. Add pasta and cook for the package time, usually 8–12 minutes; taste a piece to check it is tender, then drain.", "While pasta cooks, warm olive oil in a skillet over medium heat. Add minced garlic and stir for 30 seconds. Add canned tomatoes and simmer uncovered for 8–10 minutes, stirring occasionally, until slightly thickened.", "Add drained pasta to the skillet and toss for 1 minute. Turn off the heat, then mix in basil and grated parmesan."], photo: FOOD_PHOTOS.brightPasta },
  { id: 2, name: "Chicken Veggie Stir-Fry", category: "High protein", description: "Turns chicken and mixed vegetables into a fast, satisfying stir-fry.", ingredients: ["chicken", "mixed vegetables", "rice", "soy sauce", "garlic"], directions: ["Rinse rice if desired, then cook it according to the package directions, usually 15–20 minutes; keep covered off the heat when done.", "Cut chicken into even 2 cm (3/4-inch) pieces. Heat a lightly oiled pan over medium-high and cook, stirring, for 6–8 minutes until the thickest piece reaches 165°F (74°C).", "Add minced garlic and mixed vegetables. Stir-fry for 4–6 minutes, until vegetables are hot and tender-crisp; add a splash of water if frozen vegetables stick.", "Pour in soy sauce and stir for 30 seconds. Serve the chicken and vegetables over the rice."], photo: FOOD_PHOTOS.chickenStirFry },
  { id: 3, name: "Veggie Fried Rice", category: "Vegetarian", description: "Uses cooked rice and fridge vegetables for an easy meal with optional eggs.", ingredients: ["cooked rice", "mixed vegetables", "eggs", "soy sauce"], directions: ["Heat a large nonstick pan over medium-high. Add mixed vegetables and cook for 4–5 minutes, stirring, until hot and any excess water has evaporated.", "Add cooked rice, break up clumps with a spatula, and stir-fry for 3–4 minutes until steaming hot (165°F / 74°C). Push rice to one side.", "Pour beaten eggs into the open space and scramble for 2–3 minutes until fully set, then mix through the rice.", "Add soy sauce, toss for 30 seconds, and serve hot."], photo: FOOD_PHOTOS.brightFriedRice },
  { id: 4, name: "Black Bean Tacos", category: "Budget friendly", description: "Combines beans, salsa, and tortillas with any extra toppings you have available.", ingredients: ["black beans", "tortillas", "salsa", "cheese", "avocado"], directions: ["Drain and rinse the beans. Put them in a small saucepan with 2 tablespoons water and warm over medium-low for 5–7 minutes, stirring, until hot throughout.", "Warm each tortilla in a dry skillet over medium heat for 20–30 seconds per side, or wrap the stack in a damp paper towel and microwave for 30–45 seconds.", "Divide warm beans among the tortillas. Add salsa, shredded cheese, and sliced avocado; assemble in about 2 minutes and serve."], photo: FOOD_PHOTOS.blackBeanTacos },
  { id: 5, name: "Mediterranean Chickpea Bowl", category: "Plant-based", description: "Builds a fresh bowl from chickpeas, grains, vegetables, and a simple dressing.", ingredients: ["chickpeas", "quinoa", "cucumber", "tomato", "feta", "lemon"], directions: ["Rinse quinoa in a fine sieve. Combine with 1 cup water in a saucepan; bring to a boil, cover, and simmer on low for 15 minutes. Rest covered for 5 minutes, then fluff.", "While quinoa cooks, drain and rinse chickpeas; dice cucumber and tomato into bite-size pieces (about 5 minutes).", "Divide quinoa and chickpeas between two bowls. Squeeze lemon over them and toss lightly for about 1 minute.", "Top with cucumber, tomato, and crumbled feta. Serve warm or chill for 10 minutes for a cooler bowl."], photo: FOOD_PHOTOS.brightChickpeaBowl },
  { id: 6, name: "One-Pan Sausage and Vegetables", category: "Weeknight", description: "Roasts sausage and available vegetables together for a low-effort dinner.", ingredients: ["sausage", "potatoes", "broccoli", "olive oil", "garlic"], directions: ["Heat oven to 425°F (220°C), about 10 minutes. Cut potatoes into 2 cm (3/4-inch) chunks and broccoli into bite-size florets.", "Toss potatoes with olive oil and minced garlic on a baking tray. Roast for 20 minutes, turning once halfway through.", "Add sausage and broccoli to the tray. Roast 18–22 minutes more, turning vegetables once; potatoes should be fork-tender and sausage should reach its package-safe temperature (160°F / 71°C for pork or 165°F / 74°C for poultry)."], photo: FOOD_PHOTOS.sausageVegetables },
  { id: 7, name: "Creamy Mushroom Pasta", category: "Comfort food", description: "A cozy, creamy pasta that makes good use of mushrooms and a splash of cream.", ingredients: ["pasta", "mushrooms", "cream", "garlic", "parmesan"], directions: ["Bring salted water to a boil and cook pasta for the package time, usually 8–12 minutes. Reserve 1/4 cup pasta water, then drain.", "Slice mushrooms. Heat a skillet over medium-high and cook mushrooms for 6–8 minutes, stirring occasionally, until browned and their liquid has evaporated. Add minced garlic and stir for 30 seconds.", "Pour in cream and simmer gently for 3–4 minutes, stirring, until warmed and lightly thickened.", "Add pasta and parmesan; toss for 1 minute, adding reserved pasta water a tablespoon at a time if the sauce is too thick."], photo: FOOD_PHOTOS.mushroomPasta },
  { id: 8, name: "Spinach and Feta Omelette", category: "Quick and easy", description: "A fluffy omelette filled with greens and salty feta for breakfast or dinner.", ingredients: ["eggs", "spinach", "feta", "milk", "butter"], directions: ["Whisk eggs with milk and a pinch of pepper for 30 seconds, until evenly mixed.", "Melt butter in a 20–25 cm (8–10-inch) nonstick pan over medium heat. Add spinach and stir for 1–2 minutes until wilted.", "Pour in eggs and reduce heat to medium-low. As the edges set, draw them toward the center with a spatula and tilt the pan so uncooked egg fills the gaps; cook 3–4 minutes until mostly set.", "Scatter feta over one half, fold the omelette, and cook 1–2 minutes more until eggs are fully set. Cut in half to serve."], photo: FOOD_PHOTOS.omelette },
  { id: 9, name: "Buttery Baked Potatoes", category: "Budget friendly", description: "Bake potatoes until fluffy inside, then serve with butter and simple seasonings.", ingredients: ["potatoes", "butter", "salt", "pepper"], directions: ["Heat oven to 425°F (220°C), about 10 minutes. Scrub potatoes, dry them, and prick each 6–8 times with a fork.", "Place potatoes directly on the oven rack with a tray underneath. Bake 45–60 minutes, turning once halfway; they are ready when a knife slides easily into the center.", "Cut a lengthwise slit, gently squeeze the ends to open, then add butter, salt, and pepper while hot (about 1 minute per potato)."], photo: FOOD_PHOTOS.bakedPotato },
  { id: 10, name: "Lemon Garlic Salmon Bowl", category: "High protein", description: "A bright bowl of salmon, vegetables, and rice finished with lemon and garlic.", ingredients: ["salmon", "lemon", "garlic", "rice", "olive oil", "mixed vegetables"], directions: ["Cook rice according to its package directions, usually 15–20 minutes; keep covered while preparing the salmon.", "Heat oven to 400°F (200°C). Place salmon on a lined tray, rub with olive oil, minced garlic, and lemon juice, then bake 12–15 minutes depending on thickness.", "Check the thickest part with a food thermometer; salmon is ready at 145°F (63°C) or when opaque and flaking easily.", "Steam or microwave mixed vegetables according to the package, usually 5–7 minutes, until hot and tender. Divide rice, vegetables, and salmon between bowls."], photo: FOOD_PHOTOS.brightSalmonBowl },
  { id: 11, name: "Roasted Veggie Quesadillas", category: "Vegetarian", description: "Crisp tortillas filled with melty cheese and whatever vegetables you have.", ingredients: ["tortillas", "cheese", "bell pepper", "onion", "corn"], directions: ["Thinly slice bell pepper and onion. Heat a teaspoon of oil in a skillet over medium heat; cook pepper, onion, and corn for 6–8 minutes, stirring, until softened.", "Place cheese and cooked vegetables on one half of each tortilla, then fold the empty half over the filling (about 2 minutes).", "Toast in a dry skillet over medium heat for 2–3 minutes per side, pressing gently, until crisp and the cheese has melted. Cut into wedges."], photo: FOOD_PHOTOS.quesadilla },
  { id: 12, name: "Coconut Chickpea Curry", category: "Plant-based", description: "A warming pantry curry with chickpeas, coconut milk, and fragrant spices.", ingredients: ["chickpeas", "coconut milk", "curry powder", "canned tomatoes", "rice"], directions: ["Cook rice according to its package directions, usually 15–20 minutes; keep covered.", "In a saucepan over medium heat, toast curry powder for 30 seconds, stirring. Add drained chickpeas, coconut milk, and canned tomatoes.", "Bring to a gentle bubble, reduce heat to low, and simmer uncovered for 15 minutes, stirring every few minutes, until thickened and hot throughout.", "Taste and adjust seasoning if available. Spoon curry over rice (about 1 minute)."], photo: FOOD_PHOTOS.chickpeaCurry },
  { id: 13, name: "Chicken Caesar Wrap", category: "Lunch", description: "Wrap chicken, crisp lettuce, and parmesan in a quick Caesar-style lunch.", ingredients: ["chicken", "tortillas", "lettuce", "parmesan", "caesar dressing"], directions: ["Cut chicken into even strips. Heat a lightly oiled skillet over medium-high and cook 6–8 minutes, turning occasionally, until the thickest strip reaches 165°F (74°C). Rest for 3 minutes, then slice.", "Chop lettuce and toss with Caesar dressing and grated parmesan for about 1 minute; use just enough dressing to lightly coat.", "Divide lettuce and chicken between tortillas. Fold in the sides, roll tightly, and serve; warm tortillas for 20 seconds first if easier to fold."], photo: FOOD_PHOTOS.chickenCaesarWrap },
  { id: 14, name: "Tomato and Lentil Soup", category: "Plant-based", description: "A filling soup made from lentils, tomatoes, broth, and pantry spices.", ingredients: ["lentils", "canned tomatoes", "vegetable broth", "onion", "carrots"], directions: ["Dice onion and carrots. Heat a little oil in a large pot over medium heat and cook vegetables for 5–7 minutes, stirring, until onion is translucent.", "Rinse lentils, then add them with canned tomatoes and vegetable broth. Bring to a boil, about 5 minutes.", "Reduce heat, cover partially, and simmer 25–30 minutes, stirring every 10 minutes, until lentils are soft. Add water if too thick; taste and season before serving."], photo: FOOD_PHOTOS.lentilSoup },
  { id: 15, name: "Pesto Vegetable Pizza", category: "Quick and easy", description: "A speedy pizza topped with pesto, mozzarella, and fresh vegetables.", ingredients: ["pizza dough", "pesto", "mozzarella", "tomato", "spinach"], directions: ["Heat oven to the temperature on the dough package, usually 425°F (220°C). If using refrigerated dough, let it sit at room temperature for 15–20 minutes so it is easier to shape.", "Stretch dough onto a tray (about 2 minutes). Spread pesto in a thin layer, leaving a 1 cm (1/2-inch) edge; add mozzarella, sliced tomato, and spinach.", "Bake on the center rack for 12–15 minutes or the package time, until the crust is browned underneath and cheese is bubbling. Rest 2 minutes before slicing."], photo: FOOD_PHOTOS.brightPizza },
  { id: 16, name: "Chicken and Vegetable Fried Rice", category: "High protein", description: "Stir-fry chicken, rice, eggs, and vegetables for a fast all-in-one meal.", ingredients: ["cooked rice", "chicken", "mixed vegetables", "eggs", "soy sauce"], directions: ["Cut chicken into small, even pieces. Heat a lightly oiled nonstick pan over medium-high and cook 6–8 minutes, stirring, until the thickest piece reaches 165°F (74°C); transfer to a clean plate.", "Add mixed vegetables to the pan and cook 4–5 minutes until hot. Push them aside, pour in beaten eggs, and scramble for 2–3 minutes until fully set.", "Add cooked rice and chicken. Stir-fry for 3–4 minutes until steaming hot (165°F / 74°C), breaking up rice clumps. Stir in soy sauce and serve."], photo: FOOD_PHOTOS.chickenRice },
  { id: 17, name: "Tuna Melt Toast", category: "Lunch", description: "Turn canned tuna and bread into a warm, cheesy lunch in minutes.", ingredients: ["tuna", "bread", "cheese", "mayonnaise", "celery"], directions: ["Drain tuna well and flake it with a fork. Finely chop celery and mix with tuna and mayonnaise for 2 minutes.", "Toast bread for 2–3 minutes until lightly crisp. Divide tuna mixture over the slices and top with cheese.", "Place on a tray and broil 1–3 minutes, watching continuously, until cheese melts and bubbles. Let cool for 1 minute before eating."], photo: FOOD_PHOTOS.tunaMelt },
  { id: 18, name: "Greek Chicken Pita", category: "High protein", description: "Stuff pita with chicken, crunchy vegetables, and a tangy yogurt sauce.", ingredients: ["chicken", "pita", "cucumber", "tomato", "yogurt"], directions: ["Cut chicken into even strips. Heat a lightly oiled skillet over medium-high and cook 6–8 minutes, turning, until the thickest piece reaches 165°F (74°C). Rest 3 minutes, then slice.", "Dice cucumber and tomato. Stir half the cucumber into yogurt with a squeeze of lemon if available; mix for 30 seconds.", "Warm pitas in a dry pan for 30 seconds per side or microwave for 15 seconds. Fill with chicken and vegetables, then spoon yogurt sauce over the top."], photo: FOOD_PHOTOS.greekPita },
  { id: 19, name: "Beef and Broccoli Noodles", category: "High protein", description: "A savory noodle stir-fry with tender beef and crisp broccoli.", ingredients: ["beef", "noodles", "broccoli", "soy sauce", "garlic"], directions: ["Cook noodles in boiling water according to the package, usually 6–10 minutes. Drain and reserve 2 tablespoons cooking water.", "Thinly slice beef across the grain and cut broccoli into small florets (about 5 minutes). Heat a lightly oiled wok or skillet over high heat.", "Sear beef in a single layer for 1–2 minutes per side (cook longer if desired). Transfer to a plate. Add broccoli and 2 tablespoons water; stir-fry 4–5 minutes until bright green and tender-crisp, then add garlic for 30 seconds.", "Return beef to the pan. Add noodles and soy sauce; toss for 1–2 minutes until hot and evenly coated, using reserved water if needed."], photo: FOOD_PHOTOS.beefNoodles },
  { id: 20, name: "Avocado Toast with Sesame", category: "Quick and easy", description: "Spread ripe avocado on toast and finish with sesame seeds and seasoning.", ingredients: ["bread", "avocado", "sesame seeds", "lemon", "olive oil"], directions: ["Toast bread for 2–4 minutes until golden and crisp.", "While it toasts, halve and pit the avocado. Mash the flesh with lemon juice and olive oil for about 1 minute, leaving it slightly chunky.", "Spread avocado over the toast and sprinkle with sesame seeds (about 30 seconds). Serve immediately."], photo: FOOD_PHOTOS.avocadoToast },
  { id: 21, name: "Sausage and Potato Skillet", category: "One pan", description: "A quick skillet of browned sausage, potatoes, and mixed vegetables.", ingredients: ["sausage", "potatoes", "mixed vegetables", "olive oil", "garlic"], directions: ["Cut potatoes into 1 cm (1/2-inch) cubes so they cook evenly. Heat olive oil in a covered skillet over medium heat; add potatoes and 2 tablespoons water. Cover and cook 12–15 minutes, stirring every 4 minutes, until fork-tender.", "Add sliced sausage and cook uncovered for 6–8 minutes, turning until browned and hot throughout; follow package directions for safe internal temperature (160°F / 71°C for pork or 165°F / 74°C for poultry).", "Stir in mixed vegetables and minced garlic. Cook 4–5 minutes, until vegetables are hot and garlic smells fragrant; serve."], photo: FOOD_PHOTOS.sausageVegetables },
  { id: 22, name: "Tropical Fruit Overnight Oats", category: "Breakfast", description: "Make a filling breakfast with oats, milk, tropical fruit, and crunchy nuts.", ingredients: ["oats", "milk", "mango", "banana", "nuts", "honey"], directions: ["In a lidded container, stir oats, milk, and honey for 30 seconds until combined.", "Cover and refrigerate for at least 4 hours, preferably overnight (8 hours), until oats are soft and thick.", "Dice mango and slice banana (about 2 minutes). Stir or loosen oats with a splash of milk if needed, then top with fruit and nuts."], photo: FOOD_PHOTOS.oatmeal },
  { id: 23, name: "Quick Shakshuka", category: "Vegetarian", description: "Simmer eggs in a spiced tomato and pepper sauce and serve with bread.", ingredients: ["eggs", "canned tomatoes", "bell pepper", "onion", "bread"], directions: ["Dice onion and bell pepper. Heat a little oil in a covered skillet over medium heat; cook vegetables for 6–8 minutes, stirring twice, until softened.", "Add canned tomatoes and simmer uncovered for 8–10 minutes, stirring occasionally, until sauce thickens slightly.", "Make four wells in the sauce and crack one egg into each. Cover and cook over low heat for 6–8 minutes, until whites are fully set; cook 1–2 minutes longer for firmer yolks.", "Toast bread for 2–3 minutes and serve alongside the eggs and sauce."], photo: FOOD_PHOTOS.shakshuka },
  { id: 24, name: "Crispy Tofu Rice Bowl", category: "Plant-based", description: "Pair golden tofu and vegetables with rice and a quick soy dressing.", ingredients: ["tofu", "rice", "broccoli", "soy sauce", "carrots"], directions: ["Cook rice according to the package, usually 15–20 minutes. Pat tofu dry with paper towel and cut into 2 cm (3/4-inch) cubes.", "Heat a thin layer of oil in a nonstick pan over medium-high. Add tofu in one layer and cook 8–10 minutes, turning every 2 minutes, until several sides are golden.", "Add sliced carrots, broccoli, and 2 tablespoons water. Cover and steam 5–7 minutes, until broccoli is bright green and tender-crisp.", "Stir in soy sauce and cook uncovered for 30 seconds. Serve tofu and vegetables over rice."], photo: FOOD_PHOTOS.tofuBowl },
  { id: 25, name: "Easy Margherita Pizza", category: "Vegetarian", description: "A classic quick pizza with tomato, mozzarella, and fresh basil.", ingredients: ["pizza dough", "tomato sauce", "mozzarella", "basil", "olive oil"], directions: ["Heat oven to the temperature listed on the dough package, usually 425°F (220°C). Let refrigerated dough sit at room temperature for 15–20 minutes, then stretch onto a tray.", "Spread tomato sauce over dough, leaving a 1 cm (1/2-inch) border. Add mozzarella evenly and drizzle with olive oil (about 2 minutes).", "Bake on the center rack for 12–15 minutes or the package time, until crust edges are golden and cheese is bubbling. Rest 2 minutes, then add basil and slice."], photo: FOOD_PHOTOS.brightPizza },
  { id: 26, name: "Turkey and Avocado Sandwich", category: "Lunch", description: "Stack turkey, avocado, and crunchy greens into a satisfying sandwich.", ingredients: ["bread", "turkey", "avocado", "lettuce", "tomato"], directions: ["Rinse and dry lettuce and tomato. Slice tomato and avocado just before assembling (about 3 minutes).", "Spread mashed or sliced avocado on two bread slices. Add turkey, lettuce, and tomato, then close with the remaining bread (about 2 minutes).", "Cut each sandwich in half. For toast, toast bread for 2–3 minutes before assembling; serve immediately."], photo: FOOD_PHOTOS.turkeyAvocadoSandwich },
  { id: 27, name: "Butternut Squash Soup", category: "Vegetarian", description: "A smooth, comforting soup made with squash, onion, broth, and a little cream.", ingredients: ["butternut squash", "onion", "vegetable broth", "cream", "garlic"], directions: ["Peel squash, scoop out seeds, and cut flesh into 2 cm (3/4-inch) cubes; dice onion (about 10 minutes).", "Heat a little oil in a large pot over medium heat. Cook onion and minced garlic for 4–5 minutes until softened. Add squash and broth; bring to a boil.", "Reduce heat, cover, and simmer 18–22 minutes, stirring once, until squash is easily pierced with a fork.", "Blend carefully until smooth, working in batches if needed. Stir in cream and warm over low heat for 2 minutes; do not boil."], photo: FOOD_PHOTOS.butternutSoup },
  { id: 28, name: "Garlic Butter Shrimp Pasta", category: "High protein", description: "Quick-cooking shrimp and garlic butter turn pasta into a special-feeling meal.", ingredients: ["shrimp", "pasta", "butter", "garlic", "lemon"], directions: ["Bring salted water to a boil and cook pasta for the package time, usually 8–12 minutes. Reserve 1/4 cup pasta water, then drain.", "While pasta cooks, melt butter in a skillet over medium heat. Add minced garlic and stir for 30 seconds, taking care not to brown it.", "Add shrimp in a single layer. Cook 2–3 minutes per side until opaque and firm; the thickest shrimp should reach 145°F (63°C).", "Squeeze lemon over shrimp, add pasta, and toss for 1 minute. Add reserved pasta water a tablespoon at a time if needed, then serve."], photo: FOOD_PHOTOS.shrimpPasta },
  { id: 29, name: "Roasted Sweet Potato and Black Bean Tacos", category: "Plant-based", description: "Fill tortillas with roasted sweet potato, black beans, and avocado for a hearty taco.", ingredients: ["sweet potato", "black beans", "tortillas", "avocado", "lime"], directions: ["Heat oven to 425°F (220°C), about 10 minutes. Peel sweet potato and cut into 2 cm (3/4-inch) cubes. Toss with a little oil and spread in one layer on a lined tray.", "Roast 25–30 minutes, turning after 15 minutes, until browned at the edges and fork-tender. Meanwhile, drain and rinse beans and warm in a saucepan for 5 minutes.", "Warm tortillas in a dry skillet for 20–30 seconds per side. Mash avocado with lime juice for about 1 minute.", "Fill tortillas with sweet potato and beans, then top with avocado (about 2 minutes). Serve while warm."], photo: FOOD_PHOTOS.sweetPotatoTacos },
  { id: 30, name: "Apple Cinnamon Pancakes", category: "Breakfast", description: "Fluffy pancakes with apple and cinnamon make a cozy weekend breakfast.", ingredients: ["apples", "flour", "eggs", "milk", "cinnamon"], directions: ["Grate or finely dice apple (about 3 minutes). In a bowl, whisk flour and cinnamon; in a second bowl, whisk eggs and milk for 30 seconds.", "Pour wet mixture into dry ingredients and stir just until no dry flour remains, about 30 seconds; fold in apple. Rest batter for 5 minutes.", "Heat a lightly buttered nonstick pan over medium-low. Pour about 1/4 cup batter per pancake. Cook 2–3 minutes, until bubbles form and edges look set.", "Flip and cook 1–2 minutes more until golden and the center springs back. Repeat with remaining batter, lowering heat if pancakes brown too quickly."], photo: FOOD_PHOTOS.applePancakes },
  { id: 31, name: "Chicken Fajita Tacos", category: "High protein", description: "Seasoned chicken, sweet peppers, and warm tortillas make an easy taco-night favorite.", ingredients: ["chicken", "bell pepper", "onion", "tortillas", "lime"], directions: ["Cut chicken, bell pepper, and onion into thin strips about 1 cm (1/2 inch) wide (about 8 minutes).", "Heat a lightly oiled skillet over medium-high. Cook chicken strips in a single layer for 5–7 minutes, turning once, until the thickest reaches 165°F (74°C). Transfer to a clean plate.", "Add peppers and onion to the pan; cook 5–7 minutes, stirring, until softened and lightly browned. Return chicken and squeeze lime over the mixture; toss for 1 minute.", "Warm tortillas in a dry pan for 20–30 seconds per side. Divide filling between tortillas and serve."], photo: FOOD_PHOTOS.chickenTacos },
  { id: 32, name: "Creamy Spinach Gnocchi", category: "Vegetarian", description: "Pillowy gnocchi and spinach come together in a quick, creamy skillet sauce.", ingredients: ["gnocchi", "spinach", "cream", "parmesan", "garlic"], directions: ["Cook gnocchi according to the package, usually 2–3 minutes in boiling water; drain when they float and reserve 1/4 cup cooking water.", "Warm a little oil in a skillet over medium heat. Add minced garlic and stir 30 seconds. Pour in cream and simmer gently for 3 minutes.", "Add spinach and stir for 2 minutes until wilted. Add gnocchi and parmesan; toss for 1–2 minutes until coated.", "Loosen sauce with reserved cooking water, 1 tablespoon at a time. Toss for 1 minute and serve warm."], photo: FOOD_PHOTOS.mushroomPasta },
  { id: 33, name: "Quick Veggie Ramen", category: "Quick and easy", description: "A comforting bowl of noodles with vegetables, egg, and a savory broth.", ingredients: ["ramen noodles", "vegetable broth", "eggs", "spinach", "green onion", "soy sauce"], directions: ["Bring vegetable broth to a simmer in a saucepan over medium heat, about 5 minutes. Stir in soy sauce.", "Add ramen noodles and cook for the package time, usually 3–4 minutes. Stir in spinach for the final minute until wilted.", "For soft-boiled eggs, simmer in a separate pan for 6–7 minutes, then cool under cold water and peel; for firm yolks, cook 10–12 minutes. (Alternatively, fry eggs for 3–4 minutes until whites are set.)", "Divide noodles and broth between bowls. Halve eggs, slice green onion, and add both on top (about 2 minutes)."], photo: FOOD_PHOTOS.ramen },
  { id: 34, name: "Honey Mustard Salmon Tray Bake", category: "High protein", description: "Salmon and broccoli roast together with a simple sweet-tangy glaze.", ingredients: ["salmon", "broccoli", "honey", "mustard", "olive oil", "lemon"], directions: ["Heat oven to 400°F (200°C), about 10 minutes. Cut broccoli into bite-size florets and toss with half the olive oil on a lined tray.", "Roast broccoli for 8 minutes. Meanwhile, mix honey, mustard, lemon juice, and remaining oil; brush over salmon.", "Move broccoli to the sides of the tray and place salmon in the center. Roast 12–15 minutes, until salmon reaches 145°F (63°C) at its thickest part and flakes easily; broccoli should be browned and tender.", "Squeeze extra lemon over the salmon and serve (about 1 minute)."], photo: FOOD_PHOTOS.salmon },
  { id: 35, name: "Greek Cucumber and Feta Salad", category: "Vegetarian", description: "A crisp, bright salad of cucumber, tomato, olives, and feta with lemon dressing.", ingredients: ["cucumber", "tomato", "feta", "olives", "lemon", "olive oil"], directions: ["Rinse and dry cucumber and tomatoes. Cut into bite-size pieces and put in a serving bowl (about 5 minutes).", "Add olives and crumble feta over the vegetables (about 1 minute).", "Whisk lemon juice and olive oil with a pinch of salt for 30 seconds. Pour over the salad and toss gently for 30 seconds.", "Serve immediately, or chill for up to 15 minutes for a colder salad."], photo: FOOD_PHOTOS.greekSalad },
  { id: 36, name: "Weeknight Turkey Chili", category: "High protein", description: "A hearty one-pot chili with turkey, beans, and tomatoes.", ingredients: ["ground turkey", "black beans", "canned tomatoes", "onion", "chili powder"], directions: ["Dice onion. Heat a large pot over medium-high with a little oil; add ground turkey and cook 6–8 minutes, breaking it up, until no pink remains and it reaches 165°F (74°C).", "Add onion and cook 4–5 minutes until softened. Stir in chili powder for 30 seconds.", "Drain and rinse beans; add them and canned tomatoes. Bring to a bubble, then reduce heat and simmer uncovered for 20 minutes, stirring every 5 minutes.", "Taste and adjust seasoning if available (about 1 minute). Serve hot; cool leftovers promptly and refrigerate."], photo: FOOD_PHOTOS.lentilSoup },
  { id: 37, name: "Crispy Zucchini Fritters", category: "Vegetarian", description: "Golden pan-fried zucchini fritters make a tasty snack or light meal.", ingredients: ["zucchini", "eggs", "flour", "parmesan", "yogurt"], directions: ["Grate zucchini, toss with a pinch of salt, and leave in a sieve for 10 minutes. Squeeze firmly in a clean towel until most liquid is removed.", "Mix zucchini with beaten egg, flour, and parmesan for about 1 minute, until the mixture holds together when pressed.", "Heat a thin layer of oil in a skillet over medium for 2 minutes. Drop in 2-tablespoon portions and flatten to 1 cm (1/2-inch) thick.", "Cook 3–4 minutes per side until deep golden and cooked through. Transfer to a paper towel-lined plate and serve with yogurt."], photo: FOOD_PHOTOS.quesadilla },
  { id: 38, name: "Peanut Butter Banana Overnight Oats", category: "Breakfast", description: "Make-ahead oats with banana and peanut butter for an easy breakfast.", ingredients: ["oats", "milk", "banana", "peanut butter", "honey"], directions: ["Stir oats, milk, peanut butter, and honey in a covered jar for 30–60 seconds until evenly combined.", "Cover and refrigerate at least 4 hours, preferably overnight (8 hours), until oats soften and mixture thickens.", "Slice banana and add it just before serving (about 1 minute). Stir in a splash of milk if the oats are thicker than you like."], photo: FOOD_PHOTOS.oatmeal },
  { id: 39, name: "Garlic Shrimp Tacos", category: "High protein", description: "Quick-seared shrimp, crunchy slaw, and lime make a fresh taco dinner.", ingredients: ["shrimp", "tortillas", "cabbage", "garlic", "lime", "yogurt"], directions: ["Thinly slice cabbage. Stir yogurt with lime juice for 30 seconds to make a sauce; set aside (about 5 minutes total).", "Heat a lightly oiled skillet over medium-high. Add minced garlic and stir for 30 seconds. Add shrimp in one layer and cook 2–3 minutes per side until opaque and firm (145°F / 63°C).", "Warm tortillas in a dry skillet for 20–30 seconds per side.", "Fill tortillas with cabbage and shrimp, drizzle with lime-yogurt sauce, and plate in about 2 minutes; serve immediately."], photo: FOOD_PHOTOS.chickenTacos },
  { id: 40, name: "Roasted Veggie Couscous", category: "Plant-based", description: "A colorful bowl of roasted vegetables and fluffy couscous with lemon.", ingredients: ["couscous", "chickpeas", "zucchini", "bell pepper", "lemon", "olive oil"], directions: ["Heat oven to 425°F (220°C), about 10 minutes. Cut zucchini and bell pepper into 2 cm (3/4-inch) pieces; toss with olive oil and spread on a lined tray.", "Roast vegetables for 20–25 minutes, turning once, until browned and fork-tender. Drain chickpeas, add them to the tray for the final 5 minutes to heat through.", "Prepare couscous according to package directions, usually by pouring boiling water over it, covering for 5 minutes, then fluffing with a fork.", "Divide couscous between bowls, top with roasted vegetables and chickpeas, and finish with lemon juice (about 2 minutes)."], photo: FOOD_PHOTOS.brightChickpeaBowl }
];

// Amounts are approximate for two servings; each array follows its recipe's ingredient order.
const RECIPE_PORTIONS = {
  1: { servings: 2, amounts: ["200 g (7 oz)", "1 cup", "2 cloves", "1 tbsp", "2 tbsp, grated", "2 tbsp, chopped"] },
  2: { servings: 2, amounts: ["250 g (9 oz)", "2 cups", "1/2 cup, uncooked", "1 tbsp", "2 cloves"] },
  3: { servings: 2, amounts: ["2 cups", "1 1/2 cups", "2", "1 tbsp"] },
  4: { servings: 2, amounts: ["1 (15 oz) can, drained", "4 small", "1/2 cup", "1/2 cup, shredded", "1"] },
  5: { servings: 2, amounts: ["1 (15 oz) can, drained", "1/2 cup, uncooked", "1/2", "1 medium", "1/4 cup, crumbled", "1"] },
  6: { servings: 2, amounts: ["4 links", "2 medium", "1 small head", "1 tbsp", "2 cloves"] },
  7: { servings: 2, amounts: ["200 g (7 oz)", "2 cups, sliced", "1/2 cup", "2 cloves", "1/4 cup, grated"] },
  8: { servings: 2, amounts: ["4", "1 packed cup", "1/4 cup, crumbled", "1 tbsp", "1 tsp"] },
  9: { servings: 2, amounts: ["2 medium", "2 tbsp", "1/4 tsp", "A few grinds"] },
  10: { servings: 2, amounts: ["2 fillets (about 140 g / 5 oz each)", "1", "2 cloves", "1/2 cup, uncooked", "1 tbsp", "2 cups"] },
  11: { servings: 2, amounts: ["4 small", "1 cup, shredded", "1", "1/2 medium", "1/2 cup"] },
  12: { servings: 2, amounts: ["1 (15 oz) can, drained", "1 (13.5 oz) can", "1 tbsp", "1 (14 oz) can", "1/2 cup, uncooked"] },
  13: { servings: 2, amounts: ["250 g (9 oz)", "2 large", "2 cups, shredded", "1/4 cup, grated", "2 tbsp"] },
  14: { servings: 2, amounts: ["3/4 cup, rinsed", "1 (14 oz) can", "4 cups", "1 medium", "2 medium"] },
  15: { servings: 2, amounts: ["1 (12-inch) crust", "1/4 cup", "1 cup, shredded", "1 medium", "1 packed cup"] },
  16: { servings: 2, amounts: ["2 cups", "200 g (7 oz)", "1 1/2 cups", "2", "1 tbsp"] },
  17: { servings: 2, amounts: ["1 (5 oz) can, drained", "4 slices", "2 slices", "2 tbsp", "1 stalk"] },
  18: { servings: 2, amounts: ["250 g (9 oz)", "2", "1/2", "1 medium", "1/2 cup"] },
  19: { servings: 2, amounts: ["250 g (9 oz)", "200 g (7 oz)", "2 cups florets", "2 tbsp", "2 cloves"] },
  20: { servings: 2, amounts: ["2 slices", "1", "1 tsp", "1/2", "1 tsp"] },
  21: { servings: 2, amounts: ["3 links", "2 medium", "1 1/2 cups", "1 tbsp", "2 cloves"] },
  22: { servings: 2, amounts: ["1 cup", "1 cup", "1/2 cup, diced", "1 medium", "2 tbsp", "1 tbsp"] },
  23: { servings: 2, amounts: ["4", "1 (14 oz) can", "1 medium", "1 medium", "2 slices"] },
  24: { servings: 2, amounts: ["250 g (9 oz)", "1/2 cup, uncooked", "1 cup florets", "1 tbsp", "2 medium"] },
  25: { servings: 2, amounts: ["1 (12-inch) crust", "1/2 cup", "1 cup, shredded", "1/4 cup leaves", "1 tbsp"] },
  26: { servings: 2, amounts: ["4 slices", "200 g (7 oz)", "1", "4 leaves", "1 medium"] },
  27: { servings: 2, amounts: ["1 small (about 700 g / 1 1/2 lb)", "1 medium", "3 cups", "1/4 cup", "2 cloves"] },
  28: { servings: 2, amounts: ["250 g (9 oz), peeled", "200 g (7 oz)", "3 tbsp", "3 cloves", "1"] },
  29: { servings: 2, amounts: ["1 large", "1 (15 oz) can, drained", "4 small", "1", "1"] },
  30: { servings: 2, amounts: ["1 medium", "1 cup", "2", "3/4 cup", "1 tsp"] },
  31: { servings: 2, amounts: ["250 g (9 oz)", "1", "1/2", "4 small", "1"] },
  32: { servings: 2, amounts: ["500 g (1 lb)", "2 packed cups", "1/2 cup", "1/4 cup, grated", "2 cloves"] },
  33: { servings: 2, amounts: ["2 packs", "4 cups", "2", "2 packed cups", "2", "1 tbsp"] },
  34: { servings: 2, amounts: ["2 fillets (about 140 g / 5 oz each)", "1 small head", "1 tbsp", "1 tbsp", "1 tbsp", "1/2"] },
  35: { servings: 2, amounts: ["1", "2 medium", "1/3 cup, crumbled", "1/4 cup", "1", "1 tbsp"] },
  36: { servings: 2, amounts: ["250 g (9 oz)", "1 (15 oz) can, drained", "1 (14 oz) can", "1/2 medium", "1 tsp"] },
  37: { servings: 2, amounts: ["2 medium", "1", "1/3 cup", "1/4 cup, grated", "1/4 cup"] },
  38: { servings: 2, amounts: ["1 cup", "1 cup", "1", "2 tbsp", "1 tsp"] },
  39: { servings: 2, amounts: ["250 g (9 oz), peeled", "4 small", "2 cups, shredded", "2 cloves", "1", "1/4 cup"] },
  40: { servings: 2, amounts: ["1/2 cup, uncooked", "1 (15 oz) can, drained", "1 medium", "1", "1", "1 tbsp"] }
};

// Approximate nutrition per serving, based on the listed two-serving recipe amounts.
const RECIPE_NUTRITION = {
  1: { calories: 510, protein: 17, carbs: 78, fat: 14, fiber: 6 },
  2: { calories: 520, protein: 38, carbs: 62, fat: 13, fiber: 5 },
  3: { calories: 390, protein: 13, carbs: 63, fat: 10, fiber: 6 },
  4: { calories: 520, protein: 20, carbs: 65, fat: 20, fiber: 14 },
  5: { calories: 480, protein: 18, carbs: 70, fat: 15, fiber: 14 },
  6: { calories: 640, protein: 25, carbs: 55, fat: 38, fiber: 7 },
  7: { calories: 650, protein: 20, carbs: 78, fat: 27, fiber: 5 },
  8: { calories: 330, protein: 22, carbs: 5, fat: 24, fiber: 1 },
  9: { calories: 300, protein: 7, carbs: 54, fat: 8, fiber: 6 },
  10: { calories: 620, protein: 38, carbs: 63, fat: 22, fiber: 7 },
  11: { calories: 430, protein: 17, carbs: 52, fat: 18, fiber: 5 },
  12: { calories: 620, protein: 17, carbs: 88, fat: 23, fiber: 14 },
  13: { calories: 540, protein: 42, carbs: 46, fat: 20, fiber: 4 },
  14: { calories: 380, protein: 20, carbs: 70, fat: 4, fiber: 17 },
  15: { calories: 510, protein: 22, carbs: 61, fat: 20, fiber: 5 },
  16: { calories: 570, protein: 38, carbs: 66, fat: 16, fiber: 5 },
  17: { calories: 420, protein: 27, carbs: 39, fat: 19, fiber: 3 },
  18: { calories: 480, protein: 45, carbs: 45, fat: 12, fiber: 4 },
  19: { calories: 650, protein: 42, carbs: 74, fat: 20, fiber: 7 },
  20: { calories: 360, protein: 8, carbs: 39, fat: 22, fiber: 10 },
  21: { calories: 620, protein: 23, carbs: 57, fat: 37, fiber: 7 },
  22: { calories: 480, protein: 15, carbs: 74, fat: 17, fiber: 10 },
  23: { calories: 460, protein: 24, carbs: 66, fat: 13, fiber: 9 },
  24: { calories: 530, protein: 29, carbs: 71, fat: 15, fiber: 10 },
  25: { calories: 540, protein: 23, carbs: 65, fat: 22, fiber: 4 },
  26: { calories: 520, protein: 34, carbs: 52, fat: 18, fiber: 9 },
  27: { calories: 250, protein: 6, carbs: 36, fat: 11, fiber: 7 },
  28: { calories: 680, protein: 38, carbs: 78, fat: 26, fiber: 4 },
  29: { calories: 550, protein: 16, carbs: 84, fat: 17, fiber: 17 },
  30: { calories: 430, protein: 14, carbs: 71, fat: 11, fiber: 5 },
  31: { calories: 480, protein: 40, carbs: 49, fat: 14, fiber: 5 },
  32: { calories: 650, protein: 18, carbs: 96, fat: 23, fiber: 8 },
  33: { calories: 480, protein: 20, carbs: 75, fat: 13, fiber: 6 },
  34: { calories: 490, protein: 38, carbs: 28, fat: 25, fiber: 7 },
  35: { calories: 280, protein: 10, carbs: 18, fat: 20, fiber: 6 },
  36: { calories: 460, protein: 34, carbs: 56, fat: 10, fiber: 15 },
  37: { calories: 300, protein: 15, carbs: 29, fat: 15, fiber: 4 },
  38: { calories: 520, protein: 18, carbs: 75, fat: 18, fiber: 11 },
  39: { calories: 470, protein: 35, carbs: 48, fat: 10, fiber: 5 },
  40: { calories: 510, protein: 18, carbs: 85, fat: 12, fiber: 13 }
};

// Approximate hands-on preparation and cooking times for the full recipe.
const RECIPE_TIMES = {
  1: { prep: 5, cook: 15 }, 2: { prep: 10, cook: 20 }, 3: { prep: 5, cook: 15 },
  4: { prep: 5, cook: 10 }, 5: { prep: 10, cook: 20 }, 6: { prep: 10, cook: 40 },
  7: { prep: 5, cook: 15 }, 8: { prep: 5, cook: 10 }, 9: { prep: 5, cook: 50 },
  10: { prep: 5, cook: 20 }, 11: { prep: 10, cook: 10 }, 12: { prep: 5, cook: 25 },
  13: { prep: 10, cook: 10 }, 14: { prep: 10, cook: 35 }, 15: { prep: 10, cook: 15 },
  16: { prep: 10, cook: 15 }, 17: { prep: 5, cook: 5 }, 18: { prep: 10, cook: 10 },
  19: { prep: 10, cook: 15 }, 20: { prep: 5, cook: 5 }, 21: { prep: 10, cook: 25 },
  22: { prep: 5, cook: 0, chill: 240 }, 23: { prep: 10, cook: 20 }, 24: { prep: 10, cook: 25 },
  25: { prep: 10, cook: 15 }, 26: { prep: 5, cook: 0 }, 27: { prep: 10, cook: 30 },
  28: { prep: 5, cook: 15 }, 29: { prep: 10, cook: 30 }, 30: { prep: 10, cook: 15 },
  31: { prep: 10, cook: 20 }, 32: { prep: 5, cook: 10 }, 33: { prep: 5, cook: 10 },
  34: { prep: 10, cook: 25 }, 35: { prep: 10, cook: 0 }, 36: { prep: 10, cook: 30 },
  37: { prep: 15, cook: 10 }, 38: { prep: 5, cook: 0, chill: 240 }, 39: { prep: 10, cook: 10 },
  40: { prep: 10, cook: 30 }
};

const RECIPE_APPLIANCES = {
  1: ["Stove"], 2: ["Stove"], 3: ["Stove"], 4: ["Stove"], 5: ["Stove"],
  6: ["Oven", "Air fryer"], 7: ["Stove"], 8: ["Stove"], 9: ["Oven", "Air fryer"],
  10: ["Oven", "Stove"], 11: ["Stove"], 12: ["Stove"], 13: ["Stove"],
  14: ["Stove"], 15: ["Oven"], 16: ["Stove"], 17: ["Stove"], 18: ["Stove"],
  19: ["Stove"], 20: ["No-cook"], 21: ["Stove"], 22: ["No-cook"], 23: ["Stove"],
  24: ["Stove"], 25: ["Oven"], 26: ["No-cook"], 27: ["Stove"], 28: ["Stove"],
  29: ["Oven", "Air fryer"], 30: ["Stove"], 31: ["Stove", "Air fryer"],
  32: ["Stove"], 33: ["Stove"], 34: ["Oven", "Air fryer"], 35: ["No-cook"],
  36: ["Stove"], 37: ["Stove", "Air fryer"], 38: ["No-cook"], 39: ["Stove", "Air fryer"],
  40: ["Oven", "Air fryer"]
};

const RECIPE_MEAL_TYPES = {
  "Healthy": [3, 5, 8, 10, 12, 14, 18, 20, 22, 23, 24, 29, 33, 34, 35, 38, 39, 40],
  "High protein": [2, 6, 10, 13, 16, 18, 19, 24, 28, 31, 34, 36, 39],
  "Vegetarian": [1, 3, 5, 7, 8, 9, 11, 15, 20, 23, 25, 27, 30, 32, 33, 35, 37, 40],
  "Plant-based": [5, 12, 14, 20, 29, 35, 40],
  "Quick & easy": [1, 2, 3, 4, 8, 11, 13, 15, 16, 17, 20, 21, 24, 25, 26, 28, 30, 31, 32, 33, 35, 38, 39],
  "Breakfast": [8, 22, 30, 38],
  "Budget-friendly": [4, 9, 14, 17, 20, 23, 26, 29, 30, 38],
  "Comfort food": [7, 9, 12, 14, 17, 21, 27, 32, 33, 36]
};
