# 🚀 Next.js + Drizzle ORM Project Setup

This project is built using [Next.js](https://nextjs.org) with **TypeScript**, **Drizzle ORM**, and **Tailwind CSS** for UI styling.

---

## 📦 Requirements

Make sure you have these installed on your system:

- **Node.js** ≥ 18  
- **npm**, **yarn**, **pnpm**, or **bun**
- **PostgreSQL** or **SQLite** (choose one)
- **Drizzle CLI**

---

## ⚙️ Installation Steps

### 1️⃣ Clone the project
```bash
git clone https://github.com/username/repo-name.git
cd repo-name

npm install
# or
yarn install
# or
pnpm install
# or
bun install

# stater kit buat DB
npx drizzle-kit generate

# jangan lupa buat .env
touch .env

# di .env isi gini
DATABASE_URL = 'LINK CEK WA'

npx drizzle-kit push

# seeding db jangan lupa bub
npm run db:seed

Sekian terimakasih ea