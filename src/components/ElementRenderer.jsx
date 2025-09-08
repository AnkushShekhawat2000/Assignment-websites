

import React, { useState, useEffect } from "react";

export default function ElementRenderer({ element, setSelectedId, updateElement }) {
  const [dragging, setDragging] = useState(false);
  const [pos, setPos] = useState({ x: element.x, y: element.y });

  const handleMouseDown = (e) => {
    setDragging(true);
    setSelectedId(element.id);
    e.stopPropagation();
  };

  const handleMouseMove = (e) => {
    if (!dragging) return;
    const newX = pos.x + e.movementX;
    const newY = pos.y + e.movementY;
    setPos({ x: newX, y: newY });
    updateElement(element.id, { x: newX, y: newY });
  };

  const handleMouseUp = () => setDragging(false);

  useEffect(() => {
    if (dragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    } else {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [dragging, pos]);

  const wrapperStyles = {
    position: "absolute",
    top: pos.y,
    left: pos.x,
    cursor: "move",
    margin: element.styles.margin || "0px",
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  return (
    <div onMouseDown={handleMouseDown} style={wrapperStyles}>

      {element.type === "text" && (
        <span style={element.styles}>{element.props.text}</span>
      )}

   
      {element.type === "button" && (
        <button style={element.styles}>{element.props.text}</button>
      )}


      {element.type === "image" && (
        <img
          src={element.props.src}
          alt="element"
          style={{
            ...element.styles,
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
          }}
        />
      )}

      {element.type === "div" && (
        <div style={{ width: "100%", height: "100%", backgroundColor:"red", ...element.styles }} />
      )}
    </div>
  );
}
