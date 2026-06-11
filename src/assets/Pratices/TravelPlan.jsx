import { useState } from "react";
import { initialTravelPlan } from "../data/place-normalization";
import PlaceTree from "./PlaceTree";


const TravelPlan = () => {

    const [plan,setPlan] =useState(initialTravelPlan);
     
    const root=plan[0];
    const planetIds = root.childIds;

    const handleComplete = () => {
        console.log("is working");
        
    }

    return (
        <div className="max-w-2xl mx-auto">
            <h2 className="text-5xl text-black py-4">Place to Visit</h2>
            <ol>
                {
                    planetIds.map(placeId => <PlaceTree key={placeId} id={placeId} placesById={plan} onCompelted={handleComplete} />)
                }
            </ol>
        </div>
    );
};

export default TravelPlan;