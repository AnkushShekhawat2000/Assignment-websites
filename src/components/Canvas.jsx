import React from "react";
import ElementRenderer from "./ElementRenderer";

export default function Canvas({ elements, setSelectedId, updateElement, selectedId }) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        border: "2px dashed #aaa",
      }}
    >
      {elements.map((el) => (
        <ElementRenderer
          key={el.id}
          element={{ ...el, selected: el.id === selectedId }}
          setSelectedId={setSelectedId}
          updateElement={updateElement}
        />
      ))}
    </div>
  );
}

