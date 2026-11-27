# Project log

Keep this up to date as you go — a few lines per work session is enough. It's much harder to reconstruct at the end.

**Team name:** Nolan Daly
**Startup name:** QuickBite
**Live site link:** TBD

---

## Work sessions

Copy this block for each session.

001 Session — [November 27] — driver: [Nolan]

- **Goal for this session:** finish my website!
- **Key prompts we gave Copilot** (paste the important ones):
  1.my startup idea is: A recipe generator twhere you upload the ingredients currently in your fridge and pantry to suggest meals and generate a shopping list for missing items. Our customers are anyone who cooks but specifically ages 18+, and the problem we solve is not knowing what meal to make. Update `data.js` and the text in `index.html` so the site describes our startup. Don't change the layout yet.
  2. I don't have anywhere to actually put my groceries
  3. can you make it look pretty too? i want the colour scheme to be orange and i want it to be an easy intuitive experience
  4. can you add a ton more recipe options and photos
  5. I want to be able to see the recipe ingredients and directions on how to cook when I click on a recipe
  6. This website can be for everyone, not just people 18 and older.
  7. I don't know how much of each ingredient I need when cooking.
  8. I want it to seem like I have the option to order groceries for delivery to my house from my grocery list.
- **What worked:**
making at aestheitc worked
making it possible to click on the recipe and see the ingredients and directions to cook
making the home and about page more intuitive
updated the audience to include cooks of every age
added approximate ingredient quantities and serving sizes to recipe details
added a simulated grocery delivery checkout and order confirmation
- **What broke, and how we fixed it:**
the photos it added were ugly and unappetizing so I told copilot just that
there were no amounts for the ingredients
- **Committed?** yes — commit message: done??

---

## Things that broke (running list)

| November 27 | it added a bunch of unappetizing photos of food that half the time wasnt even the food associated with the title| asking copilot to change it | copilot |
|---|---|---|---|
| | | | |

## What a real version would need

Everything we wanted but faked or left out — real logins, a real database, payments, security, moderation, an app, staff, etc. For each one, say **why** it's needed and roughly **how hard or expensive** you think it would be.

| Feature we faked or skipped | Why a real company would need it | How hard / expensive? |
|---|---|---|
| being able to take a photo of your fridge and have ingredient recognition | It would make adding ingredients easier for customers. | it would be hard unless we partnered with a large ai firm in which case it would be expensive |
| grocery delivery from the website | A real company would need a delivery partner like doordash or instacart and serious integration with them | High: requires partner APIs, secure payment handling, and fulfillment operations. |

## Reflection (fill in at the end)

1. What surprised you most about building software with AI?
how seamless it is and how they know exactly what to do. also how much stuff it looks like its doing in the background to change something reletivley simple 
2. Which parts were easy, and which were hard? Why do you think that is?
making the intial website was so easy but then changing all of the little things gets hard because you realize how much there is to change 
3. If a competitor had the same AI tool, how long would it take them to copy your site?
not long because there is nothing there unique to my specific website. This could be completeley different if I had time and a better understanding of how to work with copilot instead of getting it to work for me. For exampke I could upload all of my own recipes that I have tried and use the photos that I take to make the website feel less mass produced. Also I could use more time to understand how I could build in doordash or instacart better to the grocery ordering process