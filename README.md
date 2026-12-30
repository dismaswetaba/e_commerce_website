# 🛍️ General Store

### Discover. Explore. Connect.

**General Store** is a multi-page e-commerce website designed to make product discovery simple and convenient. It brings different product categories together in one place, allowing customers to explore products and contact the business directly for enquiries.

The project focuses on a clean browsing experience, organised product presentation and easy customer communication.

---

## 🌐 Project Overview

Finding different products online should be simple.

General Store provides a central platform where visitors can explore a variety of products, navigate through different categories and make enquiries without complicated processes.

Whether someone is looking for a laptop, smartphone, bicycle, vehicle or fashion accessory, the website provides an organised way to discover available products.

## ✨ Key Features

| Feature | Description |
|---|---|
| 🛒 Product Catalogue | 43 listed products organised into 8 clear categories. |
| 🔍 Instant Search | Filter the catalogue live by product name, brand or keyword. |
| 🏷️ Category Filter Pills | Filter products by category or jump straight to a section. |
| 🖼️ Image Preview Lightbox | Click any product photo to preview a larger version and enquire directly. |
| 📱 WhatsApp Integration | Enquire about any product directly on WhatsApp, including pre-filled messages. |
| 📝 Quick Enquiry Form | Compose a WhatsApp message with name, category and question from the Contact page. |
| ⚡ Optimized Images | Responsive WebP images with JPEG fallbacks, lazy loading and hero preloading. |
| 📱 Responsive Layout | Fully responsive from small phones to large desktops, and works without JavaScript. |
| ℹ️ Business Information | Learn more about General Store and its offerings. |

## 🛍️ Explore Product Categories

The website brings together eight product categories:

- 💻 **Laptops & Electronics:** Laptops and computers (`#electronics`).
- 📱 **Smartphones:** Mobile phones from different brands (`#phones`).
- 🚗 **Cars:** Available vehicles (`#cars`).
- 🚲 **Bicycles:** Mountain, road and electric bicycles (`#bicycles`).
- 🏍️ **Motorcycles:** Motorbike listings (`#motorcycles`).
- 👕 **Clothes:** Clothing options (`#clothes`).
- ⌚ **Watches:** Wristwatches and smartwatches (`#watches`).
- 🎧 **Headphones:** Headphones and audio accessories (`#headphones`).

## 📄 Website Pages

The website consists of four main pages, each serving a specific purpose.

| Page | Purpose |
|---|---|
| 🏠 Home | Introduces the business and highlights products. |
| 🛍️ Products | Displays the searchable, filterable product catalogue and image previews. |
| 👤 About Us | Explains the business and what it offers. |
| 📞 Contact | Provides direct communication channels. |

## 🛠️ Technologies

The project uses fundamental front-end web technologies:

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

- **HTML5** – Semantic page structure, accessible navigation and `<picture>` responsive images.
- **CSS3** – Modern responsive layout (CSS Grid and Flexbox), sticky header and catalogue toolbar, custom properties and reduced-motion support.
- **JavaScript (vanilla, `script.js`)** – Progressive enhancements: mobile navigation, live search and category filtering, product image lightbox, back-to-top button and WhatsApp enquiry form. Every page remains browsable and linked without JavaScript.
- **WebP & JPEG optimization** – Product photos are served from `images/optimized/` using responsive WebP `srcset`s (480px, 800px and 1200px widths) with compressed 800px progressive JPEG fallbacks, explicit `width`/`height` dimensions and `loading="lazy"` / `decoding="async"`. Original images in `images/` are kept untouched.

## 📁 Project Structure

```text
e_comerce_website/
│
├── index.html          # Home page (hero, category grid, featured products, benefits)
├── products.html       # Full catalogue (search, category filter pills, lightbox)
├── about.html          # About Us page
├── contact.html        # Contact channels + WhatsApp enquiry form
│
├── styles.css          # Complete stylesheet (layout, theme, responsive & print-friendly states)
├── script.js           # Progressive JS enhancements (menu, search/filter, lightbox, form)
│
├── images/
│   ├── lenovo.jpg      # Original photos (preserved)
│   ├── ...
│   └── optimized/      # Generated web-ready images (per photo):
│                       #   {name}-480.webp, {name}-800.webp, {name}-1200.webp
│                       #   {name}.jpg (800px progressive JPEG fallback)
│
└── README.md
```

## 🚀 Run the Project Locally

Want to explore the project or run it on your computer?

Follow these steps:

**1. Clone the repository**

```bash
git clone https://github.com/dismaswetaba/e_comerce_website.git
```

**2. Enter the project directory**

```bash
cd e_comerce_website
```

**3. Open the website**

Open `index.html` in your browser, or serve the folder locally:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`. You can also open the project in Visual Studio Code and use the Live Server extension. No build step or dependencies are required to run the site.

## 💬 Get in Touch

Have a question about a product?

General Store provides direct communication channels for product enquiries.

| Contact Method | Details |
|---|---|
| WhatsApp | [+254 704 993 601](https://wa.me/254704993601) |
| Phone | +254 704 993 601 |
| Email | [dismaswetaba76@gmail.com](mailto:dismaswetaba76@gmail.com) |

## 🔮 Future Development

General Store is a project that can grow beyond its current functionality.

Planned opportunities for improvement include:

- Individual product detail pages.
- Shopping cart functionality.
- Backend development and database integration.
- Product and inventory management.
- Online payment integration.

*These are potential future improvements, not features currently implemented.*

## 👨‍💻 About the Developer

**Dismas Wetaba**

Computer Science Student | Aspiring Software Engineer

I am interested in building practical software solutions and continuously improving my skills in web development and software engineering.

**GitHub:** [@dismaswetaba](https://github.com/dismaswetaba)

---

<div align="center">

### General Store

**Discover more. Explore more. Connect with ease.**

Built with HTML5, CSS3 and JavaScript.

</div>