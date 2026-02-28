import { useState } from "react";
import { ReactSketchCanvas } from "react-sketch-canvas";
import { socket, userId } from "./ws";

const App = () => {
  const [strokeColor, setStrokeColor] = useState("red");
  const [strokeWidth, setStrokeWidth] = useState(4);

  const transmitStroke = (data) => {
    const stroke = {
      ...data,
      userId: userId,
    };
    socket.send(JSON.stringify(stroke));
  };

  const handleStroke = (stroke, isEraser) => {
    console.log("Stroke data changed:", stroke);
    transmitStroke(stroke);
  };

  return (
    <div>
      <input
        type="color"
        value={strokeColor}
        onChange={(e) => setStrokeColor(e.target.value)}
      />
      <input
        type="range"
        min="1"
        max="20"
        value={strokeWidth}
        onChange={(e) => setStrokeWidth(Number(e.target.value))}
      />
      <ReactSketchCanvas
        width="100vw"
        height="100vh"
        strokeWidth={strokeWidth}
        strokeColor={strokeColor}
        onStroke={handleStroke}
      />
    </div>
  );
};

export default App;
