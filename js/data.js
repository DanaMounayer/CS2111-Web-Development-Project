/*
  On The Go · all site content.
  A menu item can have: name, desc, price (SAR), isNew, section.
  A restaurant can also have: where (location line) and source
  (where the menu prices come from). Leave rating out to show "New".
*/

window.CATEGORIES = {
  "fast-food": { name: "Fast food", blurb: "Quick bites that satisfy your cravings without slowing you down." },
  "drinks-desserts": { name: "Drinks & desserts", blurb: "Refreshing drinks and sweet treats, ready at the window." }
};

window.RESTAURANTS = [
  {
    id: "sign-burger", name: "Sign Burger", category: "fast-food", rating: 4.7,
    image: "images/restaurants/sign-burger.webp",
    tagline: "Smash-style burgers and the famous Gathering Box.",
    menu: [
      { name: "Sign Beef Meal", desc: "Juicy beef patty, lettuce, tomato, onion", price: 24 },
      { name: "Sign Chicken Meal", desc: "Classic burger with melted cheddar cheese", price: 24 },
      { name: "Gathering Box", desc: "4 burgers with fries", price: 88 },
      { name: "Gathering Box", desc: "6 burgers with fries", price: 132 },
      { name: "Sign Fries", price: 6 }
    ]
  },
  {
    id: "tikka-way", name: "Tikka Way", category: "fast-food", rating: 3.8,
    image: "images/restaurants/tikka-way.webp",
    tagline: "Tikka bowls made for eating on the move.",
    menu: []
  },
  {
    id: "al-baik", name: "Al-Baik", category: "fast-food", rating: 5.0,
    image: "images/restaurants/al-baik.webp",
    tagline: "Jeddah's favourite fried chicken, nuggets and shrimp.",
    menu: [
      { name: "7 pcs Nuggets", price: 13.5 },
      { name: "10 pcs Nuggets", price: 17 },
      { name: "Fish Fillet Sandwich", price: 7.5 },
      { name: "Chicken Fillet Sandwich", price: 6.5 },
      { name: "Double BAIK", price: 7.5 },
      { name: "Super Baik Shrimp", price: 19 },
      { name: "Super Baik Grilled Chicken", price: 13.5, isNew: true },
      { name: "Shawerma Sandwich", price: 5 },
      { name: "BBQ Baik", desc: "Chicken with BBQ sauce and double cheese", price: 8.5 },
      { name: "ALBAIK chips", desc: "Crunchy potato chips", price: 4 },
      { name: "Coleslaw Salad", price: 4 }
    ]
  },
  {
    id: "tndr", name: "TNDR", category: "fast-food", rating: 4.5,
    image: "images/restaurants/tndr.webp",
    tagline: "Crispy tenders, wraps and the TNDR Bucket.",
    menu: []
  },
  {
    id: "bunbastic-burger", name: "Bunbastic Burger", category: "fast-food", rating: 4.3,
    image: "images/restaurants/bunbastic-burger.webp",
    tagline: "Loaded fries and burgers piled high.",
    menu: []
  },
  {
    id: "napoli-blu", name: "Napoli Blu", category: "fast-food", rating: 4.3,
    image: "images/restaurants/napoli-blu.webp",
    tagline: "A Neapolitan-style pizza and Italian spot on Hamad Al Jaser Street in Ar Rawdah, Jeddah.",
    where: "Hamad Al Jaser Street, Ar Rawdah",
    source: "Prices from Napoli Blu's HungerStation menu (Dec 2026). Prices at the restaurant may differ.",
    menu: [
      { section: "Pizza", name: "Margherita", desc: "Fresh mozzarella, tomato sauce and basil", price: 30 },
      { section: "Pizza", name: "Marinara", desc: "Tomato sauce, garlic and oregano", price: 23 },
      { section: "Pizza", name: "Pepperoni", desc: "Beef pepperoni with mozzarella", price: 38 },
      { section: "Pizza", name: "Four Cheese", price: 42 },
      { section: "Pizza", name: "Truffle", desc: "Creamy truffle sauce with mushrooms", price: 49 },
      { section: "Panini", name: "Siciliano", desc: "Italian-style chicken with herbs and cheese", price: 33 },
      { section: "Panini", name: "Steak Meat", desc: "Grilled beef steak", price: 42 },
      { section: "Pasta", name: "Truffle Pasta", desc: "Truffle cream, mushrooms and parmesan", price: 47 },
      { section: "Pasta", name: "Fettuccine Alfredo", price: 38 },
      { section: "Pasta", name: "Penne Arrabbiata", desc: "Spicy tomato, garlic and chili", price: 34 },
      { section: "Sides & drinks", name: "Garlic Bread", price: 22 },
      { section: "Sides & drinks", name: "Cheese Sticks", price: 21 },
      { section: "Sides & drinks", name: "Lemon Mint Slush", price: 21 }
    ]
  },
  {
    id: "get-wings", name: "Get Wings", category: "fast-food", rating: 4.5,
    image: "images/restaurants/get-wings.webp",
    tagline: "Wings and boneless bites in eight sauces, boxed with spiced fries.",
    source: "Prices from Get Wings' HungerStation menu (Dec 2026). Prices at the window may differ.",
    menu: [
      { section: "Wings boxes", name: "4 pcs Wings Box", desc: "BBQ, buffalo, garlic parmesan, honey mustard, mango habanero or lemon pepper", price: 29 },
      { section: "Wings boxes", name: "8 pcs Wings Box", desc: "Choose one sauce or mix them", price: 39 },
      { section: "Boneless boxes", name: "5 pcs Boneless Box", price: 31 },
      { section: "Boneless boxes", name: "10 pcs Boneless Box", desc: "One sauce or mixed", price: 43 },
      { section: "Nashville", name: "4 pcs Nashville Wings Box", desc: "With fries and ranch", price: 31 },
      { section: "Nashville", name: "8 pcs Nashville Wings Box", desc: "With fries and ranch", price: 43 },
      { section: "Nashville", name: "10 pcs Nashville Boneless Box", desc: "With fries and ranch", price: 47 },
      { section: "Sides & drinks", name: "Mac & Cheese Bites", desc: "With marinara", price: 24 },
      { section: "Sides & drinks", name: "Spiced Fries", price: 8 },
      { section: "Sides & drinks", name: "Peach Iced Tea", price: 15 }
    ]
  },
  {
    id: "row", name: "ROW", category: "drinks-desserts", rating: 5.0,
    image: "images/restaurants/row.webp",
    tagline: "French toast, bites and Spanish latte.",
    menu: [
      { name: "Brownies Bites", price: 10 },
      { name: "Crunchy Bites", price: 5 },
      { name: "Spanish Latte", price: 18 },
      { name: "Caramel French Toast", price: 24 }
    ]
  },
  {
    id: "barns", name: "Barn's", category: "drinks-desserts",
    image: "images/restaurants/barns.webp",
    tagline: "Classic Saudi coffee, karak, everyday espresso drinks and baked goods.",
    source: "Prices from a public Barn's menu listing (Apr 2026), medium size unless noted. Prices at the window may differ.",
    menu: [
      { section: "Saudi coffee & karak", name: "Saudi Coffee", desc: "Classic qahwa" },
      { section: "Saudi coffee & karak", name: "Iced Karak", price: 15, isNew: true },
      { section: "Saudi coffee & karak", name: "Coffee of the Day", price: 8 },
      { section: "Espresso", name: "Spanish Latte", desc: "Large 18 SAR", price: 14 },
      { section: "Espresso", name: "Iced Spanish Latte", desc: "Large 18 SAR", price: 15 },
      { section: "Espresso", name: "Latte", desc: "Large 14 SAR", price: 12 },
      { section: "Espresso", name: "Iced Latte", desc: "Large 16 SAR", price: 13 },
      { section: "Espresso", name: "Cappuccino", desc: "Large 14 SAR", price: 12 },
      { section: "Espresso", name: "Americano", desc: "Large 13 SAR", price: 10 },
      { section: "Baked goods", name: "Croissant", price: 12 },
      { section: "Baked goods", name: "Classic Cookie", price: 8 },
      { section: "Baked goods", name: "Muffin", price: 8 },
      { section: "Baked goods", name: "Honey Cake", price: 29 }
    ]
  },
  {
    id: "sculpture", name: "Sculpture", category: "drinks-desserts", rating: 4.0,
    image: "images/restaurants/sculpture.webp",
    tagline: "Signature lattes and French toast.",
    menu: [
      { name: "Sculpture 1", desc: "Lavender", price: 27 },
      { name: "Sculpture 2", desc: "Pistachio", price: 28 },
      { name: "Sculpture 3", desc: "Salted caramel", price: 28 },
      { name: "Sculpture 4", desc: "Spanish latte", price: 27 },
      { name: "Iced Latte", price: 20 },
      { name: "Kunafa French Toast", price: 35 },
      { name: "Nutella French Toast", price: 30 },
      { name: "Caramel French Toast", price: 30 },
      { name: "Lotus French Toast", price: 30 }
    ]
  },
  {
    id: "8oz", name: "8Oz", category: "drinks-desserts", rating: 3.9,
    image: "images/restaurants/8oz.webp",
    tagline: "Coffee, churros and baked treats.",
    menu: [
      { name: "Chocolate Babka", price: 19, isNew: true },
      { name: "Crunchy Chocolate Cookies", price: 17, isNew: true }
    ]
  }
];

/* "Renowned specialties" from the home page. */
window.SPECIALTIES = [
  { name: "Chocolate pudding", place: "8Oz Coffee", image: "images/specialties/chocolate-pudding.webp" },
  { name: "Ice shakerato", place: "Caffeine Lab", image: "images/specialties/ice-shakerato.webp" },
  { name: "Tuna spicy sandwich", place: "Joe & The Juice", image: "images/specialties/tuna-spicy-sandwich.webp" },
  { name: "TNDR Bucket", place: "TNDR", image: "images/specialties/tndr-bucket.webp" },
  { name: "Iced hibiscus", place: "", image: "images/specialties/iced-hibiscus.webp" },
  { name: "Sign Gathering Box", place: "Sign Burger", image: "images/specialties/sign-gathering-box.webp" }
];

/* Reviews. Visitors' own reviews are saved in their browser. */
window.REVIEWS = [
  { name: "Dana Mounayer", restaurant: "sign-burger", stars: 5, text: "The burgers at Sign Burger are simply amazing! I keep coming back for more!" },
  { name: "Tala Zoabi", restaurant: "al-baik", stars: 5, text: "Albaik's chicken meal is the best I've ever had! Worth every SAR!" },
  { name: "Judy Imam", restaurant: "tndr", stars: 5, text: "TNDR is delicious and loaded with toppings! Highly recommended!" }
];
