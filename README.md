# Jagdish Book Depot — Independent Student Concept Website

**Course:** IIM Bangalore — BBA Digital Business & Entrepreneurship (Website Development Final Project)  
**Student:** Anushka Bharti (Roll No. `26120214`)  
**Project Type:** Independent student-developed concept website (not officially commissioned or endorsed by Jagdish Book Depot)

---

## Business Overview

**Jagdish Book Depot** (established 1981) is one of Thane's longest-running neighbourhood bookstores, located at Shop No. 7, Shilpayan Building, Shivaji Path, near Punjab National Bank, Jambli Naka, Thane West, Maharashtra 400601 (close to Thane Railway Station). Despite over four decades serving school learners, college students, competitive-exam aspirants, and Marathi/Hindi/English readers across Thane and neighbouring commuter corridors, the store relies primarily on walk-in discovery and third-party directory listings without an official website.

## Website Objective

1. Present verified public store details (location, daily hours, phone numbers, transit context) in one fast, accessible place.
2. Organise the store's core departments—School & Boards, Degree & Professional, Competitive Exams, General & Regional Literature, and Second-Hand Textbook Exchange—into an easy-to-scan, filterable catalogue.
3. Provide a zero-backend structured WhatsApp & clipboard enquiry builder so students can check edition stock or prepare used-book trade-in lists before commuting.

## Implemented Features

- **Three-Page Static Architecture:** `index.html` (Overview), `catalogue.html` (Catalogue & Sections), and `contact.html` (Visit & Book Enquiry).
- **Live IST Store Status Bar:** Displays whether the store is currently within its listed daily hours (`10:00 AM – 9:00 PM IST`).
- **Interactive Catalogue Filter & Live Search:** Filter by 5 categories or search instantly by board, degree, exam, or language (`CBSE`, `B.Com`, `UPSC`, `Marathi`, etc.).
- **Honest Static Book Enquiry Builder:** Client-side validation generating a formatted WhatsApp enquiry link (`wa.me/917506265555`) and one-click clipboard copy without faking server submission.
- **Responsive & Accessible Layout:** Mobile navigation drawer, `44px+` touch targets, keyboard focus indicators, skip-to-content link, and `prefers-reduced-motion` support.

## Technology Stack

- **HTML5** (semantic landmarks, explicit image dimensions, preloaded hero asset)
- **CSS3** (custom properties, CSS Grid & Flexbox, responsive breakpoints, print/motion media queries)
- **Vanilla JavaScript** (`defer`-loaded, zero frameworks or external libraries)
- **Google Fonts** (`Newsreader`, `IBM Plex Sans`, `IBM Plex Mono` with `display=swap`)

## Repository Structure

```text
.
├── index.html
├── catalogue.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   ├── icons/
│   │   └── favicon.svg
│   ├── images/
│   │   ├── hero-bookstore.jpg
│   │   ├── catalogue-academic.jpg
│   │   └── exchange-books.jpg
│   ├── wireframes/
│   │   ├── wireframe-01-home.png
│   │   ├── wireframe-02-content.png
│   │   └── wireframe-03-contact.png
│   └── screenshots/
├── README.md
└── LICENSE-AND-CREDITS.md
```

## Running Locally

Serve the repository folder with any static HTTP server (for example `ruby -run -e httpd . -p 8080` or `python3 -m http.server 8080`) and open `http://localhost:8080/`.

## Limitations & Disclaimer

This website is an independent student coursework concept created without contacting or interviewing the business owner. Business details were compiled from public local listings on 8 December 2026 and require owner review and formal permission prior to any commercial use.
