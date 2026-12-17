# Assignment 5 - React Product Dashboard

Student: Muhammed Avni Talay
Student ID: 240408022

## File Organization

- index.html: main html entry file for Vite
- package.json: project dependencies and scripts
- src/main.jsx: renders the App component inside the root element
- src/App.jsx: root component with showProducts and name state, controlled input, toggle button and conditional rendering
- src/components/ProductList.jsx: holds the static product array and renders Product components with map
- src/components/Product.jsx: displays one product title and price wrapped inside Card
- src/components/Card.jsx: reusable layout wrapper using the children prop
- README.md: short notes about files and challenges

## How to Run

1. Run npm install
2. Run npm run dev
3. Open the localhost link shown in the terminal

## Challenges Faced

- Setting up the Vite folder layout and keeping the relative import paths right inside src/components.
- Making the name input a controlled input with value and onChange instead of reading the input directly.
- Using product.id as a unique key in map instead of the array index.
- Keeping Card generic with the children prop so it only handles border, padding and margin without knowing what is inside.