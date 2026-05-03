import { useState } from 'react';

const Mirror = ({ messageColor }) => { 
    console.log(messageColor);
    
    const [color,setColor] = useState(messageColor);
    console.log(color);

    function handleChangeColor(){
        setColor('#000')
    }
    return (
        <div>
            <p style={{color}}>
                lorem text lorem text lorem text lorem text lorem text
            </p>

            <button onClick={handleChangeColor}>Form Child</button>
            
        </div>
    );
};

export default Mirror;