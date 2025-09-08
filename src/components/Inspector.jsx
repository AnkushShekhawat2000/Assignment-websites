import React from "react";

export default function Inspector({ element, updateElement }) {
  if (!element) return <div>Select an element to edit</div>;

  const updateProp = (key, value) => {
    updateElement(element.id, { props: { ...element.props, [key]: value } });
  };

  const updateStyle = (key, value) => {
    updateElement(element.id, {
      styles: { ...element.styles, [key]: value },
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      updateProp("src", event.target.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        flexDirection: "column",
        width: "260px",
        padding: "10px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        background: "#f9f9f9",
      }}
    >
      <h3>Inspector</h3>

 
      {(element.type === "text" || element.type === "button") && (
        <label>
          Text:
          <input
            style={{ width: "100%" }}
            type="text"
            value={element.props.text || ""}
            onChange={(e) => updateProp("text", e.target.value)}
          />
        </label>
      )}

      {element.type === "image" && (
        <label>
          Upload Image:
          <input
            style={{ width: "100%" }}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
          />
        </label>
      )}

      <label>
        Font Size:
        <input
          style={{ width: "100%" }}
          type="number"
          value={parseInt(element.styles.fontSize) || 16}
          onChange={(e) => updateStyle("fontSize", e.target.value + "px")}
        />
      </label>

      <label>
        Font Weight:
        <select
          value={element.styles.fontWeight || "normal"}
          onChange={(e) => updateStyle("fontWeight", e.target.value)}
        >
          <option value="normal">Normal</option>
          <option value="bold">Bold</option>
          <option value="lighter">Light</option>
        </select>
      </label>

      <label>
        Color:
        <input
          style={{ width: "100%" }}
          type="color"
          value={element.styles.color || "#000000"}
          onChange={(e) => updateStyle("color", e.target.value)}
        />
      </label>

      <label>
        Padding:
        <input
          style={{ width: "100%" }}
          type="text"
          value={element.styles.padding || "0px"}
          onChange={(e) => updateStyle("padding", e.target.value)}
          placeholder="e.g., 10px or 10px 20px"
        />
      </label>

      <label>
        Margin:
        <input
          style={{ width: "100%" }}
          type="text"
          value={element.styles.margin || "0px"}
          onChange={(e) => updateStyle("margin", e.target.value)}
          placeholder="e.g., 10px or 10px 20px"
        />
      </label>

      <label>
        Width:
        <input
          style={{ width: "100%" }}
          type="text"
          value={element.styles.width || ""}
          onChange={(e) => updateStyle("width", e.target.value)}
          placeholder="e.g., 100px or 50%"
        />
      </label>

      <label>
        Height:
        <input
          style={{ width: "100%" }}
          type="text"
          value={element.styles.height || ""}
          onChange={(e) => updateStyle("height", e.target.value)}
          placeholder="e.g., 50px or auto"
        />
      </label>

      <label>
        Background Color:
        <input
          style={{ width: "100%" }}
          type="color"
          value={element.styles.backgroundColor || "#ffffff"}
          onChange={(e) => updateStyle("backgroundColor", e.target.value)}
        />
      </label>

      <label>
        Border:
        <input
          style={{ width: "100%" }}
          type="text"
          value={element.styles.border || ""}
          onChange={(e) => updateStyle("border", e.target.value)}
          placeholder="e.g., 1px solid black"
        />
      </label>

      <label>
        Border Radius:
        <input
          style={{ width: "100%" }}
          type="text"
          value={element.styles.borderRadius || ""}
          onChange={(e) => updateStyle("borderRadius", e.target.value)}
          placeholder="e.g., 10px or 50%"
        />
      </label>
    </div>
  );
}
