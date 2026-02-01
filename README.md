# 🎨 Interactive Experiments - Project Documentation

## Project Overview

This project contains **three interactive web experiments** built with **HTML, CSS, and JavaScript**. Each experiment demonstrates core web development concepts with a professional brown color palette and fully responsive design.

---

## 📁 Project Structure

```
fulls/
├── index.html                 # Main landing page
├── exp-2-1.html              # Experiment 2.1 - Live Character Counter
├── exp-2-2.html              # Experiment 2.2 - Dynamic Product Filter
├── exp-2-3.html              # Experiment 2.3 - SVG Free Drawing Tool
├── styles/
│   ├── index.css             # Index page styles
│   ├── exp-2-1.css           # Character counter styles
│   ├── exp-2-2.css           # Product filter styles
│   └── exp-2-3.css           # Drawing tool styles
├── scripts/
│   ├── index.js              # Index page functionality
│   ├── exp-2-1.js            # Character counter logic
│   ├── exp-2-2.js            # Product filter logic
│   └── exp-2-3.js            # Drawing tool logic
└── README.md                 # This file
```

---

## 🎯 Experiments Overview

### **Experiment 2.1: Live Character Counter** 📝

**Location:** `exp-2-1.html`

**Description:**
A real-time text analysis tool that counts characters, words, lines, and paragraphs as you type.

**Features:**
- ✏️ Real-time character counting (including/excluding spaces)
- 📊 Word counter with live updates
- 📏 Line counter (tracks line breaks)
- 🔢 Paragraph counter (detects empty lines)
- 🧹 Clear text button with confirmation
- 📋 Copy stats to clipboard functionality

**Technology:**
- HTML: Simple textarea input
- CSS: Grid layout for stat cards, brown color palette
- JavaScript: Event listeners on input, string manipulation with regex

**How to Use:**
1. Open `exp-2-1.html`
2. Type or paste text in the textarea
3. Watch stats update in real-time
4. Click "Clear Text" to reset or "Copy Stats" to copy to clipboard

**Key Code:**
```javascript
// Update on every input event
textInput.addEventListener('input', updateCounter);

// Split by whitespace for word count
const words = text.trim().split(/\s+/).filter(word => word.length > 0);

// Split by double newlines for paragraphs
const paragraphs = text.trim().split(/\n\n+/).filter(para => para.length > 0);
```

---

### **Experiment 2.2: Dynamic Product Filter** 🛍️

**Location:** `exp-2-2.html`

**Description:**
An interactive product catalog with real-time filtering by category, price range, and search term.

**Features:**
- 🔍 Search products by name
- 📂 Filter by category (Electronics, Fashion, Home, Sports)
- 💰 Price range filtering (min/max)
- 📊 Product grid display with emoji icons
- ✨ Real-time filtering on user input
- ↻ Reset filters button
- 📍 Product count display

**Sample Products (12 Total):**
- Electronics: Wireless Headphones, Smart Watch, Bluetooth Speaker
- Fashion: Blue T-Shirt, Running Shoes, Winter Jacket
- Home: Coffee Maker, LED Lamp, Plant Pot
- Sports: Basketball, Yoga Mat, Dumbbell Set

**Technology:**
- HTML: Input fields, checkboxes, product grid
- CSS: Grid layout, card design, brown theme
- JavaScript: Array filter methods, event delegation, real-time DOM updates

**How to Use:**
1. Open `exp-2-2.html`
2. Select categories or enter price range
3. Type in search box to filter products
4. See results update instantly
5. Click "Reset Filters" to clear all

**Key Code:**
```javascript
// Filter products based on multiple criteria
filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
    const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
    return matchesSearch && matchesCategory && matchesPrice;
});
```

---

### **Experiment 2.3: SVG Free Drawing Tool** 🎨

**Location:** `exp-2-3.html`

**Description:**
An interactive freehand drawing tool using SVG paths. Draw smoothly on a canvas with mouse tracking.

**Features:**
- ✏️ Freehand drawing with mouse
- 🖱️ Smooth line rendering with SVG paths
- 🛑 Auto-stops when mouse leaves canvas
- 🎨 Black lines with rounded caps and joins
- 📥 Download drawing as SVG file
- 🗑️ Clear entire canvas with confirmation

**Technology:**
- HTML: SVG canvas element
- CSS: Canvas styling with border and shadow
- JavaScript: Mouse events (mousedown, mousemove, mouseup, mouseleave), SVG path creation and manipulation

**How to Use:**
1. Open `exp-2-3.html`
2. Click and drag on the white canvas to draw
3. Release mouse to stop drawing current line
4. Move mouse outside canvas to auto-stop drawing
5. Click "Download" to save as SVG file
6. Click "Clear All" to erase everything

**Key Code:**
```javascript
// Create path element for drawing
path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
path.setAttribute('stroke', 'black');
path.setAttribute('stroke-linecap', 'round');

// Build path data as user draws
currentPath += ` L ${x} ${y}`;
path.setAttribute('d', currentPath);

// Stop drawing on mouse leave
svg.addEventListener('mouseleave', endDrawing);
```

---

## 🎨 Color Palette

All experiments use a professional brown color scheme:

| Color | Hex Code | Usage |
|-------|----------|-------|
| Primary Brown | #8b6f47 | Buttons, accents |
| Dark Brown | #6b5538 | Headers, text |
| Light Tan | #a0826d | Secondary accents |
| Cream | #f5f1ed | Background cards |
| Beige | #e8dfd5 | Filter sections |
| White | #fff | Canvas, inputs |

---

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No external dependencies required
- All code is vanilla HTML, CSS, and JavaScript

### Installation
1. Download/clone the project
2. Open `index.html` in a web browser
3. Navigate to any experiment using the links

### Running Locally
```bash
# Option 1: Open directly in browser
open index.html

# Option 2: Use local server (Python)
python -m http.server 8000
# Visit http://localhost:8000

# Option 3: Use local server (Node.js)
npx http-server
# Visit http://localhost:8080
```

---

## 📱 Responsive Design

All experiments are fully responsive:
- ✅ Desktop (1200px+)
- ✅ Tablet (600px - 1200px)
- ✅ Mobile (< 600px)

Media queries adjust:
- Grid columns
- Font sizes
- Button layouts
- Canvas dimensions

---

## 🔧 File Separation Benefits

**HTML Files:**
- Clean structure
- Semantic markup
- Easy to maintain

**CSS Files:**
- Organized by component
- Easy to theme
- Reduced file size
- Better performance

**JavaScript Files:**
- Logic separated from markup
- Reusable functions
- Easy to debug
- Better modularity

---

## 💡 Key Concepts Demonstrated

### Experiment 2.1
- String methods and manipulation
- Regular expressions (regex)
- DOM event listeners
- Real-time data processing

### Experiment 2.2
- Array filter methods
- Event delegation
- Dynamic DOM creation
- Search and sort algorithms

### Experiment 2.3
- SVG manipulation
- Mouse event handling
- Coordinate calculations (getBoundingClientRect)
- Path drawing algorithms

---

## 🎓 Learning Resources

### Regular Expressions (Exp 2.1)
```javascript
/\s+/          // Match whitespace
/\n\n+/        // Match double newlines
```

### Array Methods (Exp 2.2)
```javascript
.filter()      // Filter based on condition
.map()         // Transform elements
.includes()    // Check if exists
```

### SVG Paths (Exp 2.3)
```
M x y          // Move to point
L x y          // Line to point
Q x1 y1 x y    // Quadratic curve
C x1 y1 x2 y2 x y  // Cubic curve
```

---

## 🐛 Troubleshooting

**Drawing tool not working?**
- Check that SVG id is "drawing-area"
- Ensure JavaScript file is loading
- Check browser console for errors

**Filters not updating?**
- Verify all input IDs match in HTML/JS
- Check that event listeners are attached
- Clear browser cache

**Text counter not counting?**
- Ensure textarea id is "textInput"
- Check that DOMContentLoaded event fires
- Verify regex patterns are correct

---

## 📈 Potential Enhancements

### Exp 2.1
- Character limit display
- Reading time estimate
- Sentence counter
- Export as text file

### Exp 2.2
- Sorting options (price, name, rating)
- Favorites/wishlist feature
- Product detail modal
- Add to cart functionality

### Exp 2.3
- Color picker for brush
- Brush size control
- Undo/redo functionality
- Shape tools (rectangle, circle)
- Layers system

---

## 📄 License

This project is open source and free to use for educational purposes.

---

## 👨‍💻 Author Notes

All three experiments showcase **modern web development practices**:
- ✅ Separation of concerns (HTML/CSS/JS)
- ✅ Clean, readable code
- ✅ Responsive design
- ✅ Browser compatibility
- ✅ Performance optimized
- ✅ User-friendly interfaces

---

## 🔗 Quick Links

- **Index Page:** [index.html](index.html)
- **Exp 2.1:** [exp-2-1.html](exp-2-1.html) - Character Counter
- **Exp 2.2:** [exp-2-2.html](exp-2-2.html) - Product Filter
- **Exp 2.3:** [exp-2-3.html](exp-2-3.html) - Drawing Tool

---

**Created:** February 2026  
**Version:** 1.0  
**Status:** Complete & Tested ✅
