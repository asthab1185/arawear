# ARAWEAR — Premium Kurti Brand Website

A complete React + Tailwind CSS + React Router eCommerce website for ARAWEAR, a modern Indian women's kurti brand.

---

## Folder Structure

```
arawear/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── README.md
└── src/
    ├── main.jsx              ← Entry point
    ├── App.jsx               ← Routes
    ├── index.css             ← Tailwind + global styles
    ├── context/
    │   └── CartContext.jsx   ← Cart state (Context API + useReducer)
    ├── data/
    │   └── products.js       ← Product catalogue (8 sample kurtis)
    ├── components/
    │   ├── Navbar.jsx        ← Sticky navbar, transparent on home hero
    │   ├── Footer.jsx        ← Links, socials, legal
    │   ├── ProductCard.jsx   ← Card with hover image swap + quick add
    │   └── Button.jsx        ← Reusable button (primary / outline / ghost)
    └── pages/
        ├── Home.jsx          ← Hero, featured, categories, testimonials, newsletter
        ├── Shop.jsx          ← Product grid with filters + sort
        ├── ProductDetail.jsx ← Image gallery, size picker, add to cart
        ├── Cart.jsx          ← Cart items, qty control, order summary
        ├── About.jsx         ← Brand story, timeline, values
        └── Contact.jsx       ← Contact form, FAQ accordion
```

---

## How to Run Locally

### Step 1 — Install Node.js
Download from https://nodejs.org and install the **LTS** version.

### Step 2 — Open in VS Code
1. Open VS Code
2. File → Open Folder → select the `arawear` folder
3. Open Terminal: `` Ctrl + ` ``

### Step 3 — Install dependencies
```bash
npm install
```

### Step 4 — Start the dev server
```bash
npm run dev
```

Open your browser at **http://localhost:5173** 🎉

---

## Features

| Feature | Details |
|---|---|
| 🛒 Cart | Context API + useReducer, persisted in localStorage |
| 🗺 Routing | React Router v6, scroll-to-top on navigation |
| 🎨 Design | Tailwind CSS with custom ARAWEAR token system |
| 📱 Responsive | Mobile-first, tested down to 375px |
| 🔍 Filter | Category + price range filter, sort dropdown |
| 🖼 Images | Unsplash placeholder images (real URLs, no API key needed) |
| ✨ Interactions | Hover image swap, quick add button, accordion FAQ |
| 💾 Persistence | Cart survives page refresh via localStorage |

---

## Tech Stack

- **React 18** with Vite
- **Tailwind CSS 3** with custom theme
- **React Router 6**
- **Context API** + `useReducer` for cart state

