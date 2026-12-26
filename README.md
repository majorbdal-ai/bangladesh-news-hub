# 📰 বাংলাদেশ নিউজ হাব (Bangladesh News Hub)
## 🚀 Ultimate HD Real-Time News Platform

[![Status: Production Ready](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)](https://majorbdal-ai.github.io/bangladesh-news-hub/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue)](https://opensource.org/licenses/MIT)
[![Owner: BCF Shamim](https://img.shields.io/badge/Owner-BCF%20Shamim-orange)]()

---

> **"বাংলাদেশ নিউজ হাব"** হলো একটি সম্পূর্ণ অটোমেটেড, রিয়েল-টাইম এবং আধুনিক বাংলা নিউজ অ্যাগ্রিগেটর প্ল্যাটফর্ম। দেশের শীর্ষস্থানীয় সংবাদমাধ্যমগুলোর নির্ভরযোগ্য RSS ফিড থেকে সরাসরি রিয়েল-টাইম নিউজ সংগ্রহ করে ক্যাটাগরি অনুযায়ী সাজিয়ে প্রদর্শন করে। কোনো ধরনের বিজ্ঞাপন বা এক্সটার্নাল থার্ড-পার্টি ব্র্যান্ডিং ছাড়াই সম্পূর্ণ পরিচ্ছন্ন ইউজার ইন্টারফেসে সংবাদ পড়ার দারুণ অভিজ্ঞতা দেয়।

---

## 🌟 লাইভ প্রিভিউ / লাইভ ডেমো (Live Demo)
🌐 **ওয়েবসাইট ভিজিট করুন:** [https://majorbdal-ai.github.io/bangladesh-news-hub/](https://majorbdal-ai.github.io/bangladesh-news-hub/)
📊 **আর্কিটেকচার ডায়াগ্রাম:** [দেখুন সিস্টেম ডিজাইন](https://majorbdal-ai.github.io/bangladesh-news-hub/docs/architecture-diagram.html)

---

## 👑 স্বত্বাধিকার ও কৃতিত্ব (Ownership & Credits)
- **প্রতিষ্ঠাতা ও ডেভেলপার:** **BCF Shamim (বড় ভাই Shamim)**
- **প্রজেক্টের ধরণ:** অটোমেটেড রিয়েল-টাইম নিউজ অ্যাগ্রিগেটর ও প্রোগ্রেসিভ ওয়েব অ্যাপ (PWA)
- **কপিরাইট:** © 2026 BCF Shamim. All rights reserved.

---

## 🎖️ প্রধান বৈশিষ্ট্যসমূহ (Key Features)

### ১. 🔄 অটোমেটেড রিয়েল-টাইম সিংক (24/7 Automation)
GitHub Actions CI/CD-এর মাধ্যমে ব্যাকগ্রাউন্ড সার্ভারে প্রতি ৫ মিনিট পর পর নিজে থেকেই নতুন সংবাদ ফেচ করে এবং সাইট আপডেট করে। কোনো ম্যানুয়াল কাজের প্রয়োজন নেই।

### ২. 📑 নিখুঁত ক্যাটাগরি ম্যানেজমেন্ট (Category Organization)
জাতীয়, রাজনীতি, অর্থনীতি ও ব্যবসা, খেলাধুলা, প্রযুক্তি, বিনোদন, শিক্ষা, স্বাস্থ্য এবং আন্তর্জাতিক—এই ক্যাটাগরিগুলোতে স্বয়ংক্রিয়ভাবে খবর সাজানো হয়।

### ৩. 🛡️ প্রাইভেসি ও স্যানিটাইজেশন (Clean Content)
অন্য কোনো ওয়েবসাইটের এক্সটার্নাল ব্র্যান্ডিং বা নাম ছাড়াই সম্পূর্ণ পরিচ্ছন্ন ও নিজস্ব ব্র্যান্ডিংয়ে সংবাদ পরিবেশিত হয়।

### ৪. 🚫 ডুপ্লিকেট ও ইমেজ প্রটেকশন (Duplicate & Image Shield)
একই ছবি বা নিউজের পুনরাবৃত্তি রোধে উন্নত ডুপ্লিকেসি ফিল্টারিং এবং সাত দিনের ইমেজ প্রুনিং সিস্টেম (`used-images.json`) যুক্ত রয়েছে।

### ৫. ⚡ লাইটওয়েট ও ফাস্ট (Performance)
কোনো ভারী থার্ড-পার্টি লাইব্রেরি বা জটিল ডেটাবেজ ছাড়াই Node.js এবং Tailwind CSS-এর মাধ্যমে তৈরি, ফলে লোডিং স্পিড অত্যন্ত দ্রুত।

---

## 🛠️ প্রযুক্তিগত কাঠামো (Tech Stack)
| Layer | Technologies |
| :--- | :--- |
| **Frontend** | HTML5, Tailwind CSS v2.2, Alpine.js v3, FontAwesome |
| **Backend** | Node.js (Zero external npm overhead) |
| **Automation** | GitHub Actions (CI/CD) |
| **Deployment** | GitHub Pages (Autonomous Sync) |

---

## 📂 প্রজেক্ট স্ট্রাকচার (File Hierarchy)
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

*© বাংলাদেশ নিউজ হাব — সর্বস্বত্ব সংরক্ষিত।*
*Last updated: December 2026 | Version: 1.0.0*
