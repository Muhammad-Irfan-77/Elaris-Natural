# Elaris Naturals — Headless Storefront (Next.js + WooCommerce)

Custom **Next.js + Tailwind CSS** storefront built for **Elaris Naturals**, focused on 4 core organic categories:
1. **Pure Honey** (Karak Sidr, Acacia, Wild Forest)
2. **Desi Ghee** (Bilona Cow & Buffalo Desi Ghee)
3. **Brown Sugar** (Organic Desi Shakkar & Fine Cane Brown Sugar)
4. **Organic Gur** (Chemical-Free Gur & Dry-Fruit Saunf Gur)

---

## Running Locally (Demo Mode Works Immediately)

Without any WordPress setup, the storefront runs out of the box using the built-in catalog in `src/data/catalog.ts` and your images in `public/images/`.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

---

## Connecting Your Hostinger WooCommerce Backend

1. **Install WordPress + WooCommerce on Hostinger** (e.g. on a subdomain like `https://cms.elarisnaturals.com`).
2. **Create Categories & Products in WooCommerce:**
   - Categories with slugs: `honey`, `desi-ghee`, `brown-sugar`, `gur`, `deals`
   - Add pack size variations (500g, 1 Kg, 2 Kg, etc.)
3. **Install Payment & Courier Plugins in WordPress:**
   - **Cash on Delivery (COD)** & **Bank Transfer** (built-in)
   - **Safepay / PayFast / JazzCash / Easypaisa** plugin for cards & wallets
   - **PostEx / TCS / Leopards** plugin for shipping & airway bills
4. **Generate WooCommerce REST API Keys:**
   - WordPress Admin → **WooCommerce → Settings → Advanced → REST API → Add Key**
   - Permissions: **Read/Write**
5. **Add `.env.local` in this project:**

```env
NEXT_PUBLIC_WC_URL=https://cms.elarisnaturals.com
WC_CONSUMER_KEY=ck_your_consumer_key
WC_CONSUMER_SECRET=cs_your_consumer_secret
```

Restart the Next.js server — products, stock, reviews, and orders will now sync directly with WooCommerce on Hostinger!

---

## Direct JazzCash Merchant Gateway (Wallet + Visa / Mastercard)

This storefront includes direct **JazzCash Page Redirection** (`/api/jazzcash/initiate` + `/api/jazzcash/callback` + `/checkout/jazzcash-return`):

1. Add your JazzCash Merchant Portal credentials to `.env.local`:
   ```env
   NEXT_PUBLIC_SITE_URL=https://yourdomain.com
   JAZZCASH_ENV=sandbox
   JAZZCASH_MERCHANT_ID=your_merchant_id
   JAZZCASH_PASSWORD=your_password
   JAZZCASH_INTEGRITY_SALT=your_integrity_salt
   ```
2. In your **JazzCash Merchant Portal**, register/whitelist your Return URL:
   - Local testing: `http://localhost:3000/api/jazzcash/callback`
   - Production: `https://yourdomain.com/api/jazzcash/callback`
3. Make sure **Card Payments (Visa / Mastercard / MPAY)** and **Mobile Account (MWALLET)** are both enabled by JazzCash on your Merchant ID. Switch `JAZZCASH_ENV=live` once approved.

