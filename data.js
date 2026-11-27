// ============================================================
// data.js — ALL the fake data for your prototype lives here.
//
// There is no database. Everything below is made up, and that is
// on purpose: never put real people's names, emails, phone numbers
// or addresses in this file.
//
// To change what appears on the Explore page, edit LISTINGS.
// Each item is one card. Keep the same fields (id, name, category,
// description) or ask Copilot to add new ones everywhere they're needed.
// ============================================================

const STARTUP = {
  name: "QuickBite",
  tagline: "Turn the ingredients you already have into meals.",
  pitch: "QuickBite helps adults decide what to cook by turning ingredients from their fridge and pantry into recipe suggestions and a shopping list for anything missing."
};

const LISTINGS = [
  { id: 1, name: "Pantry Tomato Pasta", category: "Vegetarian", description: "A quick pasta made with pantry tomatoes, herbs, and whatever pasta you have on hand." },
  { id: 2, name: "Chicken Veggie Stir-Fry", category: "High protein", description: "Turns leftover chicken and mixed vegetables into a fast, satisfying stir-fry." },
  { id: 3, name: "Veggie Fried Rice", category: "Vegetarian", description: "Uses cooked rice and fridge vegetables for an easy meal with optional eggs." },
  { id: 4, name: "Black Bean Tacos", category: "Budget friendly", description: "Combines beans, salsa, and tortillas with any extra toppings you have available." },
  { id: 5, name: "Mediterranean Chickpea Bowl", category: "Plant-based", description: "Builds a fresh bowl from chickpeas, grains, vegetables, and a simple dressing." },
  { id: 6, name: "One-Pan Sausage and Vegetables", category: "Weeknight", description: "Roasts sausage and available vegetables together for a low-effort dinner." }
];
