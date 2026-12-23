# Postmark ✉️

![React](https://img.shields.io/badge/React-149ECA?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Groq API](https://img.shields.io/badge/Groq_API-F55036?style=for-the-badge)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

Staring at a blank email is the worst part of reaching out. Tell Postmark who you're writing to and what you want, and it drafts the rest in your voice.

## What you get from one short brief

| | |
|---|---|
| 📬 **Email** | A subject line and a short, friendly first message |
| 🤝 **LinkedIn note** | A compact version for connection messages |
| 🔁 **Follow-up** | A second nudge with a fresh angle |

## How it works

1. **Sign up** and confirm your email with a six-digit code.
2. **Introduce yourself** once: your name, role and skills.
3. **Write a rough brief**, for example:
   > Write to the tech lead at XYZ about a software internship. I'm free from June.
4. **Copy, tweak, send.** Earlier drafts stay on your desk.

Drafts are signed with your name and draw on your skills. If you're switching fields, the app is told to be upfront about it. It's still AI, so read every draft before you send it.

## Run it on your computer

You'll need Node.js, a MongoDB database, a [Groq](https://console.groq.com) API key and a Gmail app password.

1. Clone the project:
   ```
   git clone https://github.com/Arnaaavvv/cold-mail-generator.git
   cd cold-mail-generator
   ```
2. Copy `server/.env.example` to `server/.env` and fill it in.
3. Install everything:
   ```
   npm install
   npm install --prefix server
   npm install --prefix client
   ```
4. In two terminals, run `npm run server` and `npm run client`.
5. Open http://localhost:5173.

## Built with

1. React and Vite : Frontend
2. Node and Express : Backend 
3. MongoDB : Database
4. Groq API : For the writing

---

*The hardest part of a cold email is starting it. Consider that part done.* :)