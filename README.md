# Schools-Project

Pusat Informasi Materi Ajar dan Progress Siswa untuk Kurikulum Cambridge (0510 IGCSE & 0876 Lower Secondary).

## Tech Stack

- **Frontend:** Next.js 16 (Static Export), TypeScript, Tailwind CSS
- **Backend:** Supabase (Auth, Database, Storage)
- **Charts:** Recharts
- **Deployment:** GitHub Pages + Cloudflare (opsional)

## Setup Lokal

```bash
npm install
cp .env.example .env.local
# isi .env.local dengan Supabase URL & Anon Key
npm run dev
```

## Build

```bash
npm run build
# Output: ./out
```
