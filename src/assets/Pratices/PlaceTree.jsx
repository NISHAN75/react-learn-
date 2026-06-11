
const PlaceTree = ({id,placesById,onCompelted}) => {

    const place = placesById[id];
    const childIds = place.childIds
    
    return (
        <li className="pl-5">
            <h2 className="text-4xl text-black py-1">{place.title}</h2>
            <button onClick={onCompelted}>Complete</button>
            {
                childIds.length > 0 && (
                    <ol className="bg-amber-300 my-3">
                        {
                            childIds.map(id => <PlaceTree key={id} id={id} placesById={placesById} onCompelted={onCompelted}></PlaceTree>)
                        }
                    </ol>
                )
            }
        </li>
    );
};

export default PlaceTree;