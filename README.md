# حرفيين (Harfyeen)

موقع بسيط لخدمات الصيانة المنزلية في محافظة القاهرة. العميل يتصفح الخدمات ويضغط على زر واتساب، فيفتح واتساب برسالة جاهزة لنفس الخدمة، ثم يكمل بياناته داخل واتساب.

A simple React + Vite + TypeScript + Tailwind CSS website. No backend, no database, no API keys.

---

## 1. What you need to install

- **Node.js (LTS version)** — https://nodejs.org (npm is installed with it)
- **A web browser** (Chrome, Edge, Firefox…)
- **VS Code** (recommended) — https://code.visualstudio.com

## 2. Open the project in VS Code

1. Unzip `Harfyeen.zip`.
2. Open VS Code → **File → Open Folder…** → choose the `Harfyeen` folder.
3. Open the terminal inside VS Code: **Terminal → New Terminal**.

## 3. Install and run

```bash
npm install      # run once, installs the dependencies
npm run dev      # starts the website
```

The terminal prints a local address such as `http://localhost:5173/`.
Hold **Ctrl** and click it (or copy it into your browser) to see the site.
Press **Ctrl + C** in the terminal to stop it.

## 4. Create a production build

```bash
npm run build
```

The ready-to-upload website is created in the `dist/` folder.
(`npm run preview` lets you test that build locally.)

## 5. Enter the business WhatsApp number

Open **`src/config/whatsapp.ts`** and set:

```ts
export const BUSINESS_WHATSAPP_NUMBER = "201012345678";
```

Rules:

- International format, **digits only** (no `+`, spaces or dashes).
- Egypt's country code is `20`.
- To convert a local number that starts with `01`: **remove the first `0`, then add `20` in front.**
  - `01012345678` → `201012345678`

Until you enter a valid number, the site shows a yellow notice at the top and the WhatsApp buttons do **not** open WhatsApp. The same number is used for every service.

### Social media links

Open **`src/config/social.ts`** and paste your Instagram and TikTok page links between the quotes. An icon shows in the footer only when its link is filled in. The WhatsApp icon opens a chat with the business number by default.

## 6. Add, remove or edit a service

Everything is in **`src/data/services.ts`**.

- **Edit / rename:** change `name` or `description`. The WhatsApp message updates automatically.
- **Remove:** delete the whole `{ ... },` block of that service.
- **Add:** copy a block, paste it at the end of the list, and change:
  - `id` — a unique short English word
  - `name` — Arabic service name
  - `description` — one short sentence
  - `icon` — pick an icon from https://lucide.dev and add it to the `import { ... } from "lucide-react"` line at the top of the file

## 7. How the WhatsApp message works

Clicking a service name, the number, or the green button opens a link like:

```
https://wa.me/PHONE_NUMBER?text=ENCODED_MESSAGE
```

The prefilled message for service *X* is exactly:

```
مرحباً، أنا عايز أطلب خدمة X من موقع حرفيين.
الاسم:
العنوان:
تفاصيل الخدمة:
```

Only the service name changes. The customer edits the message and fills in their name, address and details **inside WhatsApp**, then sends it themselves. The website never sends anything and never confirms a booking.

The message text lives in `src/utils/whatsapp.ts`.

## Project structure

```text
Harfyeen/
  public/                 favicon
  src/
    components/           Navbar, Hero, ServiceCard, ServiceGrid, WhatsAppButton,
                          WhatsAppLink, HowItWorks, Contact, ConfigNotice, SocialLinks, Footer
    config/whatsapp.ts    business WhatsApp number  <-- edit this
    config/social.ts      Instagram / TikTok links  <-- edit this
    data/services.ts      services list             <-- edit this
    utils/whatsapp.ts     message + link builder
    App.tsx, main.tsx, index.css
  index.html, package.json, vite.config.ts, tailwind.config.js, tsconfig.json
```
