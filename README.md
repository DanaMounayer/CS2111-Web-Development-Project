# On The Go · Saudi drive-thru guide

**CS2111 Web Development project · Effat University · Oct–Dec 2024**
Built by **Dana Al Mounayer** and **Judy Al-Imam**

**Live site:** https://danamounayer.github.io/CS2111-Web-Development-Project/

![On The Go home page](docs/home.webp)

On The Go helps people across Saudi Arabia (Jeddah, Riyadh and more) find drive-thru spots, compare ratings, see full menus with prices in SAR, and read reviews before they head out.

## Features

| Page | What you can do |
|---|---|
| **Home** | Animated hero with a rotating card stage and headline, a scrolling strip of every drive-thru, search, specialties, categories and the top-rated drive-thrus |
| **Drive-thrus** | Pick a city (Jeddah, Riyadh, Makkah and more), filter by category, search, sort by rating or name, save favourites, open any menu in a popup |
| **Reviews** | Read reviews with star ratings, see the average, post your own (saved in your browser) |
| **About** | What the guide offers, why drive-thrus, and the team |
| **Contact** | Validated contact form that opens your email app with the message ready |

<p>
  <img src="docs/drive-thrus.webp" alt="Drive-thrus page with filters and cards" width="62%" />
  <img src="docs/mobile.webp" alt="Home page on a phone" width="30%" />
</p>

![Al-Baik menu popup with prices](docs/menu.webp)

## Drive-thrus in the guide

**Fast food:** Al-Baik (5.0), Sign Burger (4.7), TNDR (4.5), Get Wings (4.5), Bunbastic Burger (4.3), Napoli Blu (4.3), Tikka Way (3.8), Funky Fries (new)
**Drinks & desserts:** ROW (5.0), COK (4.8), Brew92 (4.7), Half Million (4.6), Caffeine Lab (4.4), Esso Coffee (4.1), Sculpture (4.0), 8Oz (3.9), Barn's (new), ZED (new)
**New in Riyadh:** Joe & The Juice, Address Cafe, Key Cafe, Infuse, Self Made, Jolt

Al-Baik, Sign Burger, Half Million, Barn's and Caffeine Lab also have branches outside Jeddah. Each card shows its cities.

Menu prices come from public sources, mostly each place's HungerStation menu. Every menu popup names its source and date. Where no prices were published, the menu says to ask at the window.

## How it's built

- **HTML, CSS, JavaScript and PHP**
- Bricolage Grotesque (headings) and DM Sans (body) from Google Fonts
- All content (restaurants, menus, specialties, reviews) lives in [`js/data.js`](js/data.js), so updating the guide means editing one file
- Favourites and new reviews are stored with `localStorage`
- Colour themes (Sunset, Lagoon, Berry, Lime) picked from the floating palette and remembered per browser
- Responsive down to small phones, keyboard accessible, and respects reduced-motion settings

```
├── index.html          Home
├── drive-thrus.html    All drive-thrus, filters and menus
├── reviews.html        Reviews and review form
├── about.html          About and team
├── contact.html        Contact form
├── css/style.css
├── js/data.js          Site content
├── js/app.js           Interactions
└── images/
```

## Run it locally

Download the repo and open `index.html` in any browser.

## Team

- **Dana Al Mounayer**: [GitHub](https://github.com/DanaMounayer)
- **Judy Al-Imam**
