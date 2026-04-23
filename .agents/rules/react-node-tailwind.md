---
trigger: always_on
---

# Workspace Rules: React, Node.js & Tailwind CSS

## 1. React Frontend Development
- Strictly use functional components and modern React Hooks (`useState`, `useEffect`, etc.). No class components.
- Write plain JavaScript (ES6+). Use `.js` or `.jsx` file extensions. Do NOT generate TypeScript or use TypeScript syntax.
- Maintain small, reusable components. Use React Fragments (`<> </>`) to avoid unnecessary DOM nodes.

## 2. Tailwind CSS & UI Design
- Strictly use Tailwind CSS utility classes for styling. Do not write custom CSS unless absolutely necessary.
- Follow a "mobile-first" responsive design approach using Tailwind breakpoints (`sm:`, `md:`, `lg:`).
- When generating UI components, default to a modern "glassmorphism" aesthetic. Utilize Tailwind classes such as `backdrop-blur-md`, `bg-white/10` (or `bg-black/20`), subtle vibrant background gradients, semi-transparent borders (`border border-white/20`), and smooth hover animations to create professional, glassy textures.
- Group utility classes logically to keep the code readable.

## 3. Node.js & Express Backend
- Build RESTful APIs. Separate route definitions from controller logic.
- Always use `async/await` for database operations and external requests. Avoid raw `.then()` chains.
- Implement proper error handling using `try...catch` blocks.
- Return structured JSON responses for API calls (e.g., `{ success: true/false, data: {...}, message: "..." }`).
- Never hardcode sensitive credentials; always assume they are loaded from `process.env`.