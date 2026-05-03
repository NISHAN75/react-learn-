import { useState } from 'react';
import Mirror from "../../mirror";

  const [color,setColor] = useState('#FF0000');
  console.log(color);
  

  function handleChangeColorPrevnt(){
    setColor('#000')
  }


const redundant = () => {
    return (
        <div>
            
        <Mirror messageColor={color}></Mirror>
        <button onClick={handleChangeColorPrevnt}>Form Child</button>
        </div>
    );
};

export default redundant;