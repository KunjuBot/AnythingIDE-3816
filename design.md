# Anything IDE - Design System

## Theme: Dark IDE / Vibe Coding
Inspired by VS Code, GitHub Dark, and modern dev tools. Neon accents on deep dark backgrounds.

## Colors
- **Background:** #0d1117
- **Surface/Sidebar:** #161b22 
- **Card:** #1c2333 with 1px border rgba(255,255,255,0.06)
- **Elevated:** #21293a
- **Primary Accent:** #00d4ff (Electric Cyan)
- **Secondary Accent:** #39ff14 (Lime Green)
- **Warning:** #fbbf24
- **Danger:** #ef4444
- **Text Primary:** #e6edf3
- **Text Secondary:** #8b949e
- **Text Muted:** #484f58

## Typography
- **Code/Monospace:** JetBrains Mono
- **UI/Body:** Poppins
- **Headings:** Poppins 600-700
- **Body:** Poppins 400
- **Code:** JetBrains Mono 400

## Spacing
- Page padding: 24px
- Card padding: 20px
- Gap between cards: 16px
- Sidebar width: 240px (collapsed: 64px)

## Components
- **Cards:** bg-[#1c2333] rounded-xl border border-white/6 p-5
- **Buttons Primary:** bg-cyan-500 hover:bg-cyan-400 text-black font-medium rounded-lg
- **Buttons Secondary:** bg-white/5 hover:bg-white/10 text-white rounded-lg border border-white/10
- **Inputs:** bg-[#0d1117] border border-white/10 rounded-lg text-white placeholder:text-[#484f58]
- **Sidebar Items:** px-3 py-2 rounded-lg hover:bg-white/5 text-[#8b949e] active:text-cyan-400 active:bg-cyan-400/10

## Motion
- Page transitions: fade-in 200ms
- Card hover: subtle translate-y(-2px) + shadow
- Sidebar: width transition 200ms ease

## Iconography
- lucide-react throughout
- 20px default size
- Match text-secondary color, accent on active
