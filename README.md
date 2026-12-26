# 📰 Bangladesh News Hub
## 🚀 Ultimate HD Real-Time News Platform

[![Status: Production Ready](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)](https://majorbdal-ai.github.io/bangladesh-news-hub/)
[![Version: 1.0.0](https://img.shields.io/badge/Version-1.0.0-brightgreen)  ![Version (বাংলা): ১.০.০](https://img.shields.io/badge/Version-1.0.0-brightgreen)
![License: MIT](https://img.shields.io/badge/License-MIT-blue)](https://opensource.org/licenses/MIT)
[![Owner: BCF Shamim](https://img.shields.io/badge/Owner-BCF%20Shamim-orange)]()

---

> **"Bangladesh News Hub"** is a fully automated, real-time Bengali news aggregator platform. It aggregates reliable, real-time news directly from leading media outlets' RSS feeds and displays them categorized. It provides a clean reading experience in an ad-free interface without external third-party branding.

---

## 🌟 Live Preview / Live Demo
🌐 **Visit Website:** [https://majorbdal-ai.github.io/bangladesh-news-hub/](https://majorbdal-ai.github.io/bangladesh-news-hub/)
📊 **Architecture Diagram:** [View System Design](https://majorbdal-ai.github.io/bangladesh-news-hub/docs/architecture-diagram.html)

---

## 👑 Ownership & Credits
- **Founder & Developer:** **BCF Shamim (Big Brother Shamim)**
- **Project Type:** Automated Real-time News Aggregator & Progressive Web App (PWA)
- **Copyright:** © 2026 BCF Shamim. All rights reserved.

---

## 🎖️ Key Features

### 1. 🔄 Automated Real-time Sync (24/7 Automation)
Fully automated CI/CD via GitHub Actions fetches new news every 5 minutes and updates the site in the background. No manual intervention required.

### 2. 📑 Precise Category Management
Automatically categorizes news into National, Politics, Economy & Business, Sports, Technology, Entertainment, Education, Health, and International.

### 3. 🛡️ Privacy & Sanitization
Clean content presented with custom branding, free from any external website names or third-party ads.

### 4. 🚫 Duplicate & Image Shield
Features advanced deduplication filtering and a 7-day image pruning system (`used-images.json`) to prevent clutter.

### 5. ⚡ Lightweight & Fast
Built purely with Node.js and Tailwind CSS (zero external npm overhead), ensuring ultra-fast loading speeds.

---

## 🛠️ Tech Stack
| Layer | Technologies |
| :--- | :--- |
| **Frontend** | HTML5, Tailwind CSS v2.2, Alpine.js v3, FontAwesome |
| **Backend** | Node.js (Zero external npm overhead) |
| **Automation** | GitHub Actions (CI/CD) |
| **Deployment** | GitHub Pages (Autonomous Sync) |

---

## 📂 Project Structure
```text
/
├── .github/          # CI/CD Workflow Configurations
├── assets/           # Branding & UI Assets
├── data/             # News storage (news.json, used-images.json)
├── docs/             # Technical Architecture Diagrams
├── scripts/          # Automation Engines (fetch-news.mjs, cleanup.mjs)
├── index.html        # Main Application Interface
└── README.md         # Project Documentation
```

---

*© Bangladesh News Hub — All rights reserved.*
* Version: 1.0.0 | [License: MIT](https://opensource.org/licenses/MIT)
