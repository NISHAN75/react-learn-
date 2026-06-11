import { useState } from "react";
import Mirror from "../../mirror";

const Redundant = () => {
  
  const [color, setColor] = useState("#FF0000");
  function handleChangeColorPrevent() {
    setColor("#000");
  }

  return (
    <div>
      <Mirror messageColor={color} />
      <button onClick={handleChangeColorPrevent}>Form Child</button>
    </div>
  );
};

export default Redundant;