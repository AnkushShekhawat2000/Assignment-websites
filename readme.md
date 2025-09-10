# 🚀 Drag & Drop Website Builder – React Prototype



👉 Project Github link -> https://github.com/AnkushShekhawat2000/Assignment-websites


👉 deployed link -> https://amazing-melba-2ad059.netlify.app/


A visual, no-code drag-and-drop interface built using **React**, designed for small business owners with **zero technical background**. Users can easily add, move, and style website elements like text, buttons, images, and boxes — all through an intuitive UI.

---

## 📌 Features

- 🧱 **Drag-and-drop elements**: Move elements freely within the canvas
- 🎨 **Custom Inspector Panel**: Edit text, styles, images, and more
- 🖱️ **Visual live preview**: Real-time updates as users customize
- 📱 **Responsive layout** (partially handled)
- 🧠 **Designed for non-tech users**: Simple UI/UX

---

## 🛠️ Tech Stack

| Tool / Library      | Purpose                                      |
|---------------------|--------------------------------------        |
| **React**                | Component-based UI rendering            |
| **useState/useEffect**   | State management & side effects         |
| **Custom Mouse Events**  | Drag and drop behavior (no library used)|
| **HTML/CSS**             | Styling and layout                      |

---

## 📁 Folder Structure

src/
├── App.jsx # Main layout + state
├── components/
│ ├── Toolbar.jsx # Add elements (Text, Button, Image, Box)
│ ├── Canvas.jsx # Main canvas (drop zone)
│ ├── ElementRenderer.jsx # Renders & moves individual elements
│ └── Inspector.jsx # Form to update properties/styles


## 🧠 Why These Choices?

### 1. **React with useState**
- Simple, fast, and perfect for prototyping
- Easily manage selected elements and dynamic updates

### 2. **Manual Drag-and-Drop (No Library)**
- Full control over element behavior using `mouseDown`, `mouseMove`, and `mouseUp`
- Avoids external library overhead
- Helps learn inner workings of drag logic

### 3. **Component-Based Inspector**
- Modularized to show/hide form inputs based on selected element type
- Uses controlled inputs to instantly update element props/styles

### 4. **Canvas + Absolute Positioning**
- All elements are rendered with `position: absolute`
- Allows free movement inside the canvas
- Keeps drag behavior simple and predictable

### 5. **ElementRenderer**
- Responsible for:
  - Rendering correct element (text/button/image/div)
  - Applying dynamic styles
  - Handling position and selection logic

---

## 🖼️ UI Preview (Screenshots or Demo)

![alt text](image.png)



## 🎬 Video Walkthrough

👉 [Watch the video walkthrough](https://drive.google.com/file/d/1cX-wJBS9HmV-GhxrSYmkD2y_Du3T_Z6j/view?usp=sharing)

demo (missing part video ). https://drive.google.com/file/d/1OG6_AvR_Q4GEwLACJX4wJdAdAE1ac75D/view?usp=drivesdk

👉 Project Github link -> https://github.com/AnkushShekhawat2000/Assignment-websites








## 📦 How to Run

```bash
git clone https://github.com/AnkushShekhawat2000/Assignment-websites
cd drag-drop-builder
npm install
npm run dev # or npm start
🧪 Known Limitations
No save/export functionality yet

No mobile touch drag support

Undo/Redo buttons are placed but not yet implemented

Responsiveness is basic (could use grid/flex enhancements)

💡 Future Improvements
Add template saving & HTML export

Support keyboard accessibility

Add more drag elements (Navbar, Testimonials, etc.)

Integrate grid snapping and alignment guides

Implement full undo/redo history using a stack

📬 Contact
Ankush Shekhawat
📧 Email: [ankush75056@gmail.com]
🔗 GitHub: [https://github.com/AnkushShekhawat2000]
🔗 LinkedIn: [https://www.linkedin.com/in/ankush-shekhawat-939909208] 

✅ Conclusion
This prototype simulates how a real-world, no-code website builder might work. Every element — from drag logic to the inspector panel — has been designed to prioritize ease of use, visual feedback, and scalability.

Thanks for reviewing! 😊

