# GlowBook ✨

**AI-powered luxury salon & spa booking experience**

Built for the GoDaddy Airo AI Builder Hackathon.

## Features

- 🎠 **Interactive sliding hero carousel** — full-screen spa photography with smooth `translateX` transitions
- 💆 **AI Style Quiz** — personalized service recommendations based on your hair/skin type
- 📅 **Seamless booking flow** — date, time, and service selection in one page
- 🧭 **Smooth scroll navigation** — header links glide to each section
- 💎 **Luxury aesthetic** — gold accents, Cormorant Garamond typography, dark editorial palette

## Live Preview

[https://vrympw2om3.preview.c38.airoapp.ai/](https://vrympw2om3.preview.c38.airoapp.ai/)

## Tech Stack

- **Next.js 14** (React + TypeScript)
- **Inline CSS-in-JS** — zero external styling dependencies
- **Unsplash** for hero imagery
- Deployed via **GoDaddy Airo AI Builder**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view locally.

## Build

```bash
npm run build
npm run start
```

## Project Structure

```
src/
  pages/
    _app.tsx       # Next.js app wrapper
    _document.tsx  # HTML document with Google Fonts
    index.tsx      # Main page — all components & logic
public/
  favicon.ico
```

---

*Made with ❤️ using GoDaddy Airo AI Builder*
