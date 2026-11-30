# The Wooden Cup — Complete Analysis, AI Integrity Critique & Team Division Notes

This is the complete record for **CS-1 | The Café Website: Build, Launch, and Critique** (First-Semester AI Workshop Project at UPES). It covers all four HTML pages, shared CSS styling, JavaScript interactivity, test records, the exact in-place code division among the 6 team members, and the **Written Critique of 6 Things AI Got Wrong & How We Fixed Them**.

---

## Review Cycle

For each feature and page:

1. Understand its purpose and the code behind it.
2. Test the expected behaviour in a browser.
3. Record the observed result.
4. Log defects or improvement ideas, then decide whether to change them.

Status meanings: `Pass`, `Fail`, `Needs visual check`, `Not tested`.

---

## 1. Current Architecture

- **Type:** Static multi-page responsive cafe website.
- **Pages:** `index.html` (Home), `menu.html` (Menu), `about.html` (Our Story & Team), and `contact.html` (Order & Contact).
- **Shared Presentation:** `styles.css` (1,127 lines — CSS custom properties, Grid/Flexbox layouts, keyframe animations, CSS art, and responsive media queries).
- **Shared Behaviour:** `script.js` (34 lines — dynamic footer year, mobile hamburger menu toggle, and client-side order form validation).
- **Assets:** `images/` stores the coffee-cup logo (`coffee-cup.png`), hero backgrounds (`cafe-background.png`, `MENUbackground.jpg`), and feature card images (`thoughtful-coffee.png`, `easy-food.png`, `your-corner.png`).
- **Backend:** None at present. The order form validates user inputs in the browser and displays a confirmation message without submitting to a server.
- **Repository & Live Deployment:**
  - **GitHub Repository:** `https://github.com/lakshyasainiprimary-netizen/CAFE-PROJECT`
  - **Live Working Link (GitHub Pages):** `https://lakshyasainiprimary-netizen.github.io/CAFE-PROJECT/`

---

## 2. Team Division & Code Ownership Map (In-Place Line Numbers)

All team members keep the complete project files and mark their assigned sections using comments without reordering the code:

| Order | Team Member | Cafe Role | HTML / JS Assigned Lines | `styles.css` Assigned Lines |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Lakshya Saini** | Founder & kitchen lead | `index.html`: **Lines 1–92** (Whole file)<br>`ANALYSIS_NOTES.md`: Project analysis | **Lines 1–240** (Root theme variables, base reset, header/hero, responsive media query, animated link underlines, Home page 3 highlight cards) |
| **2** | **Mayank** | Barista | `menu.html`: **Lines 1–101** (Header, Menu Hero, Hot drinks & Cold drinks sections) | **Lines 242–482** (Animated hot cup `.hot-cup`, animated cold can `.cold-can`, page section entrance `@keyframes menu-enter`, menu item hover effects, and `"Signature"` pill badge) |
| **3** | **Shreyasi** | Floor manager | `menu.html`: **Lines 102–211** (Veg food, Non-veg food, Footer)<br>`script.js`: **Lines 1–13** (Footer year & mobile nav toggle) | **Lines 485–631** (Uppercase nav links, body background gradient, logo spacing, smooth page fade transitions, Playfair Display wooden brand text, 14-letter staggered `@keyframes letterEntrance`, `.menu-page-heading` banner) |
| **4** | **Sabiya** | Customer service | `about.html`: **Lines 1–142** (Whole file: Story hero, Cafe story, 6-member Team grid)<br>`script.js`: **Lines 14–34** (Order form validation & submission) | **Lines 633–772** (`/*ABOUT SECTION CHANGES*/`, 3-column `.team-grid` & card hover lift, `.portrait` monogram cards with radial gradients, refined `.story-statement` & `.story-copy`) |
| **5** | **Saksham** | Pastry chef | `contact.html`: **Lines 1–62** (Header, Contact hero banner, UPES Bidholi details, 5-star review card) | **Lines 775–898** (`/* Contact form: warmer cafe order desk */`, `.field:focus-within` slide effect, input focus shadows, submit button hover, `/* Contact-page review card */` with watermark quote) |
| **6** | **Rudransh Singh** | Coffee lead | `contact.html`: **Lines 62–139** (`#order-form` inputs, dropdown, textarea, footer, transition script) | **Lines 902–1127** (`/* Contact-page welcome section */` `.contact-hero-note` card with decorative circles, and `/* Our Story welcome section */` `.story-hero-note` & `@keyframes story-rise`) |

---

## 3. Page-by-Page Walkthrough & Code Concepts

### A. Home Page (`index.html` — Lines 1–92 & `styles.css` — Lines 1–240)

#### Purpose
Introduce The Wooden Cup, direct visitors to the menu and story pages, advertise the launch offer, and communicate the cafe's three key qualities.

#### Structural Walkthrough
| Area | HTML Element / Selector | What It Does |
| :--- | :--- | :--- |
| Metadata | `<head>` | Defines UTF-8 encoding, mobile viewport, page description, title, `styles.css`, and `script.js` with `defer`. |
| Accessibility shortcut | `.skip-link` | Lets keyboard users jump directly to `#main-content` when pressing `Tab`. |
| Header & Brand | `.site-header` / `.brand` | Displays `coffee-cup.png`, 14 individual `<span class="letter">` elements for the animated title, and navigation links. |
| Hero Banner | `section.hero` | Full-width welcome banner with `cafe-background.png`, headline, and CTA buttons (`See the menu`, `Meet the people behind it`). |
| Launch Campaign | `section.campaign` | Highlights the launch week buy-one-get-one offer with a direct link to `contact.html`. |
| Intro & Highlights | `.intro` & `.highlights` | 2-column intro text followed by a 3-column CSS Grid (`.cards`) for `.coffee-card`, `.food-card`, and `.corner-card`. |
| Footer | `.site-footer` | Displays brand link, tagline, and copyright year (`<span class="year"></span>`). |

#### Code Concepts to Explain (Member 1 — Lakshya Saini)
- **CSS Custom Properties (`:root`):** Stores reusable colors (`--ink`, `--moss`, `--cream`, `--clay`) and font families (`--serif`, `--sans`, `--mono`) for consistent theming.
- **`clamp()` Typography:** Scales headings smoothly between mobile and desktop viewports (e.g., `font-size: clamp(3.25rem, 8vw, 6.5rem)`).
- **Card Hover Reveal (`styles.css` Lines 138–229):** Sets `.card-number`, `h3`, and `p` to `opacity: 0; transform: translateY(20px)` by default and transitions them to `opacity: 1; transform: translateY(0)` on `:hover`, while `@media (hover: none)` keeps text visible on touchscreens.

---

### B. Menu Page (`menu.html` — Lines 1–211 & `styles.css` — Lines 242–631)

#### Purpose
Present all food and drink items organized into four clear categories (`Hot drinks`, `Cold drinks`, `Veg food`, `Non-veg food`) with prices in INR (`₹`), interactive hover feedback, CSS illustrations, and `"Signature"` badges.

#### Structural Walkthrough
| Area | HTML Element / Selector | What It Does |
| :--- | :--- | :--- |
| Menu Hero | `.menu-page-heading` | Displays "Our menu" heading over `images/MENUbackground.jpg` with a dark green linear gradient overlay. |
| Menu Grid | `.menu-layout` | 2-column CSS Grid (`grid-template-columns: 1fr 1fr`) holding the 4 `.menu-section` blocks. |
| Hot Drinks & Cup Art | `section[aria-labelledby="hot"]` & `.hot-cup` | Lists 6 hot beverages alongside a pure CSS coffee cup (`.cup-body`, `.cup-handle`, `.cup-saucer`) with 3 animated rising steam lines (`.steam`). |
| Cold Drinks & Can Art | `section[aria-labelledby="cold"]` & `.cold-can` | Lists 6 cold beverages alongside a pure CSS drink can (`.can-top`, `.can-body`, `.can-label`). |
| Veg & Non-Veg Food | `#veg-food` & `#nonveg-food` | Lists 6 vegetarian items (including *Margherita flatbread* and *Brown butter cookie*) and 6 non-vegetarian items (including *Creamy chicken pasta*). |

#### Code Concepts to Explain (Member 2 — Mayank & Member 3 — Shreyasi)
- **Pure CSS Illustrations & `@keyframes rise-steam` (`styles.css` Lines 256–321):** Uses `position: absolute`, `border-radius`, and staggered `animation-delay` (`0s`, `0.7s`, `1.4s`) to animate rising steam without external SVG or GIF files.
- **Pseudo-element Badges (`.signature-item h3::after`):** Automatically appends a rounded `"Signature"` pill badge next to special house items (*Wooden Cup espresso*, *Margherita flatbread*, *Creamy chicken pasta*).
- **Staggered Logo Reveal (`@keyframes letterEntrance`, Lines 563–608):** Animates each of the 14 `.letter` spans upward with a `0.05s` increment in `animation-delay` (`nth-child(1)` to `nth-child(14)`).
- **Mobile Navigation Toggle (`script.js` Lines 4–12):** Listens for a `click` on `.nav-toggle`, toggles `.is-open` on `.nav-links`, updates `aria-expanded`, and switches button text between `"Menu"` and `"Close"`.

---

### C. Our Story & Team Page (`about.html` — Lines 1–142 & `styles.css` — Lines 633–772, 1016–1127)

#### Purpose
Share the cafe's founding philosophy, warm neighborhood identity, and introduce the 6 team members behind the project.

#### Structural Walkthrough
| Area | HTML Element / Selector | What It Does |
| :--- | :--- | :--- |
| Story Hero | `.story-heading` / `.story-hero` | 2-column hero with main headline (*"Built around a shared table"*) and a dark green `.story-hero-note` card (*"OUR BEGINNING"*). |
| Story Copy | `section.story` | Pairs a large serif `.story-statement` (*"A good cup makes room for a good day"*) with narrative paragraphs and a CTA link to `contact.html`. |
| Meet the Team | `section.team` / `.team-grid` | 3-column grid displaying 6 `<article>` cards with monogram initials (`LS`, `MB`, `SC`, `SB`, `SD`, `RS`), names, and roles. |

#### Code Concepts to Explain (Member 4 — Sabiya & Member 6 — Rudransh Singh)
- **Monogram Portrait Cards (`.team-grid .portrait`, Lines 685–730):** Uses `aspect-ratio: 1.2`, `display: grid; place-items: center`, inset box-shadows, radial gradients (`.portrait-one`, `.portrait-two`, `.portrait-three`), and a rotated `::after` overlay for a glossy glass-like shine effect.
- **Story Hero Entrance (`@keyframes story-rise`, Lines 1030–1116):** Smoothly fades and lifts the main story heading on page load.

---

### D. Order & Contact Page (`contact.html` — Lines 1–139, `script.js` — Lines 14–34, `styles.css` — Lines 775–1012)

#### Purpose
Provide UPES Bidholi campus location and opening hours, showcase customer appreciation, and allow visitors to pre-order items or send inquiries via a validated form.

#### Structural Walkthrough
| Area | HTML Element / Selector | What It Does |
| :--- | :--- | :--- |
| Contact Hero | `.contact-page-heading` / `.contact-hero` | Welcomes visitors (*"Your next good cup starts here"*) alongside a dark green `.contact-hero-note` card highlighting `"UPES Bidholi Campus"`. |
| Contact Details & Review | `aside.contact-details` & `.review-card` | Displays campus address, operating hours, menu link, and a 5-star blockquote card (`★★★★★`). |
| Order Form | `form#order-form` | Collects `name` (text), `phone` (tel), `email` (email), `order-item` (select dropdown), and `requests` (optional textarea, `maxlength="500"`). |
| Live Status | `#form-status` | Uses `role="status"` and `aria-live="polite"` to announce validation errors or order confirmation messages. |

#### Code Concepts to Explain (Member 4 — Sabiya, Member 5 — Saksham & Member 6 — Rudransh Singh)
- **Focus-Within Form Interaction (`.order-form .field:focus-within`, Lines 801–811):** Shifts the active form field `5px` to the right and highlights its `<label>` in clay brown (`#b85f3f`) when the user clicks or tabs into an input.
- **Decorative Pseudo-Elements (`.review-card::after` & `.contact-hero-note::before/::after`):** Uses oversized quotation marks and translucent circular borders positioned off-canvas with `overflow: hidden` to create depth without extra HTML tags.
- **HTML5 Constraint Validation API (`script.js` Lines 14–34):** Uses `novalidate` on `<form>` to replace default browser popups with custom validation. Checks `input.validity.valid` and `input.validity.valueMissing` on `blur` and `submit`, toggles `aria-invalid="true"`, moves focus to the first invalid field, and resets the form on success.

---

## 4. Written Critique: 6 Things AI Got Wrong & How We Fixed Them (CS-1 Assessable Core)

Per the **CS-1 assignment rubric** (*"a written critique identifying at least five things AI got wrong — AI-generated web copy is generic and brand-free, AI-generated code breaks on edge cases, and AI-suggested layouts ignore accessibility and mobile usability"*), our team documented and resolved six specific AI failures across the codebase:

| # | Team Member | Category | What AI Got Wrong (Failure) | How We Fixed / Critiqued It in the Code |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Lakshya Saini** | **Generic, Brand-Free Web Copy** | Initial AI output used generic placeholder text (*"Welcome to our coffee shop"*, `$` USD pricing, generic street address) with no campus identity or launch campaign hook. | Rewrote copy around **The Wooden Cup** at **UPES Bidholi Campus, Dehradun** (`contact.html` Line 52), added the Launch Week 2-for-1 coffee banner (`index.html` Line 56), and localized all 24 menu items to INR (`₹95–₹370`) with campus favourites (*Masala chai, Paneer tikka wrap*). |
| **2** | **Mayank** | **Mobile Touch Edge Case (`hover: none`)** | AI hid the text on the 3 Home page feature cards (`opacity: 0; transform: translateY(20px)`) until mouse `:hover`. On mobile phones (where hover does not exist), all 3 cards appeared blank! | Added `@media (hover: none)` rules in `styles.css` (Lines 161–171 & 222–229) to force `opacity: 1` and `transform: translateY(0)` on touchscreens so mobile users can always read the cards. |
| **3** | **Shreyasi** | **Mobile Usability & CSS Typos** | 1. AI used `transform: translateX(-150px)` on `.brand` (`styles.css` Line 514), which pushes the logo off-screen on smaller viewports.<br>2. AI wrote `background-position: centre` (Line 19, invalid British spelling instead of `center`).<br>3. Desktop horizontal nav links overflowed on mobile widths. | Added a responsive `@media (max-width: 720px)` breakpoint (`styles.css` Line 46) that collapses multi-column grids to `1fr` and implemented a mobile hamburger toggle button (`.nav-toggle` in `script.js` Lines 4–12) with `aria-expanded` state updates. |
| **4** | **Sabiya** | **Form Validation & Accessibility** | AI generated a static `<form>` that either relied on inconsistent browser popups or refreshed the page on submit, losing user input without screen-reader feedback. | Added `novalidate` and custom JS validation (`script.js` Lines 14–34) that checks `input.validity.valid` on `blur` and `submit`, applies `aria-invalid="true"`, shifts focus to the first invalid field, and announces confirmation via `role="status" aria-live="polite"`. |
| **5** | **Saksham** | **Invalid HTML Comment Syntax & Extra Tags** | 1. AI placed CSS comments (`/*SMOOTH PAGE TRANSITION*/`) directly inside the HTML `<body>` in `index.html` (Line 72) and `contact.html` (Line 121), rendering raw code text visibly at the bottom of the page.<br>2. AI left a duplicate closing `</a>` tag in `index.html` (Line 35) and truncated link text (`" the menu"` in `contact.html` Line 52). | Documented all syntax defects during browser verification and replaced CSS comment syntax inside HTML files with proper `<!-- SMOOTH PAGE TRANSITION -->` HTML comments. |
| **6** | **Rudransh Singh** | **Motion Sensitivity & Deployment Case-Sensitivity** | 1. Continuous animations (`@keyframes rise-steam`, smooth scroll, page fade) ignored users with vestibular motion disorders.<br>2. AI duplicated inline transition `<script>` blocks across pages.<br>3. On Linux deployment (GitHub Pages), `IMAGES/` vs `images/` broke image paths due to case sensitivity. | 1. Added `@media (prefers-reduced-motion: reduce)` (`styles.css` Line 47 & Lines 323–328) to disable smooth scroll and stop infinite steam animations.<br>2. Added a keyboard `.skip-link` (`Skip to content`) across all 4 pages.<br>3. Standardized folder casing to lowercase `images/` on GitHub Pages. |

---

## 5. Test Log (All 4 Pages)

| Page / Feature | Test Case | Expected Result | Status | Observed Result / Note |
| :--- | :--- | :--- | :--- | :--- |
| `index.html` | Open Home page | Loads hero, launch banner, intro, and 3 feature cards | Pass | Verified live on GitHub Pages; `/*SMOOTH PAGE TRANSITION*/` logged for HTML comment fix. |
| `index.html` | Hover over 3 bottom feature cards | Card number, title, and description slide up and fade in | Pass | Also remains visible by default on mobile (`@media (hover: none)`). |
| `menu.html` | Open Menu page | Displays 4 sections (Hot, Cold, Veg, Non-Veg) in 2-column grid | Pass | Steam animation rises continuously over `.hot-cup`. |
| `menu.html` | Hover over any menu item | Item background turns warm cream, shifts right `8px`, price scales up | Pass | Signature items display the `"Signature"` pill badge. |
| `about.html` | Open Our Story page | Displays Story hero, story statement, and 6 team member cards | Pass | Hovering team cards lifts them `-8px` with soft shadow. |
| `contact.html` | Submit empty `#order-form` | Prevents submission, highlights 4 required fields in red, focuses first error | Pass | Status text shows `"Please review the highlighted fields."` |
| `contact.html` | Submit valid `#order-form` | Displays personalized message `"Thanks, [Name]..."` and clears inputs | Pass | Works via `form.reset()` in `script.js`. |
| All Pages | Mobile width (`<= 720px`) | `.nav-toggle` button appears; clicking toggles `.nav-links.is-open` | Pass | Grids collapse cleanly to `1fr` single-column layout. |

---

## 6. Owner Summary (For Summary Slide & Viva Conclusion)

- **Business Goal Achieved:** Built and launched a warm, responsive 4-page web prototype for **The Wooden Cup** at UPES Bidholi to drive footfall during Launch Week (*Buy-1-Get-1 House Coffee campaign*).
- **Key Features Delivered:** Full 24-item INR menu (Hot, Cold, Veg, Non-Veg), brand story & team showcase, and an accessible pre-order/contact desk with instant client-side validation.
- **Next Steps for Cafe Owner (Future Scope):** Connect `#order-form` to a backend database/WhatsApp ordering API, add UPI payment integration for pre-orders, and embed a live Google Map of UPES Bidholi campus.

---

## 7. Change Log

| Date | Change | Reason | Verified? |
| :--- | :--- | :--- | :--- |
| 2026-10-11 | Created initial analysis record | Keep code understanding and test evidence together | Yes |
| 2026-11-29 | Expanded analysis to all 4 pages, CSS, JS, and 6-member division | Prepare complete documentation and in-place line mapping for team viva | Yes |
| 2026-11-30 | Added Section 4 (6 Things AI Got Wrong Critique) & Section 6 (Owner Summary) | Align directly with CS-1 grading rubric and AI Integrity Log requirements | Yes |
