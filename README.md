# Second Brain Web

🧠 **Live URL:** https://second-brain-web-sooty.vercel.app

A beautiful web interface for browsing your PARA-organized knowledge base.

## Features

- 📚 **Browse PARA Structure** - Navigate Projects, Areas, Resources, Archive
- 🔍 **Full-Text Search** - Find anything instantly
- 📅 **Daily Notes Timeline** - Track your thinking over time
- 📊 **Visual Organization** - Color-coded categories
- 📱 **Responsive Design** - Works on all devices

## PARA Structure

Your knowledge is organized using the PARA method:

```
brain/
├── Daily/          # Daily notes & journals
├── Projects/       # Active projects with deadlines
├── Areas/          # Ongoing responsibilities
├── Resources/      # Reference material & research
└── Archive/        # Completed/cold storage
```

## Tech Stack

- Next.js 14 + TypeScript
- Tailwind CSS
- Lucide React (icons)
- Vercel (hosting)

## Development

```bash
npm install
npm run dev
```

## Data Source

This web interface reads from:
`/Users/Honeybot/.openclaw/workspace/brain/`

## Roadmap

- [x] MVP with browse & search
- [ ] Real markdown rendering
- [ ] Link notes together (wiki-style)
- [ ] Knowledge graph visualization
- [ ] Quick capture for new notes
- [ ] Full-text search with Fuse.js

---

Part of the HoneyBot ecosystem 🤖
