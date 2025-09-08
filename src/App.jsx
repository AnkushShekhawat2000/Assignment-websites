// App.jsx
import React, { useState } from "react";
import Toolbar from "./components/toolbar";
import Canvas from "./components/Canvas";
import Inspector from "./components/Inspector";


export default function App() {
  const [elements, setElements] = useState([]);
  const [selectedId, setSelectedId] = useState(null);


const addElement = (type) => {
  const newEl = {
    id: Date.now(),
    type,
    x: 0,
    y: 0,
    props: { text: type === "text" ? "Hello" : "Click Me" },
    styles: { 
      backgroundColor: "#ffffff",
      color: "#000000",
      fontSize: "16px",
      padding: "5px",
      margin: "0px",
      width: "auto",
      height: "auto",
      fontWeight: "normal"
    },
  };
  setElements([...elements, newEl]);
};


 
  const updateElement = (id, updates) => {
    setElements((els) =>
      els.map((el) => (el.id === id ? { ...el, ...updates } : el))
    );
  };

  const selectedElement = elements.find((el) => el.id === selectedId);

  return (
    <div style={{ display: "flex", width:"100vw", height: "100vh", fontFamily: "Arial" }}>

      <div style={{ width: "20%", borderRight: "1px solid #ddd", padding: "10px" }}>
        <Toolbar addElement={addElement} />
      </div>


      <div style={{ flex: 1, background: "#f9f9f9" }}>
        <Canvas
          elements={elements}
          setSelectedId={setSelectedId}
          updateElement={updateElement}
          selectedId={selectedId}
        />
      </div>

      <div style={{ width: "30%", padding: "5px" }}>
        <Inspector element={selectedElement} updateElement={updateElement} />
      </div>
    </div>
  );
}
