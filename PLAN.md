Here’s a fully structured, detailed prompt plan you can use to build, refine, or generate your Flashcard Study App with any AI system.
This is not code — it’s a prompt blueprint that tells the AI exactly what to produce, how to structure it, and what constraints to follow.

🎯 Flashcard Study App — Master Prompt Plan
1. Project Identity
Define the app clearly so the AI knows the scope.

App Name: FlashForge (or any name you choose)

Core Purpose: A browser‑based flashcard study tool with creation, flipping, navigation, scoring, and localStorage persistence.

Tech Stack: HTML, CSS, Vanilla JavaScript only.

Design Goal: Clean, modern UI with 3D flip animations and intuitive controls.

🧱 2. Required Features (Explicit List)
Each item is a Guided Link so you can expand any part later:

Flashcard Creation — question input, answer input, add button

Flashcard Rendering — show one card at a time

Flip Animation — 3D rotateY with smooth transitions

Navigation Controls — next, previous, wrap-around

Progress Counter — “Card X of Y”

LocalStorage Saving — persist flashcards

LocalStorage Loading — load on startup

Data Structure — array of objects

Event Listeners — add, flip, next, prev

Responsive Layout — mobile-friendly

🧩 3. Prompt Structure (What the AI should output)
Tell the AI to produce four sections:

A. HTML Output
Full HTML file

Includes:

Creator section

Flashcard container

Front/back faces

Controls

Score display

B. CSS Output
Modern 3D flip animation

Centered layout

Styled buttons

Smooth transitions

Mobile responsiveness

C. JavaScript Output
Flashcards array

addCard()

renderCard()

flipCard()

nextCard() / prevCard()

saveToLocalStorage()

loadFromLocalStorage()

Event listeners

D. Explanation Section
How each function works

Why localStorage is used

How flip animation works

How navigation wraps around

🧠 4. Constraints to Give the AI
Must use vanilla JS only

Must not use frameworks

Must not use external libraries

Must keep code readable

Must comment all JS functions

Must ensure flip animation is smooth

Must ensure localStorage never crashes

Must ensure UI works on mobile

📦 5. Output Format Requirements
Tell the AI:

Provide three separate code blocks labeled:

index.html

style.css

script.js

Provide one explanation block after the code

No filler text

No repeated explanations

No unnecessary commentary

🚀 6. Final Prompt Template (Copy/Paste)
You can use this exact template:

PROMPT:  
Generate a complete Flashcard Study App using HTML, CSS, and vanilla JavaScript.
Follow these requirements exactly:

HTML:

Include a flashcard creator section with question input, answer input, and an “Add Card” button.

Include a flashcard display area with a front and back side.

Include flip, next, and previous buttons.

Include a score counter.

CSS:

Implement a modern 3D flip animation using perspective, transform-style, and rotateY.

Style front/back faces with backface-visibility: hidden.

Add a .flipped class that rotates the card 180 degrees.

Make layout centered and responsive.

JavaScript:

Use an array of objects: { question: "", answer: "" }.

Implement addCard(), renderCard(), flipCard(), nextCard(), prevCard().

Implement saveToLocalStorage() and loadFromLocalStorage().

Add event listeners for all buttons.

Ensure navigation wraps around.

Output Format:

Provide three code blocks: index.html, style.css, script.js.

Then provide one explanation section.

Do not include filler text.
Do not use frameworks.
Do not skip any required features.