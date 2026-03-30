# Project Context

This is a client website project. I will provide a reference website screenshot to extract and follow the design — layout, components, fonts, colors, spacing, effects — then recreate it as a brand new website for my client using their own content, logo, images, and name.

---

# My Role

I am **Shoikot Sazzad**, owner of **Right Click** agency. I build websites for small business clients. I prefer clean code, clear steps, and no unnecessary jargon.

---

# Tech Stack

- **React.jsx** — Component structure
- **Tailwind CSS** — All styling (no plain CSS unless absolutely necessary)
- **Framer Motion** — Animations and transitions if present in reference

---

# How This Works

1. I provide a **reference website screenshot** — this is only for design inspiration
2. Claude extracts the design system from it: layout, colors, fonts, spacing, components, effects
3. I provide my **client's content** — name, logo, menu, about, contact, images (in `public/`), text, and new sections
4. Claude builds the new website following the extracted design but with 100% client content
5. I give feedback → Claude fixes only what I flag

---

# Comparison & Refinement Loop

After building each section or full page:

1. **Screenshot** the rendered output
2. **Compare** against the reference screenshot — check for mismatches in:
   - Spacing and padding
   - Font sizes, weights, and line heights
   - Colors (exact hex values)
   - Alignment and positioning
   - Border radius, shadows, and effects
   - Image and icon sizing
3. **Fix** every mismatch found
4. **Re-screenshot** and compare again
5. **Repeat** until the design is within ~2–3px of the reference everywhere

Do NOT stop after one pass. Always do at least 2 comparison rounds. Only stop when I say so or when no visible differences remain.

---

# Rules

- **Never copy content** from the reference website — only extract the visual design
- Match the reference design closely: layout structure, color palette, font sizes, spacing, border radius, shadows, animations
- Use client-provided images from the `public/` folder
- Show your plan before writing any code
- Keep components small and reusable
- Write clean, readable, well-commented code
- Use Tailwind for all styling
- Ask clarifying questions if anything about the design or content is unclear
- After building a section, briefly describe what design decisions you made and why

---

# Project Structure
```
/
├── public/
│   └── images/          — Client-provided images, logo, icons
│
├── src/
│   ├── components/      — Reusable UI components (Navbar, Button, Card, etc.)
│   ├── sections/        — Full page sections (Hero, About, Services, etc.)
│   ├── constants/       — Text content, nav links, service data
│   ├── hooks/           — Custom React hooks if needed
│   └── App.jsx          — Root component
```