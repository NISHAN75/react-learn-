
const Panel = ({ title, children,isActive,onActive }) => {
  return (
    <section className="max-w-xl p-6 mx-auto bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 mb-4">
      <h3 className="text-2xl font-bold text-gray-800 mb-3">
        {title}
      </h3>
      {
        isActive ? <p className="text-gray-600 leading-relaxed mb-5">
        {children}
      </p> : <button className="px-5 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-300 cursor-pointer" onClick={onActive}>
        Show Details
      </button>
      }

    

    </section>
  );
};

export default Panel;