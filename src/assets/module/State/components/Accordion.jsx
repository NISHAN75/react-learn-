import { useState } from "react";
import Panel from "./Panel";

export default function Accordion() {
    const[activeIndex,setActiveIndex] = useState(0);

    const handleActive = (index) => {
        setActiveIndex(index);
    }
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
      <h2 className="text-4xl font-bold text-gray-800 mb-8">
        Almaty, Kazakhstan
      </h2>

      <Panel title="Paid Courses" isActive={activeIndex === 0 && true} onActive={() => handleActive(0)}>
        lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci facere ipsam veritatis! Tempora iste voluptates corrupti cupiditate, earum totam voluptatem ratione perspiciatis.
      </Panel>
      <Panel title="Free Courses" isActive={activeIndex === 1 && true} onActive={() => handleActive(1)}>
        lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci facere ipsam veritatis! Tempora iste voluptates corrupti cupiditate, earum totam voluptatem ratione perspiciatis.
      </Panel>
    </div>
  );
}