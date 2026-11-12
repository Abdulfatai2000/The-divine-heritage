# THE DIVINE HERITAGE — Design Migration Plan

## 1. Overview & Context

- **Target Codebase**: THE DIVINE HERITAGE (Next.js 15 App Router, React 19, TypeScript, Tailwind CSS).
- **Design Reference**: Lovable reference application (`The-divine-heritage-lovable-reference/app-builder-assistant-main`).
- **Baseline Commit**: `c23a455cb03865d67921e0f2c6bee1dd6223e18f` (Phase 2 Public Website & Brand Showcase).
- **Primary Directive**: Replicate the exact visual identity, typography, color tokens, layout hierarchy, and user experience from the Lovable reference inside our Next.js architecture while strictly preserving our backend readiness, content models, and engineering discipline.

---

## 2. Design System Mapping

| Dimension | Lovable Reference | THE DIVINE HERITAGE Next.js Migration |
| :--- | :--- | :--- |
| **Display Font** | Cormorant Garamond (`--font-serif: "Cormorant Garamond", Georgia, serif`) | Cormorant Garamond with Georgia serif fallback |
| **Body Font** | Manrope (`--font-sans: "Manrope", system-ui, sans-serif`) | Manrope with system sans-serif fallback |
| **Background Color** | Warm Cream `oklch(0.975 0.012 85)` (`#FAF7F2`) | `--background: #FAF7F2;` |
| **Foreground / Ink** | Deep Slate/Navy `oklch(0.22 0.045 260)` / `oklch(0.20 0.055 262)` (`#101726`) | `--foreground: #101726;` / `--ink: #0D131F;` |
| **Primary Accent** | Muted Gold `oklch(0.72 0.11 78)` (`#C59A47`) | `--gold: #C59A47;` / `--accent: #C59A47;` |
| **Soft Gold** | Light Gold `oklch(0.85 0.07 82)` (`#E7D4AA`) | `--gold-soft: #E7D4AA;` |
| **Border Tone** | Subtle warm border `oklch(0.86 0.025 80)` (`#E2DCCF`) | `--border: #E2DCCF;` |
| **Book Shadow** | `18px 24px 40px -18px oklch(...)` | `--shadow-book: 18px 24px 40px -18px rgba(16,23,38,0.45), 2px 2px 0 rgba(16,23,38,0.15);` |
| **Eyebrow Style** | `0.7rem`, `0.28em` tracking, uppercase, font-sans, gold | `.eyebrow` utility class |
| **Motion** | Restrained `.rise` keyframe animation (0.9s cubic-bezier) | `@keyframes rise` in global styles |

---

## 3. Public Route Migration Scope

1. **Header & Navigation**: Sticky blur header, `The Divine Heritage` brand with italic gold emblem, desktop links, shopping bag icon with badge, and full-screen ink mobile navigation overlay.
2. **Footer**: 3-column ink footer with brand narrative, explore links, and contact/legal directory.
3. **Homepage (`/`)**: Asymmetric hero with portrait card and gold offset border, dark publications spotlight, centered vision quote, creative portfolio grid, and contact CTA banner.
4. **About (`/about`)**: Editorial layout with portrait, narrative story, and 4 numbered values cards (`01 Purpose`, `02 Excellence`, `03 Faith`, `04 Legacy`).
5. **Books (`/books` & `/books/[slug]`)**: Library showcase with category filtering, book covers with shadows, book detail page with format options and related recommendations.
6. **Store (`/store`)**: Seamless catalogue matching the editorial design with category filtering.
7. **Portfolio (`/portfolio` & `/portfolio/[slug]`)**: Creative work showcase with category filters, aspect-[4/5] cards, and case studies.
8. **Achievements (`/achievements`)**: Honours archive preserving institutional integrity.
9. **Writing (`/writing` & `/writing/[slug]`)**: Editorial discourse index and long-form reading layout.
10. **Contact (`/contact`)**: 3-column contact directory and streamlined enquiry form.
11. **Policies (`/policies`)**: Polished governance documentation.
