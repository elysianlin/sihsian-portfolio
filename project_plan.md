# Sih-Sian Lin — Chemistry Portfolio

## 1. Project Description
A personal portfolio website for Sih-Sian Lin, a Biochemistry major (Web Development minor) at Brigham Young University–Idaho. The site presents academic background, laboratory teaching experience, skills, and a growing library of experimental lab reports that can be read in full from a detail page.

Target audience: professors, research labs, internship recruiters, and peers.

Core value: a warm, scrapbook-style personal site that makes technical laboratory work feel readable and human, while still showing rigorous data (tables, calculations, uncertainty analysis).

## 2. Page Structure
- `/` — Home (one-page portfolio: hero, about, experience, projects, web work, skills, resume, contact)
- `/projects/:slug` — Lab report detail page (full report: abstract, theory, procedure, results, calculations, discussion, conclusion)
- `*` — Not found

## 3. Core Features
- [x] Scrapbook / paper-collage visual style (paper notes, tape, striped bands, serif italic headings)
- [x] Sticky navigation with smooth in-page section links
- [x] About Me with academic snapshot
- [x] Experience timeline (Lab Teaching Assistant, Online Teaching Assistant)
- [x] Project grid linking to full lab report detail pages
- [x] Web work section showcasing the “More Than Fl0wers” crochet shop storefront with a live link
- [x] Every report links to its own original PDF (`pdfUrl`), one distinct source file per report
- [x] Report detail template driven by structured data (ready for many more reports)
- [x] Key-results metric strip on each report
- [x] Data tables, formulas, error-analysis tables
- [x] Skills grouped by laboratory technique
- [x] Resume section with education, coursework, and PDF download
- [x] Contact section with working contact form

## 4. Data Model Design
No database is required. Report content lives in structured static data files under `src/mocks/reports/`, so new reports can be added by appending one data file. If a database is connected later, the same data shape can be moved into a table with a `slug` column.

## 5. Backend / Third-party Integration Plan
- Database: not needed now (content is static and authored by the site owner)
- Contact form: uses the platform Form service with in-page status feedback
- Shopify: not needed
- Stripe / Toss / PayPal / Square: not needed

## 6. Development Phase Plan

### Phase 1: Visual foundation + home page
- Goal: deliver the full one-page portfolio in the scrapbook style
- Deliverable: design tokens, navigation, hero, marquee, about, experience, projects, skills, resume, contact, footer

### Phase 2: Lab report detail pages
- Goal: make every project card open a complete, readable lab report
- Deliverable: `/projects/:slug` route, report data for the Gravimetric Chloride and Grignard reports, results tables, calculations, discussion

### Phase 3: Add remaining lab reports
- Goal: grow the report library
- Deliverable: one additional data file per report, automatically appearing on the home grid
- Status: five reports published — Gravimetric Chloride (CHEM 220L), Manganese in Steel by Standard Addition (CHEM 220L), Food Coloring Spectra (CHEM 250L), Protein Turbidity Curve (CHEM 250L), Grignard Synthesis (CHEM 352L)
- PDF sources: one distinct upload per report (chem220-1, chem220-5, chem250-1, chem250-2, chem352-2). Uploaded PDFs must keep unique filenames, otherwise a newer file overwrites an earlier one in storage and report links break.
- Pending: the Friedel–Crafts acylation of ferrocene write-up (chem352-1) is available as a source PDF but has not been added as a report page.