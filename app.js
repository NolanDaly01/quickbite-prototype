// ============================================================
// app.js — what your site DOES.
// Plain JavaScript, no libraries, no installs.
// It uses STARTUP and LISTINGS from data.js (loaded first).
// ============================================================

(function () {
  "use strict";

  // ----------------------------------------------------------
  // 1. Saving things in the browser (localStorage).
  //    This only remembers things on THIS browser on THIS device.
  //    Your teammates and your customers will NOT see it.
  //    A real product would need a server and a database for that.
  // ----------------------------------------------------------
  const storage = {
    get: function (key, fallback) {
      try {
        const saved = localStorage.getItem(key);
        return saved === null ? fallback : JSON.parse(saved);
      } catch (error) {
        return fallback; // storage blocked or broken: just carry on
      }
    },
    set: function (key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        // storage blocked (e.g. private window): ignore
      }
    }
  };

  const savedRecipesStorageKey = "quickbite.savedRecipeIds.v2";
  let savedIds = storage.get(savedRecipesStorageKey, []);
  if (!Array.isArray(savedIds)) {
    savedIds = [];
  }
  savedIds = savedIds.filter(function (id) {
    return LISTINGS.some(function (item) { return item.id === id; });
  });
  let groceryItems = storage.get("groceryItems", []);
  if (!Array.isArray(groceryItems)) {
    groceryItems = [];
  }
  groceryItems = groceryItems.filter(function (item) {
    return typeof item === "string" && item.trim().length > 0;
  });

  // ----------------------------------------------------------
  // 2. Put the startup's name and pitch on the page.
  // ----------------------------------------------------------
  document.title = STARTUP.name;
  document.getElementById("brand-name").textContent = STARTUP.name;
  document.getElementById("tagline").textContent = STARTUP.tagline;
  document.getElementById("pitch").textContent = STARTUP.pitch;

  // ----------------------------------------------------------
  // 3. Views: show one section at a time, based on the #link in the address bar.
  // ----------------------------------------------------------
  function showView() {
    const requested = (window.location.hash || "#home").slice(1);
    const views = document.querySelectorAll("[data-view]");
    const exists = Array.prototype.some.call(views, function (view) {
      return view.id === requested;
    });
    const current = exists ? requested : "home";

    views.forEach(function (view) {
      view.hidden = view.id !== current;
    });

    document.querySelectorAll("nav a").forEach(function (link) {
      if (link.getAttribute("href") === "#" + current) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", showView);

  // ----------------------------------------------------------
  // 4. Explore page: build one card per listing.
  //    We use textContent (not innerHTML) so text is always shown
  //    as text — a basic security habit.
  // ----------------------------------------------------------
  const grid = document.getElementById("listing-grid");
  const homeFeaturedGrid = document.getElementById("home-featured");
  const savedGrid = document.getElementById("saved-grid");
  const savedEmpty = document.getElementById("saved-empty");
  const searchBox = document.getElementById("search-box");
  const applianceFilters = Array.prototype.slice.call(document.querySelectorAll("[name='appliance-filter']"));
  const allAppliancesButton = document.getElementById("all-appliances-button");
  const mealTypeFilters = Array.prototype.slice.call(document.querySelectorAll("[name='meal-type-filter']"));
  const clearMealTypeFiltersButton = document.getElementById("clear-meal-type-filters");
  const emptyMessage = document.getElementById("empty-message");
  const savedCount = document.getElementById("saved-count");
  const savedViewLink = document.getElementById("saved-view-link");
  const ingredientsForm = document.getElementById("ingredients-form");
  const ingredientsInput = document.getElementById("ingredients-input");
  const recipeResults = document.getElementById("recipe-results");
  const groceryForm = document.getElementById("grocery-form");
  const groceryInput = document.getElementById("grocery-input");
  const groceryList = document.getElementById("grocery-list");
  const groceryEmpty = document.getElementById("grocery-empty");
  const groceryMessage = document.getElementById("grocery-message");
  const orderDeliveryButton = document.getElementById("order-delivery-button");
  const deliveryDialog = document.getElementById("delivery-dialog");
  const deliveryItems = document.getElementById("delivery-items");
  const deliveryItemCount = document.getElementById("delivery-item-count");
  const deliveryForm = document.getElementById("delivery-form");
  const deliveryName = document.getElementById("delivery-name");
  const deliveryAddress = document.getElementById("delivery-address");
  const deliveryCity = document.getElementById("delivery-city");
  const deliveryPostal = document.getElementById("delivery-postal");
  const deliveryConfirmation = document.getElementById("delivery-confirmation");
  const deliveryConfirmationMessage = document.getElementById("delivery-confirmation-message");
  const deliveryDoneButton = document.getElementById("delivery-done-button");
  const recipeDialog = document.getElementById("recipe-dialog");
  const recipeDialogTitle = document.getElementById("recipe-dialog-title");
  const recipeDialogImage = document.getElementById("recipe-dialog-image");
  const recipeDialogCredit = document.getElementById("recipe-dialog-credit");
  const recipeDialogDescription = document.getElementById("recipe-dialog-description");
  const recipeDialogTime = document.getElementById("recipe-dialog-time");
  const recipeDialogAppliances = document.getElementById("recipe-dialog-appliances");
  const recipeDialogMealTypes = document.getElementById("recipe-dialog-meal-types");
  const recipeDialogNutrition = document.getElementById("recipe-dialog-nutrition");
  const recipeDialogServings = document.getElementById("recipe-dialog-servings");
  const recipeDialogIngredients = document.getElementById("recipe-dialog-ingredients");
  const recipeDialogDirections = document.getElementById("recipe-dialog-directions");

  function addRecipePhoto(card, item) {
    const image = document.createElement("img");
    image.className = "recipe-photo";
    image.src = item.photo.url;
    image.alt = item.photo.alt;
    image.loading = "lazy";
    image.decoding = "async";
    card.appendChild(image);

    const credit = document.createElement("a");
    credit.className = "photo-credit";
    credit.href = item.photo.source;
    credit.target = "_blank";
    credit.rel = "noopener noreferrer";
    credit.textContent = "Photo: " + item.photo.credit + " (" + item.photo.license + ")";
    card.appendChild(credit);
  }

  function openRecipeDetails(item) {
    recipeDialogTitle.textContent = item.name;
    recipeDialogImage.src = item.photo.url;
    recipeDialogImage.alt = item.photo.alt;
    recipeDialogCredit.href = item.photo.source;
    recipeDialogCredit.textContent = "Photo: " + item.photo.credit + " (" + item.photo.license + ")";
    recipeDialogDescription.textContent = item.description;
    recipeDialogTime.textContent = formatRecipeTime(item);
    renderApplianceTags(recipeDialogAppliances, item);
    renderMealTypeTags(recipeDialogMealTypes, item);
    renderRecipeNutrition(recipeDialogNutrition, item);
    const portions = RECIPE_PORTIONS[item.id];
    recipeDialogServings.textContent = "Amounts for " + portions.servings + " servings";
    recipeDialogIngredients.replaceChildren.apply(recipeDialogIngredients, item.ingredients.map(function (ingredient, index) {
      const listItem = document.createElement("li");
      listItem.textContent = portions.amounts[index] + " " + ingredient;
      return listItem;
    }));
    recipeDialogDirections.replaceChildren.apply(recipeDialogDirections, item.directions.map(function (direction) {
      const listItem = document.createElement("li");
      listItem.textContent = direction;
      return listItem;
    }));
    recipeDialog.showModal();
  }

  function renderApplianceTags(container, item) {
    const appliances = RECIPE_APPLIANCES[item.id] || [];
    container.replaceChildren.apply(container, appliances.map(function (appliance) {
      const badge = document.createElement("span");
      badge.className = "appliance-tag";
      badge.textContent = appliance;
      return badge;
    }));
  }

  function getRecipeMealTypes(item) {
    return Object.keys(RECIPE_MEAL_TYPES).filter(function (mealType) {
      return RECIPE_MEAL_TYPES[mealType].indexOf(item.id) !== -1;
    });
  }

  function renderMealTypeTags(container, item) {
    container.replaceChildren.apply(container, getRecipeMealTypes(item).map(function (mealType) {
      const badge = document.createElement("span");
      badge.className = "appliance-tag";
      badge.textContent = mealType;
      return badge;
    }));
  }

  function renderRecipeNutrition(container, item) {
    const nutrition = RECIPE_NUTRITION[item.id];
    container.replaceChildren.apply(container, [
      { label: "Calories", value: nutrition.calories + " kcal" },
      { label: "Protein", value: nutrition.protein + " g" },
      { label: "Carbs", value: nutrition.carbs + " g" },
      { label: "Fat", value: nutrition.fat + " g" },
      { label: "Fiber", value: nutrition.fiber + " g" }
    ].map(function (metric) {
      const itemElement = document.createElement("li");
      const label = document.createElement("span");
      label.textContent = metric.label;
      const value = document.createElement("strong");
      value.textContent = metric.value;
      itemElement.append(label, value);
      return itemElement;
    }));
  }

  function formatRecipeTime(item) {
    const timing = RECIPE_TIMES[item.id];
    const parts = ["Prep about " + timing.prep + " min"];
    if (timing.cook > 0) {
      parts.push("cook about " + timing.cook + " min");
    } else if (timing.chill) {
      parts.push("chill at least " + timing.chill / 60 + " hr");
    } else {
      parts.push("no cooking");
    }
    return parts.join(" · ");
  }

  function makeRecipeDetailButton(item) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button secondary";
    button.textContent = "View recipe";
    button.setAttribute("aria-label", "View ingredients and directions for " + item.name);
    button.addEventListener("click", function () {
      openRecipeDetails(item);
    });
    return button;
  }

  function makeCard(item, savedView) {
    const card = document.createElement("article");
    card.className = "card";

    addRecipePhoto(card, item);

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = item.category;

    const title = document.createElement("h2");
    title.textContent = item.name;

    const text = document.createElement("p");
    text.textContent = item.description;
    const applianceTags = document.createElement("div");
    applianceTags.className = "recipe-appliance-tags";
    renderApplianceTags(applianceTags, item);
    const mealTypeTags = document.createElement("div");
    mealTypeTags.className = "recipe-appliance-tags";
    renderMealTypeTags(mealTypeTags, item);
    const nutrition = RECIPE_NUTRITION[item.id];
    const nutritionSummary = document.createElement("p");
    nutritionSummary.className = "recipe-nutrition-summary";
    nutritionSummary.textContent = "About " + nutrition.calories + " kcal · " + nutrition.protein + " g protein per serving";
    const timeSummary = document.createElement("p");
    timeSummary.className = "recipe-time-summary";
    timeSummary.textContent = formatRecipeTime(item);

    const isSaved = savedIds.indexOf(item.id) !== -1;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button secondary";
    button.textContent = savedView ? "Remove from saved" : (isSaved ? "Saved ✓" : "Save");
    button.setAttribute("aria-pressed", isSaved ? "true" : "false");
    button.addEventListener("click", function () {
      toggleSaved(item.id);
    });

    const actions = document.createElement("div");
    actions.className = "recipe-card-actions";
    actions.append(makeRecipeDetailButton(item), button);

    card.append(tag, title, text, timeSummary, nutritionSummary, applianceTags, mealTypeTags, actions);
    return card;
  }

  function toggleSaved(id) {
    if (savedIds.indexOf(id) === -1) {
      savedIds.push(id);
    } else {
      savedIds = savedIds.filter(function (savedId) { return savedId !== id; });
    }
    storage.set(savedRecipesStorageKey, savedIds);
    renderListings();
  }

  function getSelectedAppliances() {
    return applianceFilters.filter(function (filter) {
      return filter.checked;
    }).map(function (filter) {
      return filter.value;
    });
  }

  function getSelectedMealTypes() {
    return mealTypeFilters.filter(function (filter) {
      return filter.checked;
    }).map(function (filter) {
      return filter.value;
    });
  }

  function recipeMatchesMealTypes(item, selectedMealTypes) {
    if (selectedMealTypes.length === 0) {
      return true;
    }
    return getRecipeMealTypes(item).some(function (mealType) {
      return selectedMealTypes.indexOf(mealType) !== -1;
    });
  }

  function recipeMatchesAppliances(item, selectedAppliances) {
    const recipeAppliances = RECIPE_APPLIANCES[item.id] || [];
    return recipeAppliances.indexOf("No-cook") !== -1 ||
      recipeAppliances.some(function (appliance) {
        return selectedAppliances.indexOf(appliance) !== -1;
      });
  }

  function renderListings() {
    const query = searchBox.value.trim().toLowerCase();
    const selectedAppliances = getSelectedAppliances();
    const selectedMealTypes = getSelectedMealTypes();
    const matches = LISTINGS.filter(function (item) {
      const text = (item.name + " " + item.category + " " + item.description + " " + getRecipeMealTypes(item).join(" ")).toLowerCase();
      return text.indexOf(query) !== -1 &&
        recipeMatchesAppliances(item, selectedAppliances) &&
        recipeMatchesMealTypes(item, selectedMealTypes);
    });

    grid.replaceChildren.apply(grid, matches.map(function (item) {
      return makeCard(item, false);
    }));
    emptyMessage.hidden = matches.length > 0;
    emptyMessage.textContent = "Nothing matches your search and selected filters.";
    savedCount.textContent = savedIds.length === 0
      ? "Tap Save on anything you like."
      : "You've saved " + savedIds.length + " item(s) on this device.";
    savedViewLink.hidden = savedIds.length === 0;
    renderHomeFeatured();
    renderSavedRecipes();
  }

  applianceFilters.forEach(function (filter) {
    filter.addEventListener("change", renderListings);
  });
  mealTypeFilters.forEach(function (filter) {
    filter.addEventListener("change", renderListings);
  });
  clearMealTypeFiltersButton.addEventListener("click", function () {
    mealTypeFilters.forEach(function (filter) {
      filter.checked = false;
    });
    renderListings();
  });
  allAppliancesButton.addEventListener("click", function () {
    applianceFilters.forEach(function (filter) {
      filter.checked = true;
    });
    renderListings();
  });

  function renderHomeFeatured() {
    const featuredIds = [1, 5, 10];
    const featuredRecipes = LISTINGS.filter(function (item) {
      return featuredIds.indexOf(item.id) !== -1;
    });
    homeFeaturedGrid.replaceChildren.apply(homeFeaturedGrid, featuredRecipes.map(function (item) {
      return makeCard(item, false);
    }));
  }

  function renderSavedRecipes() {
    const savedRecipes = LISTINGS.filter(function (item) {
      return savedIds.indexOf(item.id) !== -1;
    });
    savedGrid.replaceChildren.apply(savedGrid, savedRecipes.map(function (item) {
      return makeCard(item, true);
    }));
    savedEmpty.hidden = savedRecipes.length > 0;
  }

  const groceryCategoryOrder = ["Produce", "Meat & seafood", "Dairy & eggs", "Bakery & grains", "Frozen", "Pantry & canned", "Other"];
  const groceryCategoryKeywords = {
    "Produce": ["apple", "apricot", "artichoke", "asparagus", "avocado", "banana", "basil", "beet", "bell pepper", "blackberry", "blueberry", "broccoli", "brussels sprout", "butternut squash", "cabbage", "carrot", "cauliflower", "celery", "cherry", "cilantro", "clementine", "coconut", "corn", "cucumber", "eggplant", "garlic", "grape", "green bean", "jalapeno", "kale", "leek", "lettuce", "lemon", "lime", "mango", "mushroom", "nectarine", "onion", "orange", "parsley", "peach", "pear", "peas", "pineapple", "plum", "potato", "radish", "raspberry", "spinach", "squash", "strawberry", "sweet potato", "tomato", "zucchini", "mixed vegetables"],
    "Meat & seafood": ["bacon", "beef", "chicken", "cod", "ham", "lamb", "pork", "salmon", "sausage", "shrimp", "steak", "tilapia", "tuna", "turkey"],
    "Dairy & eggs": ["butter", "cheddar", "cheese", "cottage cheese", "cream", "egg", "feta", "goat cheese", "milk", "mozzarella", "parmesan", "sour cream", "yogurt"],
    "Bakery & grains": ["bagel", "baguette", "bread", "bun", "cereal", "couscous", "cracker", "flour", "gnocchi", "muffin", "noodle", "oat", "pasta", "pita", "pizza dough", "quinoa", "rice", "roll", "tortilla", "wrap"],
    "Frozen": ["frozen", "ice cream"],
    "Pantry & canned": ["baking powder", "baking soda", "black beans", "beans", "broth", "canned", "chickpeas", "chili powder", "coffee", "coconut milk", "curry powder", "dried herbs", "honey", "jam", "jelly", "lentils", "maple syrup", "mayonnaise", "mustard", "nuts", "oil", "olive", "peanut butter", "pickles", "pepper", "salt", "salsa", "soup", "sugar", "tea", "tomato sauce", "vinegar", "water", "caesar dressing", "soy sauce"]
  };

  function getGroceryCategory(item) {
    const normalized = item.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
    if (["canned", "tomato sauce", "coconut milk", "peanut butter", "almond butter", "broth", "stock", "potato chips"].some(function (keyword) {
      return normalized.indexOf(keyword) !== -1;
    })) {
      return "Pantry & canned";
    }
    if (normalized.indexOf("frozen") !== -1 || normalized.indexOf("ice cream") !== -1) {
      return "Frozen";
    }
    return groceryCategoryOrder.find(function (category) {
      return (groceryCategoryKeywords[category] || []).some(function (keyword) {
        const variants = [keyword, keyword + "s", keyword + "es"];
        if (keyword.endsWith("y")) {
          variants.push(keyword.slice(0, -1) + "ies");
        }
        const paddedItem = " " + normalized + " ";
        return variants.some(function (variant) {
          return paddedItem.indexOf(" " + variant + " ") !== -1;
        });
      });
    }) || "Other";
  }

  function renderGroceryList() {
    groceryList.replaceChildren();
    const groupedItems = {};
    groceryCategoryOrder.forEach(function (category) {
      groupedItems[category] = [];
    });
    groceryItems.forEach(function (item, index) {
      groupedItems[getGroceryCategory(item)].push({ item: item, index: index });
    });

    groceryCategoryOrder.forEach(function (category) {
      if (groupedItems[category].length === 0) {
        return;
      }

      const headingItem = document.createElement("li");
      headingItem.className = "grocery-category";
      const heading = document.createElement("h3");
      heading.textContent = category;
      headingItem.appendChild(heading);
      groceryList.appendChild(headingItem);

      groupedItems[category].forEach(function (entry) {
        const listItem = document.createElement("li");
        listItem.className = "grocery-item";
        const name = document.createElement("span");
        name.textContent = entry.item;

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "button secondary";
        removeButton.textContent = "Remove";
        removeButton.setAttribute("aria-label", "Remove " + entry.item + " from grocery list");
        removeButton.addEventListener("click", function () {
          groceryItems.splice(entry.index, 1);
          storage.set("groceryItems", groceryItems);
          renderGroceryList();
        });

        listItem.append(name, removeButton);
        groceryList.appendChild(listItem);
      });
    });
    groceryEmpty.hidden = groceryItems.length > 0;
    orderDeliveryButton.hidden = groceryItems.length === 0;
  }

  function openDeliveryCheckout() {
    deliveryItems.replaceChildren.apply(deliveryItems, groceryItems.map(function (item) {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      return listItem;
    }));
    deliveryItemCount.textContent = "(" + groceryItems.length + ")";
    deliveryForm.hidden = false;
    deliveryConfirmation.hidden = true;
    deliveryDialog.showModal();
  }

  orderDeliveryButton.addEventListener("click", openDeliveryCheckout);

  function validateDeliveryAddress() {
    const addressIsFormatted = /^\d+[A-Za-z]?(?:[-/]\d+[A-Za-z]?)?\s+[A-Za-z][A-Za-z0-9\s.'#/-]*$/.test(deliveryAddress.value.trim());
    const postalCodeIsFormatted = /^(?:[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d|\d{5}(?:-\d{4})?)$/.test(deliveryPostal.value.trim());

    deliveryAddress.setCustomValidity(deliveryAddress.value.trim() && !addressIsFormatted
      ? "Enter a street number and street name, such as 123 Main Street."
      : "");
    deliveryPostal.setCustomValidity(deliveryPostal.value.trim() && !postalCodeIsFormatted
      ? "Enter a Canadian postal code (A1A 1A1) or U.S. ZIP code (12345 or 12345-6789)."
      : "");
  }

  deliveryAddress.addEventListener("input", validateDeliveryAddress);
  deliveryPostal.addEventListener("input", validateDeliveryAddress);

  deliveryForm.addEventListener("submit", function (event) {
    event.preventDefault();
    validateDeliveryAddress();
    if (!deliveryAddress.checkValidity()) {
      deliveryAddress.reportValidity();
      return;
    }
    if (!deliveryPostal.checkValidity()) {
      deliveryPostal.reportValidity();
      return;
    }
    deliveryConfirmationMessage.textContent = "Thanks, " + deliveryName.value.trim() + "! Your demo delivery is set for " +
      deliveryCity.value.trim() + ". No real groceries were ordered or delivered.";
    deliveryForm.hidden = true;
    deliveryConfirmation.hidden = false;
    deliveryDoneButton.focus();
  });

  deliveryDoneButton.addEventListener("click", function () {
    deliveryDialog.close();
  });

  function addGroceryItems(items) {
    let addedCount = 0;
    items.forEach(function (item) {
      const grocery = item.trim();
      const alreadyAdded = groceryItems.some(function (existingItem) {
        return existingItem.toLowerCase() === grocery.toLowerCase();
      });
      if (grocery && !alreadyAdded) {
        groceryItems.push(grocery);
        addedCount += 1;
      }
    });
    storage.set("groceryItems", groceryItems);
    renderGroceryList();
    groceryMessage.textContent = addedCount === 0
      ? "No new groceries were added."
      : "Added " + addedCount + (addedCount === 1 ? " item" : " items") + " to your grocery list.";
  }

  groceryForm.addEventListener("submit", function (event) {
    event.preventDefault();
    addGroceryItems(groceryInput.value.split(","));
    groceryInput.value = "";
    groceryInput.focus();
  });

  function makeRecipeSuggestion(item, availableIngredients) {
    const card = document.createElement("article");
    card.className = "card";

    addRecipePhoto(card, item);

    const title = document.createElement("h2");
    title.textContent = item.name;

    const matched = item.ingredients.filter(function (ingredient) {
      return availableIngredients.has(ingredient);
    });
    const missing = item.ingredients.filter(function (ingredient) {
      return !availableIngredients.has(ingredient);
    });
    const haveText = document.createElement("p");
    haveText.textContent = "You have: " + matched.join(", ");
    const applianceTags = document.createElement("div");
    applianceTags.className = "recipe-appliance-tags";
    renderApplianceTags(applianceTags, item);

    const shoppingTitle = document.createElement("h3");
    shoppingTitle.textContent = "Shopping list";

    const shoppingList = document.createElement("ul");
    if (missing.length === 0) {
      const itemElement = document.createElement("li");
      itemElement.textContent = "You have everything for this recipe.";
      shoppingList.appendChild(itemElement);
    } else {
      missing.forEach(function (ingredient) {
        const itemElement = document.createElement("li");
        itemElement.textContent = ingredient;
        shoppingList.appendChild(itemElement);
      });
    }

    const actions = document.createElement("div");
    actions.className = "recipe-card-actions";
    actions.appendChild(makeRecipeDetailButton(item));
    if (missing.length > 0) {
      const addButton = document.createElement("button");
      addButton.type = "button";
      addButton.className = "button secondary";
      addButton.textContent = "Add missing to grocery list";
      addButton.addEventListener("click", function () {
        addGroceryItems(missing);
      });
      actions.appendChild(addButton);
    }
    const mealTypeTags = document.createElement("div");
    mealTypeTags.className = "recipe-appliance-tags";
    renderMealTypeTags(mealTypeTags, item);
    const nutrition = RECIPE_NUTRITION[item.id];
    const nutritionSummary = document.createElement("p");
    nutritionSummary.className = "recipe-nutrition-summary";
    nutritionSummary.textContent = "About " + nutrition.calories + " kcal · " + nutrition.protein + " g protein per serving";
    const timeSummary = document.createElement("p");
    timeSummary.className = "recipe-time-summary";
    timeSummary.textContent = formatRecipeTime(item);
    card.append(title, haveText, timeSummary, nutritionSummary, applianceTags, mealTypeTags, shoppingTitle, shoppingList, actions);
    return card;
  }

  ingredientsForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const selectedAppliances = getSelectedAppliances();
    const selectedMealTypes = getSelectedMealTypes();
    const availableIngredients = new Set(
      ingredientsInput.value
        .split(",")
        .map(function (ingredient) { return ingredient.trim().toLowerCase(); })
        .filter(Boolean)
    );
    const matches = LISTINGS
      .map(function (item) {
        const matchCount = item.ingredients.filter(function (ingredient) {
          return availableIngredients.has(ingredient);
        }).length;
        return { item: item, matchCount: matchCount };
      })
      .filter(function (result) {
        return result.matchCount > 0 &&
          recipeMatchesAppliances(result.item, selectedAppliances) &&
          recipeMatchesMealTypes(result.item, selectedMealTypes);
      })
      .sort(function (a, b) { return b.matchCount - a.matchCount; });

    recipeResults.replaceChildren();
    if (matches.length === 0) {
      const message = document.createElement("p");
      message.className = "empty";
      message.textContent = "No recipe matches those ingredients yet. Try common items like pasta, rice, beans, or vegetables.";
      recipeResults.appendChild(message);
      return;
    }

    const heading = document.createElement("h2");
    heading.textContent = "Recipes you can make";
    const resultsGrid = document.createElement("div");
    resultsGrid.className = "grid";
    resultsGrid.append.apply(resultsGrid, matches.map(function (result) {
      return makeRecipeSuggestion(result.item, availableIngredients);
    }));
    recipeResults.append(heading, resultsGrid);
  });

  searchBox.addEventListener("input", renderListings);

  // ----------------------------------------------------------
  // 5. Start up.
  // ----------------------------------------------------------
  renderListings();
  renderGroceryList();
  showView();
})();
