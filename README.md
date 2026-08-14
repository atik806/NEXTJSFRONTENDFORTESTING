Next.js Frontend

A modern frontend application built with Next.js, React, and TypeScript.

🚀 Getting Started

First, clone the repository and install the dependencies:

git clone <your-repository-url>
cd <project-folder>
npm install

Start the development server:

npm run dev

Or use:

yarn dev
# or
pnpm dev
# or
bun dev

Open http://localhost:3000 in your browser to see the application.

🛠️ Tech Stack
Next.js
React
TypeScript
Tailwind CSS
Next.js App Router
REST API
NestJS Backend
📁 Project Structure
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── ...
├── components/
│   └── ...
├── public/
│   └── ...
├── .env.local
├── package.json
├── tsconfig.json
└── README.md
🔐 Environment Variables

Create a .env.local file in the root directory:

NEXT_PUBLIC_API_URL=http://localhost:3001

Update the API URL according to your backend configuration.

🔗 Backend

This frontend communicates with the NestJS backend API.

Example:

Frontend
http://localhost:3000
        │
        ▼
NestJS API
http://localhost:3001
        │
        ▼
Database

Make sure the backend server is running before using features that require API access.

🧑‍💻 Development

You can start modifying the application from:

app/page.tsx

Next.js automatically updates the page when you save your changes.

📦 Build for Production

Create a production build:

npm run build

Start the production server:

npm start
🚀 Deployment

This project can be deployed using Vercel or another hosting platform that supports Next.js.

Before deploying, make sure to configure the required environment variables.

📚 Resources
Next.js Documentation
Next.js Learn
React Documentation
📄 License

This project is for educational and development purposes.