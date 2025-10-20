# 🪪 HNG-13 Internship — Stage 1 (Task Continuation)

This project builds on the **Stage 0 Profile Card** by expanding it into a **multi-page, accessible, and responsive mini-site**.
It now includes a **Contact Us** page with form validation, an **About Me** page with reflections, and a shared **navigation header** that highlights the active page dynamically.

---

## 📋 Features

### 🧍‍♂️ Profile Card (Page 1)

✅ Fully semantic HTML (`<article>`, `<figure>`, `<section>`, `<nav>`, etc.)
✅ All required `data-testid` attributes for automated testing
✅ Responsive layout with Flexbox (vertical on mobile → side-by-side on desktop)
✅ Dynamic time display (`Date.now()`, updates every second)
✅ Lazy-loaded avatar image with `alt` text
✅ Keyboard-accessible social links with visible focus
✅ Aesthetic dark theme and smooth hover effects

### ✉️ Contact Us (Page 2)

✅ Form fields with labels and ARIA associations
✅ Validation rules:

* All fields required
* Email must be valid (`name@example.com`)
* Message ≥ 10 characters
  ✅ Error messages linked with `aria-describedby`
  ✅ Success message after valid submission
  ✅ Keyboard navigation and responsive layout

### 🧠 About Me (Page 3)

✅ Semantic sections with `data-testid` values:

* Bio → `test-about-bio`
* Goals → `test-about-goals`
* Low confidence → `test-about-confidence`
* Future note → `test-about-future-note`
* Extra thoughts → `test-about-extra`
  ✅ Clean, readable typography and consistent styling
  ✅ Accessible headings and structure

### 🧭 Navigation Header (Component)

✅ Shared header included on every page
✅ Smooth hover and focus states
✅ Accessible link structure and responsive design

---

## 🧱 Project Structure

```
project/
│
├── index.html          # Profile Card (Stage 0)
├── contact.html        # Contact Us (Stage 1)
├── about.html          # About Me (Stage 1)
├── header.js           # Handles active nav highlight
├── script.js           # Live time update logic
├── styles/
│   └── style.css       # Shared responsive styling
└── assets/
    └── profilepic.jpg  # Avatar image
```

---

## ⚙️ Technologies Used

* **HTML5** — Semantic and accessible markup
* **CSS3** — Flexbox layout, modern responsive design
* **Vanilla JavaScript** — Dynamic updates and validation
* **No frameworks** — Built completely from scratch

---

## 🧩 Accessibility & Testing

Every visible element includes a unique `data-testid` for stable automated tests.

| Element                | data-testid                  |
| :--------------------- | :--------------------------- |
| Root container         | `test-profile-card`          |
| Name                   | `test-user-name`             |
| Bio                    | `test-user-bio`              |
| Current time           | `test-user-time`             |
| Avatar image           | `test-user-avatar`           |
| Social links container | `test-user-social-links`     |
| Social link item       | `test-user-social-<network>` |
| Hobbies list           | `test-user-hobbies`          |
| Dislikes list          | `test-user-dislikes`         |
| Contact form name      | `test-contact-name`          |
| Contact form email     | `test-contact-email`         |
| Contact form subject   | `test-contact-subject`       |
| Contact form message   | `test-contact-message`       |
| Contact form submit    | `test-contact-submit`        |
| About bio              | `test-about-bio`             |
| About goals            | `test-about-goals`           |
| About confidence       | `test-about-confidence`      |
| About future note      | `test-about-future-note`     |
| About extra            | `test-about-extra`           |

---

## 🧠 Implementation Highlights

Dynamic time updates automatically every second via:

```javascript
setInterval(() => {
  document.getElementById("time").textContent = Date.now();
}, 1000);
```

Form validation and navigation highlighting handled entirely with vanilla JS.
Social links open safely in new tabs (`target="_blank"` + `rel="noopener noreferrer"`).

---

## 💅 Preview
![alt text](image.png)

---

## 🚀 How to Run

1. Clone or download this repository
2. Open the folder in VS Code (or any text editor)
3. Launch a local server (e.g., Live Server extension)
4. Navigate through **index.html**, **contact.html**, and **about.html**

---

## 👤 Author

**Omorugie Oyibotha**

