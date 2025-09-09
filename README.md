# 🗺️ ChatMap - Natural Language Interface for Maps

*A TamboHack 2025 Submission*

Transform complex map interactions into simple conversations. Built with **Tambo AI** and **Next.js**.

## ✨ Features

- **Natural Language Control**: "Find restaurants near Marina Beach"
- **Smart Marker Placement**: "Add a marker at IIT Madras"  
- **Dynamic Circle Drawing**: "Draw a 5km circle around Chennai Central"
- **Real-time Map Updates**: Watch the map respond to your words

## 🚀 Quick Start

```
git clone https://github.com/RitamPal26/chatmap-tambo-starter.git
cd chatmap-tambo-starter
npm install
```

Set up your environment:
```
# Create .env.local
NEXT_PUBLIC_TAMBO_API_KEY=your_tambo_api_key_here
```

```
npx tambo init
npm run dev
```

Visit `http://localhost:3000/chatmap` and start chatting with your map!

## 🎯 Try These Commands

- "Find hospitals near Chennai Central"
- "Add a marker at Marina Beach with label Beautiful Beach"
- "Draw a 2 kilometer circle around T.Nagar"
- "Show restaurants near IIT Madras"

## 🛠️ Tech Stack

- **Tambo AI** - Conversational UI framework
- **Next.js 15** - React framework with App Router
- **React Leaflet** - Interactive maps
- **OpenStreetMap** - Geocoding and place data
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Styling

## 🏆 TamboHack 2025

This project demonstrates the power of **conversational interfaces** for complex spatial interactions. It turns traditional GIS operations into natural language conversations.

**"Cursor for Maps"** - Making geographic information systems as easy as talking to a friend.

## 📱 Demo

[Add demo GIF or screenshots here]

## 🤝 Contributing

This is a hackathon project built for TamboHack 2025. Feel free to fork and extend!

## 📄 License

MIT License - See LICENSE file for details.
```

## 🎯 Final Commands Summary

```bash
# Complete sequence (run from your frontend directory)
cd frontend

# Setup .gitignore
echo -e ".env.local\n.env\nnode_modules/\n.next/\n*.log" > .gitignore

# Create README (paste the content above)
# Create README.md with the content provided above

# Git setup and push
git init
git add .
git commit -m "Initial commit: ChatMap - Natural Language Interface for Maps"
git branch -M main
git remote add origin https://github.com/RitamPal26/chatmap-tambo-starter.git
git push -u origin main
```
