# Argo AI Course — մեկնարկային նախագիծ (skeleton)

Սա այն հիմնական Next.js նախագիծն է, որից մեկնարկում է ամեն ուսանող։ Հետևիր այս քայլերին։

## 1. Օգտագործիր այս template-ը

GitHub-ում սեղմիր կանաչ **«Use this template»** կոճակը (ոչ թե clone) և ստեղծիր սեփական repo։ Հետո բացիր այն Claude Code-ով։

## 2. Տեղադրիր կախվածությունները

```bash
npm install
```

## 3. Կարգավորիր քո AI բանալին

Պատճենիր `.env.example`-ը `.env.local`-ի մեջ.

```bash
cp .env.example .env.local
```

Հետո `.env.local`-ում լրացրու `AI_PROVIDER` և `AI_API_KEY`։ Ընտրիր ազատ (անվճար) մատակարարներից մեկը.

- **Gemini** (անվճար բանալի) — https://aistudio.google.com/apikey
- **Groq** (անվճար բանալի) — https://console.groq.com/keys

## 4. Գործարկիր լոկալ սերվերը

```bash
npm run dev
```

Բացիր [http://localhost:3000](http://localhost:3000)։

## 5. Տեղադրիր (deploy) Vercel-ով

```bash
vercel
```

## ⚠️ Երբեք մի կատարիր commit քո բանալին

`.env.local` ֆայլը արդեն գտնվում է `.gitignore`-ում — այն երբեք չի մտնի git-ի մեջ։ Բանալին (`AI_API_KEY`) պահիր միայն այնտեղ, ոչ մի տեղ ուրիշ։
