# Sakthi Dental Clinic – Website

A modern, mobile-first, multi-page static website for **Sakthi Dental Clinic**, Hosur, Tamil Nadu — built as part of the ShadowFox Full Stack Web Development Internship (Intermediate Level).

---

## Live Demo

https://sakthi-dental-clinic-lovat.vercel.app

---

## Features

| Feature | Detail |
|---|---|
| **6 Pages** | Home, About Us, Treatments, FAQs, Contact, Privacy Policy |
| **Sticky header** | Transparent glassmorphism header that stays at the top |
| **Mobile hamburger menu** | Smooth slide-in overlay, keyboard & Escape-key accessible |
| **Testimonial slider** | Auto-rotate every 4.5 s, touch/swipe, keyboard arrows, dots, pause on hover |
| **FAQ accordion** | One-open-at-a-time, full keyboard navigation (Arrow Up/Down, Home, End) |
| **Category filter** | Filter all 15 treatments by group (Preventive, Surgical, Cosmetic, etc.) |
| **Contact form** | Client-side validation, inline errors, 10-digit Indian phone regex, success state |
| **Scroll reveal** | Subtle fade-in animations that respect `prefers-reduced-motion` |
| **Back-to-top button** | Appears after 400 px scroll |
| **Floating call / WhatsApp** | Visible on mobile only |
| **Responsive** | Mobile-first; tested at 320 px, 375 px, 768 px, 1024 px, 1440 px |
| **Accessible** | Skip link, ARIA roles/labels, visible focus states, keyboard-operable components |
| **SEO** | Unique `<title>` & `<meta description>` per page, semantic HTML5, JSON-LD schema |

---

## Project Structure

```
sakthi-dental-clinic/
├── index.html          ← Home page
├── about.html          ← About Us (Dr. Anupriya, Vision & Mission, Team)
├── treatments.html     ← All 15 treatments with category filter
├── faqs.html           ← 14-question accordion FAQ
├── contact.html        ← Contact form + clinic info + map
├── privacy.html        ← Full 10-section Privacy Policy
│
├── css/
│   ├── variables.css   ← CSS custom properties (design tokens)
│   ├── base.css        ← Reset, typography, utility classes
│   ├── components.css  ← Buttons, header, cards, slider, accordion, form, footer
│   └── pages.css       ← Page-specific layouts (hero, grids, etc.)
│
├── js/
│   ├── nav.js          ← Hamburger menu, active links, back-to-top, scroll reveal
│   ├── slider.js       ← Testimonial carousel
│   ├── faq.js          ← Accordion logic
│   └── form.js         ← Contact form validation & success state
│
└── assets/
    ├── images/         ← Place client images here (hero.jpg, dr-anupriya.jpg, etc.)
    └── icons/          ← Any custom icons
```

---

## Design System

| Token | Value |
|---|---|
| Primary (lavender-blue) | `#6C63B5` |
| Secondary (soft pink) | `#E86AA6` |
| Background | `#F4F1FB` |
| Text | `#2B2A3A` |
| Muted text | `#6B6A7C` |
| Heading font | Poppins |
| Body font | Inter |
| Border radius | 8–24 px (8 px scale) |
| Max content width | 1160 px |

---

## How to Run Locally

No build tools required — it's a plain static site.

```bash
# Clone the repo
git clone https://github.com/<your-username>/sakthi-dental-clinic.git
cd sakthi-dental-clinic

# Open in browser (any method works)
# Option 1 – VS Code Live Server extension: click "Go Live"
# Option 2 – Python
python -m http.server 8080
# Option 3 – Node
npx serve .
```

Then open `http://localhost:8080` in your browser.

---

## Deployment to Vercel

*Push the code to GitHub*: Create a new repository on GitHub and push your project code to it.
*Connect GitHub to Vercel*: Visit Vercel and sign in using your GitHub account.
*Import the Repository*: From the Vercel dashboard, select Add New → Project and import the GitHub repository containing your code.
*Configure the Project*: Verify the framework preset, build settings, and environment variables, if required.
*Deploy the Application*: Click Deploy and wait for the build process to complete successfully.
*Access the Live Website*: Once deployment is complete, Vercel will provide a public URL where you can access your application.

---

## Content Notes (flagged to coordinator)

| Issue | Decision taken |
|---|---|
| **Timing mismatch** | Facilities section says 9 AM–9 PM; Contact page says 9 AM–7 PM. Each is used as-is in its respective section. Confirm with client before launch. |
| **"Dr. Ajay Jumar"** | Rendered as "Dr. Ajay Kumar" (possible typo). Confirm spelling with client. |
| **No pricing given** | Replaced with a "Transparent Care / Personalised Estimate" section and a CTA to book a free consultation. No prices invented. |
| **FAQ page vs section** | Implemented as a separate `faqs.html` page (cleaner navigation). |
| **Social links & logo** | No real URLs or logo provided; text logo and `#` placeholder links used. |
| **Privacy policy** | Copied exactly as instructed, including COPPA clause. A Section 10 contact block was added for completeness. |

---

## Tech Stack

- **HTML5** – Semantic markup (`header`, `nav`, `main`, `section`, `footer`, `article`)
- **CSS3** – Custom properties, Flexbox, CSS Grid, mobile-first media queries
- **Vanilla JavaScript (ES6)** – No frameworks, no dependencies
- **Google Fonts** – Poppins (headings) + Inter (body)

---

## Accessibility

- Skip-to-content link
- All interactive elements keyboard-operable
- Visible focus indicators on every focusable element
- ARIA roles, labels and `aria-expanded` on accordion and menu
- `aria-live` regions for slider and form feedback
- `prefers-reduced-motion` respected for animations
- Colour contrast ≥ 4.5:1 for all body/button text

---

## Future Improvements

1. **Real appointment booking** – Integrate Calendly, Zoho Bookings or a custom backend.
2. **Form backend** – Replace simulated submit with Formspree, EmailJS or Node/Express endpoint.
3. **Multilingual support** – Add Tamil language toggle for local patients.
4. **Patient education blog** – Articles on oral hygiene, treatment guides, etc.
5. **Image optimisation** – Convert all images to WebP and add `srcset` for responsive images once client provides assets.
6. **Lighthouse audit** – Run after real images are added and fix any performance gaps.

---

## Author

Built by *Rajdeep Saha* as part of the **ShadowFox Full Stack Web Development Internship – Intermediate Level**.

---


