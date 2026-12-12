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
    cities: ["Jeddah", "Riyadh"],
    image: "images/restaurants/sign-burger.webp",
    tagline: "Smash-style burgers and the famous Gathering Box.",
    where: "Al-Mohammadiyyah and Al-Bawadi",
    source: "Prices from Arab News (Dec 2024) and a public Sign menu listing (Apr 2026). Prices at the window may differ.",
    menu: [
      { section: "Meals", name: "Sign Beef Meal", desc: "Burger, fries and a drink", price: 24 },
      { section: "Meals", name: "Sign Chicken Meal", desc: "Burger, fries and a drink", price: 24 },
      { section: "Meals", name: "Sign Spicy Chicken Meal", desc: "Burger, fries and a drink", price: 24 },
      { section: "Gathering boxes", name: "Gathering Box (4)", desc: "4 burgers with 4 fries", price: 88 },
      { section: "Gathering boxes", name: "Gathering Box (6)", desc: "6 burgers with 6 fries", price: 132 },
      { section: "Sides", name: "Sign Fries", price: 6 },
      { section: "Sides", name: "Sign Sauce", price: 3 },
      { section: "Sides", name: "Soft Drink", price: 6 }
    ]
  },
  {
    id: "tikka-way", name: "Tikka Way", category: "fast-food", rating: 3.8,
    cities: ["Jeddah"],
    image: "images/restaurants/tikka-way.webp",
    tagline: "Tikka sandwiches, loaded tikka fries and rice, boxed for the road.",
    source: "Prices from Tikka Way's HungerStation menu (Dec 2026). Prices at the window may differ.",
    menu: [
      { section: "Combos", name: "Taka Combo", desc: "2 tikka sandwiches, fries and a drink", price: 43.89 },
      { section: "Combos", name: "Taka Rice Combo", desc: "Tikka sandwich, tikka rice and a drink", price: 41 },
      { section: "Combos", name: "Crispy Combo", desc: "2 crispy tikka sandwiches, fries and a drink", price: 43 },
      { section: "Boxes", name: "Tco Box", desc: "10 tikka sandwich pieces, fries and dips", price: 40 },
      { section: "Boxes", name: "Tco Yjmel", desc: "18 pieces for two", price: 74 },
      { section: "Boxes", name: "Tco Jama'at", desc: "30 pieces for 3 to 4", price: 108 },
      { section: "Sides", name: "Butter Chicken Rice", price: 24, isNew: true },
      { section: "Sides", name: "Taka Fries", desc: "Fries with tikka chicken and sauce", price: 21 },
      { section: "Sides", name: "Loaded Taka Fries", price: 22 },
      { section: "Sides", name: "Crispy Taka Bites", desc: "5 pieces", price: 16.5 },
      { section: "Sides", name: "Taka Salad", price: 25 }
    ]
  },
  {
    id: "al-baik", name: "Al-Baik", category: "fast-food", rating: 5.0,
    cities: ["Jeddah", "Makkah", "Madinah", "Riyadh", "Dammam"],
    image: "images/restaurants/al-baik.webp",
    tagline: "Jeddah's favourite fried chicken, nuggets and shrimp.",
    source: "Prices from a public ALBAIK menu listing taken from the ALBAIK app (Oct 2026). Prices at the window may differ.",
    menu: [
      { section: "Chicken", name: "Broasted Chicken Meal (4 pcs)", price: 18 },
      { section: "Chicken", name: "Broasted Chicken Meal (8 pcs)", price: 35 },
      { section: "Chicken", name: "Chicken Nuggets Meal (7 pcs)", price: 15 },
      { section: "Chicken", name: "Musahab Meal (10 pcs)", desc: "Crispy chicken strips", price: 18 },
      { section: "Sandwiches", name: "Chicken Fillet Sandwich", price: 6.5 },
      { section: "Sandwiches", name: "Big Baik", price: 13.5 },
      { section: "Sandwiches", name: "Double Baik", price: 9 },
      { section: "Sandwiches", name: "Double Crispy Baik", price: 12, isNew: true },
      { section: "Sandwiches", name: "Fish Fillet Sandwich", price: 8.5 },
      { section: "Sandwiches", name: "Shrimp Sandwich", price: 11.5 },
      { section: "Seafood", name: "Super Baik Shrimp (8 pcs)", price: 20.5 },
      { section: "Seafood", name: "Jumbo Shrimp Meal (10 pcs)", price: 32 },
      { section: "Sides", name: "Garlic Potatoes", price: 5 },
      { section: "Sides", name: "Coleslaw", price: 5 },
      { section: "Sides", name: "Hummus", price: 5 },
      { section: "Sides", name: "Corn on the Cob", price: 6 }
    ]
  },
  {
    id: "tndr", name: "TNDR", category: "fast-food", rating: 4.5,
    cities: ["Jeddah"],
    image: "images/restaurants/tndr.webp",
    tagline: "Crispy tenders, wraps and the TNDR Bucket.",
    where: "Drive-thrus in Ar Rawdah and Al Hamdaniyah",
    source: "Prices from TNDR's HungerStation menu (Dec 2026). Prices at the window may differ.",
    menu: [
      { section: "Tenders", name: "Tender Kit", desc: "4 tenders, potatoes, bread and a sauce. Regular or hot", price: 29.74 },
      { section: "Tenders", name: "Bucket", desc: "15 tenders, fries, 2 coleslaw and TNDR sauce. Regular or hot", price: 115 },
      { section: "Sandwiches", name: "Tender Wrap", desc: "2 tenders with cheese, sauce and lettuce", price: 15.23 },
      { section: "Sandwiches", name: "Tender Sub", price: 25.38 },
      { section: "Sandwiches", name: "Club Sandwich", price: 32.48, isNew: true },
      { section: "Combos", name: "Wrap Combo", desc: "Wrap, 2 tenders and fries", price: 34.81 },
      { section: "Combos", name: "Sub Combo", desc: "Sub, 2 tenders and fries", price: 37.86 },
      { section: "Combos", name: "Arabic Tender", desc: "With potatoes, TNDR sauce and garlic sauce", price: 32.48 },
      { section: "Sides", name: "French Fries", price: 9 },
      { section: "Sides", name: "Coleslaw", price: 7 },
      { section: "Sides", name: "Cheese Sauce", price: 5 }
    ]
  },
  {
    id: "bunbastic-burger", name: "Bunbastic Burger", category: "fast-food", rating: 4.3,
    cities: ["Jeddah"],
    image: "images/restaurants/bunbastic-burger.webp",
    tagline: "Loaded fries and burgers piled high.",
    where: "Prince Sultan Road",
    source: "Items from Arab News (Oct 2024). We couldn't find published prices, so ask at the window.",
    menu: [
      { section: "Burgers", name: "Classic Burger" },
      { section: "Burgers", name: "Truffle Burger" },
      { section: "Burgers", name: "Bacon Burger" },
      { section: "Fries", name: "Regular Fries" },
      { section: "Fries", name: "Sweet Potato Fries" },
      { section: "Fries", name: "Cheese Fries" },
      { section: "Fries", name: "Bacon Fries" }
    ]
  },
  {
    id: "napoli-blu", name: "Napoli Blu", category: "fast-food", rating: 4.3,
    cities: ["Jeddah"],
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
    cities: ["Jeddah"],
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
    id: "funky-fries", name: "Funky Fries", category: "fast-food",
    cities: ["Jeddah"],
    image: "images/restaurants/funky-fries.webp",
    tagline: "A casual food truck in Al Mohammadiyyah, Jeddah (on Fatimah Az Zahra Street) serving London-inspired loaded fries.",
    where: "Fatimah Az Zahra Street, Al Mohammadiyyah",
    source: "Items from Funky Fries' own photos and public listings. We couldn't find published prices, so ask at the window.",
    menu: [
      { section: "Loaded fries", name: "Truffle Fries", desc: "Creamy truffle sauce and grated cheese" },
      { section: "Loaded fries", name: "Spicy Masala Fries" },
      { section: "Loaded fries", name: "Cheese Fries" }
    ]
  },
  {
    id: "row", name: "ROW", category: "drinks-desserts", rating: 5.0,
    cities: ["Jeddah"],
    image: "images/restaurants/row.webp",
    tagline: "French toast, puddings and coffee of the day.",
    where: "Prince Sultan Road, Ar Rawdah",
    source: "Prices from ROW's HungerStation menu (Dec 2026). Prices at the window may differ.",
    menu: [
      { section: "Coffee", name: "Coffee of the Day", desc: "Hot. Large 19 SAR", price: 14 },
      { section: "Coffee", name: "Iced Coffee of the Day", desc: "Large 19 SAR", price: 15 },
      { section: "Coffee", name: "Latte", price: 21 },
      { section: "Coffee", name: "Iced Latte", price: 25 },
      { section: "Coffee", name: "Cappuccino", price: 21 },
      { section: "Coffee", name: "V60", price: 30 },
      { section: "Cold drinks", name: "Iced Matcha Latte", price: 24 },
      { section: "Cold drinks", name: "Iced Hibiscus Tea", price: 28 },
      { section: "Desserts", name: "Caramel French Toast", desc: "With house caramel and vanilla ice cream", price: 33 },
      { section: "Desserts", name: "Belgian Chocolate French Toast", price: 33 },
      { section: "Desserts", name: "Milky Cake", price: 32 },
      { section: "Desserts", name: "Chocolate Pudding", price: 32 },
      { section: "Desserts", name: "Brownie Bites", desc: "Salted caramel and sea salt", price: 16 },
      { section: "Sandwiches", name: "Halloumi Sandwich", price: 33 }
    ]
  },
  {
    id: "barns", name: "Barn's", category: "drinks-desserts",
    cities: ["Jeddah", "Riyadh"],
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
    id: "caffeine-lab", name: "Caffeine Lab", category: "drinks-desserts", rating: 4.4,
    cities: ["Jeddah", "Makkah", "Abha"],
    image: "images/restaurants/caffeine-lab.webp",
    tagline: "Specialty coffee roaster with filter brews, matcha and fresh bakes.",
    where: "Drive-thru on Al Batarji Road, Al-Zahra",
    source: "Prices from Caffeine Lab's HungerStation menu (Dec 2026). Prices at the window may differ.",
    menu: [
      { section: "Espresso", name: "Cortado", price: 25 },
      { section: "Espresso", name: "Cappuccino", price: 28 },
      { section: "Espresso", name: "Iced Latte", price: 26 },
      { section: "Espresso", name: "Honey Comb Iced Latte", desc: "Espresso, cold milk and organic honey", price: 38 },
      { section: "Filter & cold brew", name: "Guji Sidamo", desc: "Ethiopian, lemon and berry notes", price: 30 },
      { section: "Filter & cold brew", name: "Cold Brew", price: 31 },
      { section: "Matcha & refreshers", name: "Iced Matcha Latte", price: 22 },
      { section: "Matcha & refreshers", name: "Pistachio Matcha", price: 37 },
      { section: "Matcha & refreshers", name: "Iced Hibiscus Tea", desc: "Organic hibiscus with peach", price: 23 },
      { section: "Bakes & desserts", name: "Chocolate Hazelnut Croissant", price: 22 },
      { section: "Bakes & desserts", name: "Salted Brownie", price: 18 },
      { section: "Bakes & desserts", name: "Salted Caramel French Toast", price: 28 }
    ]
  },
  {
    id: "half-million", name: "Half Million", category: "drinks-desserts", rating: 4.6,
    cities: ["Jeddah", "Riyadh"],
    image: "images/restaurants/half-million.webp",
    tagline: "The Riyadh-born coffee chain known for its signature drink, matcha and iced hibiscus.",
    where: "Drive-thru on Al Hasan Road, Al-Rehab",
    source: "Prices from Half Million's HungerStation menu (Dec 2026), 12 oz unless noted. Prices at the window may differ.",
    menu: [
      { section: "Coffee", name: "Signature", desc: "9 oz 15 SAR", price: 18 },
      { section: "Coffee", name: "Iced Signature", price: 17 },
      { section: "Coffee", name: "Latte", price: 16 },
      { section: "Coffee", name: "Iced Latte", price: 15 },
      { section: "Coffee", name: "Cappuccino", price: 15 },
      { section: "Coffee", name: "Cereal Latte", price: 19 },
      { section: "Matcha & more", name: "Matcha Iced Latte", price: 19 },
      { section: "Matcha & more", name: "Iced Hibiscus", price: 21 },
      { section: "Matcha & more", name: "Dark Hot Chocolate", price: 22 },
      { section: "Bites", name: "Zaatar Croissant", price: 13 },
      { section: "Bites", name: "Halloumi Panini", price: 19 },
      { section: "Bites", name: "Date Pudding", desc: "Pecans, salted caramel and vanilla ice cream", price: 19 }
    ]
  },
  {
    id: "esso", name: "Esso Coffee", category: "drinks-desserts", rating: 4.1,
    cities: ["Jeddah"],
    image: "images/restaurants/esso.webp",
    tagline: "Spanish lattes, pour-overs and rich puddings and brownies.",
    where: "Drive-thru on Al Madinah Al Munawwarah Road, As Salamah",
    source: "Prices from Esso Coffee's HungerStation menu (Dec 2026). Prices at the window may differ.",
    menu: [
      { section: "Coffee", name: "Coffee of the Day", price: 18 },
      { section: "Coffee", name: "Hot Spanish Latte", price: 29 },
      { section: "Coffee", name: "Iced Spanish Latte", price: 32 },
      { section: "Coffee", name: "Iced Latte", price: 26 },
      { section: "Coffee", name: "Flat White", price: 22 },
      { section: "Coffee", name: "Ethiopian Pour-over", desc: "Hot or iced", price: 28 },
      { section: "Coffee", name: "Turkish Coffee", price: 18 },
      { section: "Desserts", name: "Mini Brownies", desc: "Belgian chocolate", price: 23 },
      { section: "Desserts", name: "Chocolate Pudding", price: 35 },
      { section: "Desserts", name: "Pecan Cheesecake", price: 22 },
      { section: "Sandwiches", name: "Pesto Halloumi", desc: "On ciabatta", price: 26 },
      { section: "Sandwiches", name: "Cheddar Croissant", price: 15 }
    ]
  },
  {
    id: "zed", name: "ZED", category: "drinks-desserts",
    cities: ["Jeddah"],
    image: "images/restaurants/zed.webp",
    tagline: "Coffee, fresh juices and lighter food like salads, wraps and sandwiches.",
    where: "Drive-thru on Helmi Koutbi Street, Al-Zahra",
    source: "Prices from ZED's Prince Sultan branch on Ninja (Dec 2026). Prices at the window may differ.",
    menu: [
      { section: "Coffee & tea", name: "Americano", price: 12 },
      { section: "Coffee & tea", name: "Cappuccino", price: 13 },
      { section: "Coffee & tea", name: "Iced Americano", price: 15 },
      { section: "Coffee & tea", name: "Cold Brew", desc: "Colombian", price: 22 },
      { section: "Coffee & tea", name: "Karak Tea", desc: "Served with a biscuit", price: 13 },
      { section: "Food", name: "Club Sandwich", price: 26 },
      { section: "Food", name: "Chicken Tikka Wrap", price: 23 },
      { section: "Food", name: "Falafel Wrap", price: 16 },
      { section: "Food", name: "Caesar Salad", price: 32 },
      { section: "Juices & sweets", name: "Carrot & Orange Juice", desc: "No added sugar", price: 18 },
      { section: "Juices & sweets", name: "Pistachio Croffle", price: 21 },
      { section: "Juices & sweets", name: "Tiramisu", price: 25 }
    ]
  },
  {
    id: "brew92", name: "Brew92", category: "drinks-desserts", rating: 4.7,
    cities: ["Jeddah"],
    image: "images/restaurants/brew92.webp",
    tagline: "Specialty coffee and creative iced drinks, with a 24-hour drive-thru.",
    where: "Drive-thru on Prince Sultan Road, Al-Zahra · open 24 hours",
    source: "Prices from Brew92 Al-Zahra's HungerStation menu (Dec 2026). Prices at the window may differ.",
    menu: [
      { section: "Espresso", name: "Latte", price: 15 },
      { section: "Espresso", name: "Flat White", price: 14 },
      { section: "Espresso", name: "Iced Spanish Latte", price: 19 },
      { section: "Espresso", name: "White Mocha 92", desc: "Hot or iced", price: 22 },
      { section: "Filter", name: "Coffee of the Day", price: 10 },
      { section: "Filter", name: "Wave Drip", desc: "Hot or iced", price: 18 },
      { section: "Filter", name: "Cold Brew", price: 23 },
      { section: "Signature & tea", name: "Date Brew", price: 20 },
      { section: "Signature & tea", name: "Ice Karkade Punch", desc: "Hibiscus, pineapple, ginger and mint", price: 20 },
      { section: "Signature & tea", name: "Iced Matcha Latte", price: 24 },
      { section: "Signature & tea", name: "Watermelon Iced Tea", price: 22 }
    ]
  },
  {
    id: "cok", name: "COK", category: "drinks-desserts", rating: 4.8,
    cities: ["Jeddah"],
    image: "images/restaurants/cok.webp",
    tagline: "Luxury cookies, soft on the inside and crunchy on the outside, with a blend of rich chocolate that gives you an irresistible, unique experience.",
    source: "Prices from COK's HungerStation menu (Dec 2026). Prices at the window may differ.",
    menu: [
      { section: "Cookies", name: "The Cok", desc: "The signature luxury chocolate cookie", price: 33 },
      { section: "Cookies", name: "Pistachio Cookie", desc: "Homemade pistachio filling", price: 18 },
      { section: "Cookies", name: "Double Chocolate Cookie", price: 18 },
      { section: "Cookies", name: "Ice Cream", price: 6 },
      { section: "Coffee", name: "Coffee of the Day", desc: "Hot or iced. Large 15 SAR", price: 14 },
      { section: "Coffee", name: "Saudi Coffee", price: 10 },
      { section: "Coffee", name: "Flat White", price: 16 },
      { section: "Coffee", name: "Latte", desc: "Hot or iced", price: 18 },
      { section: "Coffee", name: "Spanish Latte", desc: "Hot or iced", price: 26 },
      { section: "Coffee", name: "Matcha", desc: "Hot or iced", price: 27 },
      { section: "Coffee", name: "Turkish Coffee", price: 13 }
    ]
  },
  {
    id: "sculpture", name: "Sculpture", category: "drinks-desserts", rating: 4.0,
    cities: ["Jeddah"],
    image: "images/restaurants/sculpture.webp",
    tagline: "Signature lavender, pistachio and salted caramel iced lattes.",
    where: "Prince Sultan Road, Al-Mohammadiyyah",
    source: "Prices from Sculpture's HungerStation menu (Dec 2026). Prices at the window may differ.",
    menu: [
      { section: "Signature", name: "Lavender Sculpture", desc: "Iced espresso, milk and lavender", price: 27 },
      { section: "Signature", name: "Pistachio Sculpture", price: 28 },
      { section: "Signature", name: "Salted Caramel Sculpture", price: 28 },
      { section: "Coffee", name: "Cortado", price: 18 },
      { section: "Coffee", name: "Flat White", price: 20 },
      { section: "Coffee", name: "Latte", price: 22 },
      { section: "Coffee", name: "Iced Latte", price: 22 },
      { section: "Coffee", name: "Cloud Matcha", price: 28 },
      { section: "Food", name: "Halloumi Sandwich", price: 31 },
      { section: "Food", name: "Spicy Tuna Sandwich", price: 34 },
      { section: "Food", name: "Cheese Croissant", price: 18 },
      { section: "Desserts", name: "Tiramisu", price: 40 },
      { section: "Desserts", name: "Brownies", price: 15 }
    ]
  },
  {
    id: "8oz", name: "8Oz", category: "drinks-desserts", rating: 3.9,
    cities: ["Jeddah"],
    image: "images/restaurants/8oz.webp",
    tagline: "Specialty coffee, breakfast toasts and baked treats.",
    source: "Prices from 8Oz's HungerStation menu (Dec 2026). Prices at the window may differ.",
    menu: [
      { section: "Hot coffee", name: "Flat White", price: 22 },
      { section: "Hot coffee", name: "Cappuccino", price: 24 },
      { section: "Hot coffee", name: "V60", price: 27 },
      { section: "Hot coffee", name: "Hot White Mocha", price: 30 },
      { section: "Cold drinks", name: "Iced Latte", price: 24 },
      { section: "Cold drinks", name: "Iced Pistachio Latte", price: 33 },
      { section: "Cold drinks", name: "Cold Brew", price: 31 },
      { section: "Cold drinks", name: "Iced Hibiscus Tea", desc: "Large", price: 22 },
      { section: "Breakfast", name: "Halloumi & Pesto Toast", price: 28 },
      { section: "Breakfast", name: "Turkish Cheese Toast", price: 28 },
      { section: "Baked & desserts", name: "Butter Croissant", price: 11 },
      { section: "Baked & desserts", name: "Nutella Doughnut", price: 18 },
      { section: "Baked & desserts", name: "Chocolate Cake", price: 16 },
      { section: "Baked & desserts", name: "Nutella French Toast", price: 36 }
    ]
  },
  {
    id: "joe-and-the-juice", name: "Joe & The Juice", category: "drinks-desserts",
    cities: ["Riyadh"],
    image: "images/restaurants/joe-and-the-juice.webp",
    tagline: "The Copenhagen juice bar: fresh juices, shakes, coffee and its famous pressed sandwiches.",
    where: "King Abdul Aziz Branch Road, Al Yasmin",
    source: "Drive-thru listed in Destination KSA's Riyadh drive-thru guide. Prices from Joe & The Juice's HungerStation menu (Dec 2026). Prices at the window may differ.",
    menu: [
      { section: "Juices", name: "Go Away Doc", price: 30 },
      { section: "Juices", name: "Green Tonic", price: 30 },
      { section: "Juices", name: "Iron Man", price: 30 },
      { section: "Juices", name: "Sports Juice", price: 30 },
      { section: "Juices", name: "Pick Me Up", price: 30 },
      { section: "Shakes", name: "Power Shake", price: 30 },
      { section: "Shakes", name: "Avo Shake", price: 30 },
      { section: "Shakes", name: "Acai Shake", price: 30 },
      { section: "Shakes", name: "Muscle Up", price: 38, isNew: true },
      { section: "Coffee", name: "Latte", desc: "12 oz · 16 oz 22 SAR", price: 20 },
      { section: "Coffee", name: "Iced Americano", price: 18 },
      { section: "Sandwiches", name: "Spicy Club", price: 31 },
      { section: "Sandwiches", name: "Joe's Club", price: 31 },
      { section: "Sandwiches", name: "The Steak", price: 38 }
    ]
  },
  {
    id: "address-cafe", name: "Address Cafe", category: "drinks-desserts",
    cities: ["Riyadh"],
    image: "images/restaurants/address-cafe.webp",
    tagline: "A Riyadh favourite for rich hot chocolate, brownies and cheesecake jars.",
    where: "Branches across Riyadh, including a drive-thru in Al Manar",
    source: "Items from ListMag's Riyadh drive-thru guide (May 2026). We couldn't find published prices, so ask at the window.",
    menu: [
      { section: "Drinks", name: "Hot Chocolate" },
      { section: "Desserts", name: "Brownies" },
      { section: "Desserts", name: "Cheesecake Jar" }
    ]
  },
  {
    id: "key-cafe", name: "Key Cafe", category: "drinks-desserts",
    cities: ["Riyadh"],
    image: "images/restaurants/key-cafe.webp",
    tagline: "Signature French Vanilla coffee with hot dogs, potato sticks and acai bowls on the side.",
    where: "Prince Abdulaziz Ibn Thunayyan Street, An Nakheel",
    source: "Items from ListMag's Riyadh drive-thru guide (May 2026). We couldn't find published prices, so ask at the window.",
    menu: [
      { section: "Coffee", name: "French Vanilla Coffee", desc: "Their signature" },
      { section: "Cold drinks", name: "Mojito" },
      { section: "Bites", name: "Hot Dog" },
      { section: "Bites", name: "Potato Sticks" },
      { section: "Bites", name: "Acai Bowl" }
    ]
  },
  {
    id: "infuse", name: "Infuse", category: "drinks-desserts",
    cities: ["Riyadh"],
    image: "images/restaurants/infuse.webp",
    tagline: "A Spanish-inspired coffee window known for its Spanish latte and coconut latte.",
    where: "Salim Ibn Moqil Street, An Nakheel",
    source: "Items from ListMag's Riyadh drive-thru guide (May 2026). We couldn't find published prices, so ask at the window.",
    menu: [
      { section: "Coffee", name: "Spanish Latte" },
      { section: "Coffee", name: "Coconut Latte" }
    ]
  },
  {
    id: "self-made", name: "Self Made", category: "drinks-desserts",
    cities: ["Riyadh"],
    image: "images/restaurants/self-made.webp",
    tagline: "Open 24 hours, with honey cake, sandwiches and desserts to go with your coffee.",
    where: "King Abdul Aziz Road, Ar Rabi · open 24 hours",
    source: "Items from ListMag's Riyadh drive-thru guide (May 2026). We couldn't find published prices, so ask at the window.",
    menu: [
      { section: "Desserts", name: "Honey Cake" },
      { section: "Bites", name: "Sandwiches", desc: "Ask for today's choices" }
    ]
  },
  {
    id: "jolt", name: "Jolt", category: "drinks-desserts",
    cities: ["Riyadh"],
    image: "images/restaurants/jolt.webp",
    tagline: "A Kuwaiti coffee brand serving coffee and dessert boxes around the clock.",
    where: "Anas Ibn Malik Road, Al Malqa · open 24 hours",
    source: "Items from ListMag's Riyadh drive-thru guide (May 2026). We couldn't find published prices, so ask at the window.",
    menu: [
      { section: "Coffee", name: "Coffee of the day" },
      { section: "Desserts", name: "Dessert Box" }
    ]
  }
];

/* "Renowned specialties" from the home page. */
window.SPECIALTIES = [
  { name: "Chocolate pudding", place: "8Oz Coffee", image: "images/specialties/chocolate-pudding.webp" },
  { name: "Ice shakerato", place: "Caffeine Lab", image: "images/specialties/ice-shakerato.webp" },
  { name: "Tuna spicy sandwich", place: "Joe & The Juice", image: "images/specialties/tuna-spicy-sandwich.webp" },
  { name: "TNDR Bucket", place: "TNDR", image: "images/specialties/tndr-bucket.webp" },
  { name: "Iced hibiscus", place: "Half Million", image: "images/specialties/iced-hibiscus.webp" },
  { name: "Sign Gathering Box", place: "Sign Burger", image: "images/specialties/sign-gathering-box.webp" }
];

/* Reviews. Visitors' own reviews are saved in their browser. */
window.REVIEWS = [
  { name: "Dana Mounayer", restaurant: "sign-burger", stars: 5, text: "The burgers at Sign Burger are simply amazing! I keep coming back for more!" },
  { name: "Tala Zoabi", restaurant: "al-baik", stars: 5, text: "Albaik's chicken meal is the best I've ever had! Worth every SAR!" },
  { name: "Judy Imam", restaurant: "tndr", stars: 5, text: "TNDR is delicious and loaded with toppings! Highly recommended!" }
];
