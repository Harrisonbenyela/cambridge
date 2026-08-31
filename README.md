



# Cambridge Bilingual Nursery and Primary School — Website

A full bilingual (English/French) website with a self-service admin panel, built with:
- **Next.js 14** (frontend + backend API in one project)
- **MongoDB Atlas** (free-tier database)
- **Cloudinary** (free-tier image/video hosting)
- **Vercel** (free-tier hosting)

Everything on the public site — text, photos, videos, staff, fees, dates, notifications —
is editable from `/admin` without touching any code.

---

## 1. One-time setup (about 30–45 minutes total)

### A. Create your database — MongoDB Atlas
1. Go to https://www.mongodb.com/cloud/atlas/register and create a free account.
2. Create a **free M0 cluster** (any region close to Cameroon/Europe, e.g. Paris or Frankfurt).
3. Under **Database Access**, create a database user (username + password — save these).
4. Under **Network Access**, click **Add IP Address** → **Allow Access from Anywhere** (0.0.0.0/0). This is required because Vercel's servers use changing IP addresses.
5. Click **Connect** → **Drivers**, copy the connection string. It looks like:
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`
   Add a database name before the `?`, e.g. `.../cambridge-school?retryWrites=true&w=majority`

### B. Create your media storage — Cloudinary
1. Go to https://cloudinary.com/users/register/free and create a free account.
2. On your Cloudinary **Dashboard**, copy: **Cloud name**, **API Key**, **API Secret**.
   Free tier includes 25GB storage and 25GB monthly bandwidth — plenty for a school site.

### C. Set your environment variables
1. Copy `.env.example` to `.env.local`:
   ```
   cp .env.example .env.local
   ```
2. Fill in:
   - `MONGODB_URI` — from step A
   - `JWT_SECRET` — any long random string (e.g. generate one at https://generate-secret.vercel.app/32)
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` — from step B
   - `ADMIN_SEED_USERNAME` / `ADMIN_SEED_PASSWORD` — your first admin login (change the password after first login — there's no in-app "change password" screen yet, so to change it later you'd update the database directly or ask for that feature to be added)

### D. Install dependencies and seed the database
```bash
npm install
npm run seed
```
This creates your admin login and pre-fills each page with starter content from the
school's flyers (contact info, fees, advantages, admission dates). You can edit or replace
every bit of it from the admin panel afterward.

### E. Run it locally to check everything works
```bash
npm run dev
```
Visit http://localhost:3000 for the public site and http://localhost:3000/admin/login to sign in.

---

## 2. Deploying the live site — Vercel

1. Push this project to a GitHub repository (create one at https://github.com/new, then:
   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/cambridge-school.git
   git push -u origin main
   ```
2. Go to https://vercel.com/signup and sign up (you can use your GitHub account to sign in).
3. Click **Add New → Project**, select your GitHub repo, and click **Import**.
4. Before deploying, open **Environment Variables** and add every variable from your
   `.env.local` file (MONGODB_URI, JWT_SECRET, CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY,
   CLOUDINARY_API_SECRET — you don't need the ADMIN_SEED_* ones here since seeding is a
   one-time local step).
5. Click **Deploy**. After 1–2 minutes you'll get a live URL like
   `https://cambridge-school.vercel.app`.
6. Log in at `https://cambridge-school.vercel.app/admin/login` with the admin account you seeded.

Every time you push a change to GitHub, Vercel automatically redeploys the site.

---

## 3. Connecting your own domain

You mentioned the school doesn't yet own a domain. Two good paths:

**Option A — a `.com` domain (simplest, ~$10–15/year)**
1. Register one at Namecheap (https://www.namecheap.com) or GoDaddy — e.g.
   `cambridgebilingualschool.com` or similar.
2. In Vercel, go to your project → **Settings → Domains → Add**, enter the domain.
3. Vercel will show you DNS records (usually an `A` record and a `CNAME` for `www`) —
   add these in your registrar's DNS settings. It typically takes 10 minutes to a few hours
   to go live.

**Option B — a `.cm` domain (matches the flyer's `cambridgebilingual-iyde.cm`)**
`.cm` is Cameroon's country domain, registered through ANTIC-accredited registrars
(e.g. https://www.canadaweb.cm, https://www.camnames.cm, or NIC.cm-listed providers).
Pricing and process vary and can take longer to register/verify than a `.com`. If you'd
like, I can look up current `.cm` registrars and pricing for you.

Either way, once the domain points at Vercel, it works exactly the same as the free
`.vercel.app` link — no code changes needed.

---

## 4. Using the admin panel day to day

Go to `yourdomain.com/admin/login` and sign in.

| Section | What you can do |
|---|---|
| **Home page** | Edit the welcome text, intro, and "our advantages" list |
| **About page** | Edit history, founding year, decree number, mission, vision, uniqueness points |
| **Academics** | Edit programs, subjects, curriculum note, exam/results info, and academic calendar dates |
| **Admissions** | Edit requirements, application steps, fee table, FAQs, and admission dates |
| **Student life** | Edit clubs, sports, student council info, roles, and events |
| **Staff directory** | Add/edit/remove staff with photo, category, role, and bio (English + French) |
| **Photos & videos** | Upload images/videos, tag by category, choose which appear in the home page slideshow |
| **Parents' corner** | Edit policies and fee payment info, post notifications/important dates, and read parent messages |

All content has separate English and French fields, matching the site's language toggle.

---

## 5. Cost summary

| Service | Free tier limit | Typical cost for this site |
|---|---|---|
| Vercel | 100GB bandwidth/month | $0 |
| MongoDB Atlas | 512MB storage | $0 |
| Cloudinary | 25GB storage + 25GB bandwidth/month | $0 |
| Domain name | — | ~$10–15/year (`.com`) |

If the site outgrows these free limits (very unlikely for a single school), each service
has an affordable next-tier paid plan you can upgrade to individually.
