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
  { id: 1, name: "Pantry Tomato Pasta", category: "Vegetarian", description: "A quick pasta made with pantry tomatoes, herbs, and whatever pasta you have on hand.", ingredients: ["pasta", "canned tomatoes", "garlic", "olive oil", "parmesan", "basil"], directions: ["Boil the pasta in a pot of water until tender, then drain.", "Warm olive oil in a pan and cook the garlic briefly. Add canned tomatoes and simmer until the sauce thickens.", "Stir the pasta into the sauce and finish with basil and parmesan."], photo: FOOD_PHOTOS.brightPasta },
  { id: 2, name: "Chicken Veggie Stir-Fry", category: "High protein", description: "Turns chicken and mixed vegetables into a fast, satisfying stir-fry.", ingredients: ["chicken", "mixed vegetables", "rice", "soy sauce", "garlic"], directions: ["Cook the rice according to its package directions.", "In a hot nonstick pan, cook the chicken pieces, stirring until fully cooked through (165°F / 74°C).", "Add garlic and mixed vegetables; stir-fry until the vegetables are hot and tender-crisp.", "Stir in soy sauce and serve over the rice."], photo: FOOD_PHOTOS.chickenStirFry },
  { id: 3, name: "Veggie Fried Rice", category: "Vegetarian", description: "Uses cooked rice and fridge vegetables for an easy meal with optional eggs.", ingredients: ["cooked rice", "mixed vegetables", "eggs", "soy sauce"], directions: ["Heat a large nonstick pan and cook the mixed vegetables until hot.", "Add the cooked rice and stir-fry until steaming. Push the rice to one side.", "Scramble the eggs in the open space, then mix them through the rice.", "Season with soy sauce and serve hot."], photo: FOOD_PHOTOS.brightFriedRice },
  { id: 4, name: "Black Bean Tacos", category: "Budget friendly", description: "Combines beans, salsa, and tortillas with any extra toppings you have available.", ingredients: ["black beans", "tortillas", "salsa", "cheese", "avocado"], directions: ["Warm the black beans in a small saucepan until hot.", "Heat the tortillas in a dry pan until soft and warm.", "Fill each tortilla with beans, salsa, cheese, and sliced avocado."], photo: FOOD_PHOTOS.blackBeanTacos },
  { id: 5, name: "Mediterranean Chickpea Bowl", category: "Plant-based", description: "Builds a fresh bowl from chickpeas, grains, vegetables, and a simple dressing.", ingredients: ["chickpeas", "quinoa", "cucumber", "tomato", "feta", "lemon"], directions: ["Rinse and cook the quinoa according to its package directions, then let it cool slightly.", "Dice the cucumber and tomato, and drain the chickpeas.", "Squeeze lemon over the quinoa and chickpeas, then divide into bowls.", "Top with cucumber, tomato, and crumbled feta."], photo: FOOD_PHOTOS.brightChickpeaBowl },
  { id: 6, name: "One-Pan Sausage and Vegetables", category: "Weeknight", description: "Roasts sausage and available vegetables together for a low-effort dinner.", ingredients: ["sausage", "potatoes", "broccoli", "olive oil", "garlic"], directions: ["Heat the oven to 425°F (220°C). Cut the potatoes into small chunks and the broccoli into florets.", "Toss the potatoes with olive oil and garlic on a baking tray. Roast until beginning to soften, about 20 minutes.", "Add the sausage and broccoli to the tray and roast until the vegetables are tender and the sausage is cooked through, following its package directions."], photo: FOOD_PHOTOS.sausageVegetables },
  { id: 7, name: "Creamy Mushroom Pasta", category: "Comfort food", description: "A cozy, creamy pasta that makes good use of mushrooms and a splash of cream.", ingredients: ["pasta", "mushrooms", "cream", "garlic", "parmesan"], directions: ["Boil the pasta until tender, then drain.", "Slice the mushrooms. Cook them in a pan until browned, then add the garlic and cook briefly.", "Pour in the cream and simmer gently until warmed and slightly thickened.", "Toss the pasta with the sauce and finish with parmesan."], photo: FOOD_PHOTOS.mushroomPasta },
  { id: 8, name: "Spinach and Feta Omelette", category: "Quick and easy", description: "A fluffy omelette filled with greens and salty feta for breakfast or dinner.", ingredients: ["eggs", "spinach", "feta", "milk", "butter"], directions: ["Whisk the eggs with a splash of milk.", "Melt butter in a nonstick pan and cook the spinach until wilted.", "Pour in the eggs and cook over medium-low heat, gently lifting the edges as they set.", "Add crumbled feta, fold the omelette, and cook until the eggs are fully set."], photo: FOOD_PHOTOS.omelette },
  { id: 9, name: "Buttery Baked Potatoes", category: "Budget friendly", description: "Bake potatoes until fluffy inside, then serve with butter and simple seasonings.", ingredients: ["potatoes", "butter", "salt", "pepper"], directions: ["Heat the oven to 425°F (220°C). Scrub the potatoes and prick them several times with a fork.", "Bake directly on the oven rack until the centers are soft when pierced, about 45–60 minutes depending on size.", "Split each potato and serve with butter, salt, and pepper."], photo: FOOD_PHOTOS.bakedPotato },
  { id: 10, name: "Lemon Garlic Salmon Bowl", category: "High protein", description: "A bright bowl of salmon, vegetables, and rice finished with lemon and garlic.", ingredients: ["salmon", "lemon", "garlic", "rice", "olive oil", "mixed vegetables"], directions: ["Cook the rice according to its package directions.", "Place the salmon on a lined baking tray. Add minced garlic, lemon juice, and a little olive oil.", "Bake at 400°F (200°C) until the salmon flakes easily and reaches 145°F (63°C) at the thickest part.", "Cook the mixed vegetables until tender, then serve everything over rice."], photo: FOOD_PHOTOS.brightSalmonBowl },
  { id: 11, name: "Roasted Veggie Quesadillas", category: "Vegetarian", description: "Crisp tortillas filled with melty cheese and whatever vegetables you have.", ingredients: ["tortillas", "cheese", "bell pepper", "onion", "corn"], directions: ["Thinly slice the bell pepper and onion, then cook them with the corn in a pan until tender.", "Place cheese and the vegetables on one half of each tortilla, then fold it over.", "Toast in a dry pan over medium heat, turning once, until the tortilla is crisp and the cheese has melted."], photo: FOOD_PHOTOS.quesadilla },
  { id: 12, name: "Coconut Chickpea Curry", category: "Plant-based", description: "A warming pantry curry with chickpeas, coconut milk, and fragrant spices.", ingredients: ["chickpeas", "coconut milk", "curry powder", "canned tomatoes", "rice"], directions: ["Cook the rice according to its package directions.", "Add chickpeas, coconut milk, canned tomatoes, and curry powder to a saucepan.", "Simmer gently, stirring occasionally, until hot and slightly thickened.", "Spoon the curry over rice."], photo: FOOD_PHOTOS.chickpeaCurry },
  { id: 13, name: "Chicken Caesar Wrap", category: "Lunch", description: "Wrap chicken, crisp lettuce, and parmesan in a quick Caesar-style lunch.", ingredients: ["chicken", "tortillas", "lettuce", "parmesan", "caesar dressing"], directions: ["Cook the chicken in a pan until fully cooked through (165°F / 74°C), then slice it.", "Toss chopped lettuce with Caesar dressing and parmesan.", "Divide the lettuce and chicken between the tortillas, roll them up, and serve."], photo: FOOD_PHOTOS.chickenCaesarWrap },
  { id: 14, name: "Tomato and Lentil Soup", category: "Plant-based", description: "A filling soup made from lentils, tomatoes, broth, and pantry spices.", ingredients: ["lentils", "canned tomatoes", "vegetable broth", "onion", "carrots"], directions: ["Dice the onion and carrots. Cook them in a large pot until they begin to soften.", "Stir in the lentils, canned tomatoes, and vegetable broth.", "Bring to a boil, then lower the heat and simmer until the lentils are tender, adding water if the soup gets too thick."], photo: FOOD_PHOTOS.lentilSoup },
  { id: 15, name: "Pesto Vegetable Pizza", category: "Quick and easy", description: "A speedy pizza topped with pesto, mozzarella, and fresh vegetables.", ingredients: ["pizza dough", "pesto", "mozzarella", "tomato", "spinach"], directions: ["Heat the oven and prepare the pizza dough according to its package directions.", "Spread pesto over the dough, then add mozzarella, sliced tomato, and spinach.", "Bake according to the dough directions until the crust is golden and the cheese is bubbling."], photo: FOOD_PHOTOS.brightPizza },
  { id: 16, name: "Chicken and Vegetable Fried Rice", category: "High protein", description: "Stir-fry chicken, rice, eggs, and vegetables for a fast all-in-one meal.", ingredients: ["cooked rice", "chicken", "mixed vegetables", "eggs", "soy sauce"], directions: ["Cook the chicken in a hot nonstick pan until fully cooked through (165°F / 74°C), then set it aside.", "Add the mixed vegetables and cook until hot. Push them to one side and scramble the eggs in the pan.", "Add the cooked rice and chicken. Stir-fry until steaming, then season with soy sauce."], photo: FOOD_PHOTOS.chickenRice },
  { id: 17, name: "Tuna Melt Toast", category: "Lunch", description: "Turn canned tuna and bread into a warm, cheesy lunch in minutes.", ingredients: ["tuna", "bread", "cheese", "mayonnaise", "celery"], directions: ["Drain the tuna and mix it with mayonnaise and finely chopped celery.", "Toast the bread lightly, then spoon the tuna mixture on top and add cheese.", "Broil until the cheese is melted and bubbling. Watch closely so the toast does not burn."], photo: FOOD_PHOTOS.tunaMelt },
  { id: 18, name: "Greek Chicken Pita", category: "High protein", description: "Stuff pita with chicken, crunchy vegetables, and a tangy yogurt sauce.", ingredients: ["chicken", "pita", "cucumber", "tomato", "yogurt"], directions: ["Cook the chicken in a pan until fully cooked through (165°F / 74°C), then slice it.", "Dice the cucumber and tomato, and stir some cucumber into the yogurt.", "Warm the pita, fill it with chicken and vegetables, and spoon the yogurt sauce over the top."], photo: FOOD_PHOTOS.greekPita },
  { id: 19, name: "Beef and Broccoli Noodles", category: "High protein", description: "A savory noodle stir-fry with tender beef and crisp broccoli.", ingredients: ["beef", "noodles", "broccoli", "soy sauce", "garlic"], directions: ["Cook the noodles according to their package directions and drain.", "Thinly slice the beef and cut the broccoli into small florets.", "Sear the beef in a hot pan until cooked to your preference. Add garlic and broccoli; stir-fry until the broccoli is tender-crisp.", "Add the noodles and soy sauce, toss to combine, and serve hot."], photo: FOOD_PHOTOS.beefNoodles },
  { id: 20, name: "Avocado Toast with Sesame", category: "Quick and easy", description: "Spread ripe avocado on toast and finish with sesame seeds and seasoning.", ingredients: ["bread", "avocado", "sesame seeds", "lemon", "olive oil"], directions: ["Toast the bread until crisp.", "Mash the avocado with a squeeze of lemon and a drizzle of olive oil.", "Spread the avocado over the toast and sprinkle with sesame seeds."], photo: FOOD_PHOTOS.avocadoToast },
  { id: 21, name: "Sausage and Potato Skillet", category: "One pan", description: "A quick skillet of browned sausage, potatoes, and mixed vegetables.", ingredients: ["sausage", "potatoes", "mixed vegetables", "olive oil", "garlic"], directions: ["Cut the potatoes into small cubes. Warm olive oil in a covered skillet and cook the potatoes until nearly tender, stirring occasionally.", "Add the sausage and cook until browned and cooked through, following its package directions.", "Stir in the mixed vegetables and garlic; cook until hot and fragrant."], photo: FOOD_PHOTOS.sausageVegetables },
  { id: 22, name: "Tropical Fruit Overnight Oats", category: "Breakfast", description: "Make a filling breakfast with oats, milk, tropical fruit, and crunchy nuts.", ingredients: ["oats", "milk", "mango", "banana", "nuts", "honey"], directions: ["Stir the oats, milk, and honey together in a jar or bowl.", "Cover and refrigerate overnight, or for at least 4 hours.", "Top with sliced mango, banana, and nuts before serving."], photo: FOOD_PHOTOS.oatmeal },
  { id: 23, name: "Quick Shakshuka", category: "Vegetarian", description: "Simmer eggs in a spiced tomato and pepper sauce and serve with bread.", ingredients: ["eggs", "canned tomatoes", "bell pepper", "onion", "bread"], directions: ["Dice the onion and bell pepper. Cook in a covered skillet until softened.", "Add the canned tomatoes and simmer until the sauce thickens.", "Make small wells in the sauce and crack an egg into each one. Cover and cook until the egg whites are set.", "Toast the bread and serve alongside the shakshuka."], photo: FOOD_PHOTOS.shakshuka },
  { id: 24, name: "Crispy Tofu Rice Bowl", category: "Plant-based", description: "Pair golden tofu and vegetables with rice and a quick soy dressing.", ingredients: ["tofu", "rice", "broccoli", "soy sauce", "carrots"], directions: ["Cook the rice according to its package directions.", "Pat the tofu dry and cut it into cubes. Cook in a hot nonstick pan, turning until golden on the sides.", "Add sliced carrots and broccoli with a splash of water. Cover and steam until tender-crisp.", "Stir in soy sauce and serve over rice."], photo: FOOD_PHOTOS.tofuBowl },
  { id: 25, name: "Easy Margherita Pizza", category: "Vegetarian", description: "A classic quick pizza with tomato, mozzarella, and fresh basil.", ingredients: ["pizza dough", "tomato sauce", "mozzarella", "basil", "olive oil"], directions: ["Heat the oven and prepare the pizza dough according to its package directions.", "Spread tomato sauce over the dough and add mozzarella.", "Bake according to the dough directions until the crust is golden and the cheese has melted.", "Finish with basil leaves and a drizzle of olive oil."], photo: FOOD_PHOTOS.brightPizza },
  { id: 26, name: "Turkey and Avocado Sandwich", category: "Lunch", description: "Stack turkey, avocado, and crunchy greens into a satisfying sandwich.", ingredients: ["bread", "turkey", "avocado", "lettuce", "tomato"], directions: ["Slice the tomato and avocado, and separate the lettuce leaves.", "Layer turkey, avocado, lettuce, and tomato between slices of bread.", "Cut in half and serve. Toast the bread first if you like."], photo: FOOD_PHOTOS.turkeyAvocadoSandwich },
  { id: 27, name: "Butternut Squash Soup", category: "Vegetarian", description: "A smooth, comforting soup made with squash, onion, broth, and a little cream.", ingredients: ["butternut squash", "onion", "vegetable broth", "cream", "garlic"], directions: ["Peel and cube the squash, then dice the onion.", "Cook the onion and garlic in a large pot until fragrant. Add the squash and vegetable broth.", "Simmer until the squash is very tender, then blend carefully until smooth.", "Stir in the cream and warm through before serving."], photo: FOOD_PHOTOS.butternutSoup },
  { id: 28, name: "Garlic Butter Shrimp Pasta", category: "High protein", description: "Quick-cooking shrimp and garlic butter turn pasta into a special-feeling meal.", ingredients: ["shrimp", "pasta", "butter", "garlic", "lemon"], directions: ["Boil the pasta until tender, then drain.", "Melt butter in a pan and cook the garlic briefly.", "Add the shrimp and cook, turning once, until pink and opaque throughout.", "Squeeze lemon over the shrimp, toss with the pasta, and serve."], photo: FOOD_PHOTOS.shrimpPasta },
  { id: 29, name: "Roasted Sweet Potato and Black Bean Tacos", category: "Plant-based", description: "Fill tortillas with roasted sweet potato, black beans, and avocado for a hearty taco.", ingredients: ["sweet potato", "black beans", "tortillas", "avocado", "lime"], directions: ["Heat the oven to 425°F (220°C). Peel and cube the sweet potato, then roast on a lined tray until tender, about 25–30 minutes.", "Warm the black beans in a small saucepan and heat the tortillas in a dry pan.", "Mash the avocado with lime juice. Fill the tortillas with sweet potato and beans, then top with avocado."], photo: FOOD_PHOTOS.sweetPotatoTacos },
  { id: 30, name: "Apple Cinnamon Pancakes", category: "Breakfast", description: "Fluffy pancakes with apple and cinnamon make a cozy weekend breakfast.", ingredients: ["apples", "flour", "eggs", "milk", "cinnamon"], directions: ["Grate or finely dice the apple.", "Whisk the flour and cinnamon together in a bowl. In another bowl, whisk the eggs and milk, then stir into the dry ingredients until just combined.", "Fold in the apple. Cook small scoops of batter in a warm nonstick pan, flipping when bubbles appear and the edges look set.", "Cook the other side until golden and the center is cooked through."], photo: FOOD_PHOTOS.applePancakes },
  { id: 31, name: "Chicken Fajita Tacos", category: "High protein", description: "Seasoned chicken, sweet peppers, and warm tortillas make an easy taco-night favorite.", ingredients: ["chicken", "bell pepper", "onion", "tortillas", "lime"], directions: ["Slice the chicken, bell pepper, and onion into thin strips.", "Cook the chicken in a hot pan until it reaches 165°F (74°C) at the thickest part. Transfer to a plate.", "Cook the peppers and onion in the same pan until tender. Return the chicken to the pan and squeeze lime over everything.", "Serve in warm tortillas."], photo: FOOD_PHOTOS.chickenTacos },
  { id: 32, name: "Creamy Spinach Gnocchi", category: "Vegetarian", description: "Pillowy gnocchi and spinach come together in a quick, creamy skillet sauce.", ingredients: ["gnocchi", "spinach", "cream", "parmesan", "garlic"], directions: ["Cook the gnocchi according to the package directions, then drain.", "Warm a little oil in a skillet and cook the garlic briefly. Add the cream and bring to a gentle simmer.", "Stir in the spinach until wilted, then add the gnocchi and parmesan.", "Toss until coated and serve warm."], photo: FOOD_PHOTOS.mushroomPasta },
  { id: 33, name: "Quick Veggie Ramen", category: "Quick and easy", description: "A comforting bowl of noodles with vegetables, egg, and a savory broth.", ingredients: ["ramen noodles", "vegetable broth", "eggs", "spinach", "green onion", "soy sauce"], directions: ["Bring the vegetable broth to a simmer and season with soy sauce.", "Cook the ramen noodles in the broth according to the package directions, adding spinach for the last minute.", "Soft-boil or fry the eggs until cooked to your liking.", "Divide noodles and broth between bowls. Top with eggs and sliced green onion."], photo: FOOD_PHOTOS.ramen },
  { id: 34, name: "Honey Mustard Salmon Tray Bake", category: "High protein", description: "Salmon and broccoli roast together with a simple sweet-tangy glaze.", ingredients: ["salmon", "broccoli", "honey", "mustard", "olive oil", "lemon"], directions: ["Heat the oven to 400°F (200°C) and line a baking tray. Cut the broccoli into florets.", "Mix honey, mustard, lemon juice, and a little olive oil. Brush over the salmon.", "Arrange salmon and broccoli on the tray and roast until the salmon reaches 145°F (63°C) and flakes easily, and the broccoli is tender.", "Serve with extra lemon if desired."], photo: FOOD_PHOTOS.salmon },
  { id: 35, name: "Greek Cucumber and Feta Salad", category: "Vegetarian", description: "A crisp, bright salad of cucumber, tomato, olives, and feta with lemon dressing.", ingredients: ["cucumber", "tomato", "feta", "olives", "lemon", "olive oil"], directions: ["Chop the cucumber and tomato into bite-sized pieces.", "Add the vegetables and olives to a serving bowl.", "Whisk lemon juice with olive oil, pour over the salad, and toss gently.", "Crumble feta over the top and serve."], photo: FOOD_PHOTOS.greekSalad },
  { id: 36, name: "Weeknight Turkey Chili", category: "High protein", description: "A hearty one-pot chili with turkey, beans, and tomatoes.", ingredients: ["ground turkey", "black beans", "canned tomatoes", "onion", "chili powder"], directions: ["Dice the onion. In a large pot, cook the ground turkey until browned and fully cooked.", "Add the onion and cook until softened. Stir in chili powder.", "Add drained black beans and canned tomatoes. Simmer for 20 minutes, stirring occasionally.", "Taste, adjust the seasoning, and serve warm."], photo: FOOD_PHOTOS.lentilSoup },
  { id: 37, name: "Crispy Zucchini Fritters", category: "Vegetarian", description: "Golden pan-fried zucchini fritters make a tasty snack or light meal.", ingredients: ["zucchini", "eggs", "flour", "parmesan", "yogurt"], directions: ["Grate the zucchini, toss with a pinch of salt, and let it sit for 10 minutes. Squeeze out as much liquid as possible.", "Mix the zucchini with egg, flour, and parmesan until combined.", "Heat a thin layer of oil in a skillet. Drop in small spoonfuls of mixture and flatten gently.", "Cook until golden on both sides and cooked through. Serve with yogurt for dipping."], photo: FOOD_PHOTOS.quesadilla },
  { id: 38, name: "Peanut Butter Banana Overnight Oats", category: "Breakfast", description: "Make-ahead oats with banana and peanut butter for an easy breakfast.", ingredients: ["oats", "milk", "banana", "peanut butter", "honey"], directions: ["Stir oats, milk, peanut butter, and honey together in a jar or bowl.", "Cover and refrigerate overnight, or for at least 4 hours.", "Slice the banana and add it on top just before serving."], photo: FOOD_PHOTOS.oatmeal },
  { id: 39, name: "Garlic Shrimp Tacos", category: "High protein", description: "Quick-seared shrimp, crunchy slaw, and lime make a fresh taco dinner.", ingredients: ["shrimp", "tortillas", "cabbage", "garlic", "lime", "yogurt"], directions: ["Thinly slice the cabbage and stir the yogurt with a squeeze of lime to make a quick sauce.", "Cook garlic in a lightly oiled pan for 30 seconds. Add shrimp and cook until pink and opaque throughout.", "Warm the tortillas in a dry pan.", "Fill tortillas with shrimp and cabbage, then drizzle with lime-yogurt sauce."], photo: FOOD_PHOTOS.chickenTacos },
  { id: 40, name: "Roasted Veggie Couscous", category: "Plant-based", description: "A colorful bowl of roasted vegetables and fluffy couscous with lemon.", ingredients: ["couscous", "chickpeas", "zucchini", "bell pepper", "lemon", "olive oil"], directions: ["Heat the oven to 425°F (220°C). Chop the zucchini and bell pepper, then toss with olive oil on a baking tray.", "Roast until tender and lightly browned, about 20 minutes. Add the drained chickpeas for the final 5 minutes to warm through.", "Prepare couscous according to the package directions.", "Serve the vegetables and chickpeas over couscous with lemon juice."], photo: FOOD_PHOTOS.brightChickpeaBowl }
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
