
# Blueprint: Interactive Tarot Card Reading App

## 1. Project Overview

This project is an interactive, web-based tarot card reading application. It provides users with a mystical and engaging experience across all devices. The application is built using modern, framework-less web technologies (HTML, CSS, JavaScript) and emphasizes a high-quality, responsive visual and interactive experience.

## 2. Design and Style Guide

- **Theme:** Deep Static Cosmos. A serene, profound view into a textured, star-filled universe.
- **Color Palette:** Deep space blues and blacks, with subtle gold accents.
- **Typography:** Modern, clean, and readable fonts.
- **Visuals:** A fully responsive layout featuring a static, high-quality grain/noise texture to represent an infinite starfield.

## 3. Core Features & Implementation Plan

### Phase 1-13 (Completed)
- Includes setup, responsive design, UI polishing, and background refinements.

### Phase 14: Full 78-Card Deck Implementation (Current)

To provide a complete and authentic tarot reading experience, this phase will expand the deck from just the 22 Major Arcana to the full 78 cards. This involves adding all 56 Minor Arcana cards.

**Plan:**

1.  **Gather Minor Arcana Data:**
    *   Collect image URLs (Rider-Waite-Smith from Wikimedia Commons) for all 56 cards across the four suits: Wands, Cups, Swords, and Pentacles.
    *   Write concise, meaningful Korean interpretations for each card, covering its core symbolism and relevance to a user's question.

2.  **Update `main.js`:**
    *   Read the existing `main.js` file.
    *   Append the 56 new card objects to the `tarotDeck` array, ensuring correct JSON syntax.
    *   The final array will contain 78 card objects in total (22 Major + 56 Minor Arcana).

---
