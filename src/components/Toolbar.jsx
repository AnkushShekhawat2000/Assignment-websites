
import React from "react";

export default function Toolbar({ addElement, undo, redo, canUndo, canRedo }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
      <h3>Toolbar</h3>
      <button onClick={() => addElement("text")}>Add Text</button>
      <button onClick={() => addElement("button")}>Add Button</button>
      <button onClick={() => addElement("image")}>Add Image</button>
      <button onClick={() => addElement("div")}>Add Box</button>
      <hr />
      <button onClick={undo} disabled={!canUndo}>Undo</button>
      <button onClick={redo} disabled={!canRedo}>Redo</button>
    </div>
  );
}

