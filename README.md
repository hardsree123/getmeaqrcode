# GetMeAQRCode — AI-Powered QR Code SaaS Generator

A modern, high-performance, and feature-rich QR Code SaaS Generator built with **pure web technologies (HTML5, CSS3, JavaScript ES6+, HTML5 Canvas, and Vector SVG)** with zero external dependencies and zero build steps.

**Live URL**: [https://getmeaqrcode.vercel.app](https://getmeaqrcode.vercel.app)  
**Official Domain**: [https://getmeaqrcode.com](https://getmeaqrcode.com)

Benchmarked against [QRCodeCreator.com](https://qrcodecreator.com/) and QRCode Monkey, with an added **AI Art Generation Studio** and **SaaS Analytics Engine**.

---

## 🌟 Key Features

### 1. 20+ QR Code Data Types & Payloads
- **Website URL**: Standard HTTP/HTTPS with optional UTM Campaign Parameter generator.
- **vCard 3.0**: Digital Business Card (Name, title, company, phone, email, website).
- **Wi-Fi Network**: Scan-to-connect (WPA/WPA2/WPA3, WEP, Open, Hidden SSID).
- **Social Media**: Link-in-Bio multi-link profile aggregator.
- **Plain Text**: Up to 500 characters of notes, instructions, or codes.
- **Email**: Pre-filled `mailto:` with subject line and body template.
- **SMS & Phone**: Encoded `smsto:` and `tel:` direct dialing.
- **WhatsApp**: Direct chat links (`https://wa.me/...`).
- **PDF Hosting**: Responsive document viewer link generator.
- **App Store**: Unified redirection link for iOS App Store & Android Google Play.
- **Restaurant Menu**: Table-specific digital menu link generator.
- **Cryptocurrency**: Bitcoin, Ethereum, Solana, and USDT payment requests.
- **Calendar Event (iCal)**: Event summary, dates, venue, and auto-add to calendar.
- **Geo-Location**: Coordinates linking to Google Maps.
- **Rating & Reviews**: Direct links to Google Reviews or Trustpilot.

---

### 2. Live Customization Engine (Real-Time Canvas)
- **Frames & CTA Badges**:
  - Presets: *No Frame*, *Bottom Pill ("SCAN ME")*, *Bottom Banner*, *Top Banner*, *Circular Ring*, *Ticket Badge*.
  - Fully editable CTA text and frame background color.
- **Pattern & Body Shapes**:
  - *Square* (Classic)
  - *Dots* (Smooth circles)
  - *Rounded* (Soft rectangles)
  - *Diamond* (Rotated tiles)
  - *Classy* (Alternating organic petals)
  - *Fluid* (Blob modules)
- **Corner Eyes (Finder Patterns)**:
  - Outer Frame: *Square*, *Rounded*, *Circle*, *Leaf / Petal*.
  - Inner Eyeball: *Square*, *Circle*, *Rounded*, *Diamond*.
  - Independent corner eye coloring (custom color separate from body pattern).
- **Colors & Gradients**:
  - Single Color, Linear Gradient (with angle 0°–360°), and Radial Gradient.
  - Transparent Background support (essential for transparent PNG/SVG graphics).
  - Curated brand palette swatches (Midnight Indigo, Emerald Growth, Electric Violet, Sunset Coral, Cyber Cyan).
- **Brand Logo & Icons**:
  - Built-in presets: Google, Instagram, WhatsApp, YouTube, WiFi, LinkedIn.
  - Custom logo upload: Drag & drop PNG / SVG / JPG with automatic center alignment and margin clipping.
  - **Auto-Boost Error Correction**: Automatically switches to Error Correction Level H (30% fault tolerance) whenever a logo is added to guarantee scannability.

---

### 3. ✨ AI Art Generator Studio
- **Prompt-to-Art Synthesis**: Converts natural language prompts (e.g. *"A cozy rustic Italian coffee bar with warm amber lighting"*) into styled artistic QR codes.
- **Aesthetic Style Presets**:
  - *Cyberpunk Neo-Tokyo*
  - *Botanical Watercolor*
  - *Studio Ghibli Anime*
  - *3D Isometric Render*
  - *Luxury Gold & Marble*
  - *Synthwave 80s Retro*
- **Scannability vs. Creativity Balance Slider**: Balances artistic diffusion weights while preserving high camera scan rates.

---

### 4. Scannability & Quality Assurance
- **Real-Time WCAG Contrast Safety Guard**: Calculates relative luminance between foreground and background colors in real time and displays an instant badge (*"100% Scannable"*, or alerts if contrast is too low).
- **Test Scan Decoder**: Built-in verification modal simulating smartphone camera decoding.
- **ISO/IEC 18004 Compliance**: Strict adherence to international QR specifications.

---

### 5. Multi-Format & Print-Ready Export
- **Raster**: PNG with selectable resolution:
  - `512px` (Web)
  - `1024px` (Standard HD)
  - `2048px` (Print Quality)
  - `4096px` (Ultra 4K Commercial Print)
- **Vector**: Infinite scalable vector SVG export (`.svg`).
- **Print PDF**: Instant print preview modal with high-resolution layout.
- **Copy to Clipboard**: 1-click PNG image copy to clipboard.

---

### 6. Platform, Editorial & Trust Features
- **ISO/IEC 18004 Matrix & Print Size Calculator**: Live matrix dimension inspection, payload byte counter, WCAG contrast verification, and interactive 10:1 physical print distance calculator.
- **Error Correction Selector (`L` / `M` / `Q` / `H`)**: Full control over Reed-Solomon fault tolerance with automatic boost to Level H (30%) when logos are added.
- **Saved Codes Collection (Local Storage)**: Save, preview, reload, and manage created QR codes locally in the browser without an account.
- **Light / Dark Theme Toggle**: Defaults to clean Light Theme with instant theme persistence.
- **Denso Wave Legal Notice**: Includes the mandatory registered trademark attribution in the footer.
- **Multi-Page Editorial Knowledge Base & Trust Suite**: 11 indexed URLs including `/guides`, `/how-qr-codes-work`, `/wifi-qr-code-guide`, `/vcard-qr-code-guide`, `/qr-code-marketing-guide`, `/print-design-best-practices`, `/about`, `/contact`, `/privacy`, and `/terms`.
- **Google AdSense Ready**: Configured with `ads.txt`, Auto Ads across all pages, clean `vercel.json` caching headers, and `sitemap.xml`.

---

## 📁 File Structure

```
getmeaqrcode/
├── index.html                        # Main QR Studio & Homepage
├── guides.html                       # Editorial Knowledge Base Hub
├── how-qr-codes-work.html            # Technical ISO/IEC 18004 Guide
├── wifi-qr-code-guide.html           # Wi-Fi URI & Security Guide
├── vcard-qr-code-guide.html          # vCard 3.0 Business Card Guide
├── qr-code-marketing-guide.html      # Marketing & UTM ROI Attribution Guide
├── print-design-best-practices.html  # Commercial Print & 10:1 Sizing Guide
├── about.html                        # About & Architecture Overview
├── contact.html                      # Contact, Support & Abuse Reporting
├── privacy.html                      # GDPR, CCPA & AdSense Cookie Policy
├── terms.html                        # Terms of Service
├── ads.txt                           # Authorized Digital Sellers verification
├── robots.txt                        # Search crawler instructions
├── sitemap.xml                       # Clean-URL XML sitemap (11 pages)
├── vercel.json                       # Edge caching & cleanUrls config
├── og-preview.png                    # 1200x630 OpenGraph social preview
├── css/
│   └── style.css                     # Light-default design system & editorial styles
└── js/
    ├── qr-engine.js                  # ISO/IEC 18004 calculation engine
    ├── renderer.js                   # HTML5 Canvas & Vector SVG rendering
    ├── payloads.js                   # Encoders for 16+ QR code formats
    ├── ai-generator.js               # Generative art style synthesis
    ├── app.js                        # Main Studio controller & Print Calculator
    └── site-common.js                # Shared theme & domain guard for subpages
```

---

## ⚖️ Legal & Compliance Notice
- **QR Code** is a registered trademark of **DENSO WAVE INCORPORATED**.
- The QR generation algorithm adheres to the open **ISO/IEC 18004** standard.

