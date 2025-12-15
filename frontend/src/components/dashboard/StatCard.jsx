// const StatCard = ({ title, count }) => (
//   <div className="bg-dark-800 p-6 rounded-xl border border-dark-700 shadow-lg">
//     <h3 className="text-slate-400 text-sm uppercase tracking-wide">{title}</h3>
//     <p className="text-3xl font-bold text-white mt-2">{count}</p>
//   </div>
// );

// export default StatCard;


// components/dashboard/StatCard.jsx
const StatCard = ({ title, count, icon }) => {
  return (
    <div className="bg-dark-800 p-6 rounded-xl border border-dark-700 shadow-lg hover:border-primary-500/50 transition-colors">
      <div className="flex justify-between items-start">
        <div>
          <h4 className="text-slate-400 text-sm font-medium mb-1">{title}</h4>
          <span className="text-2xl font-bold text-white">{count}</span>
        </div>
        {icon && <div className="p-2 bg-dark-700 rounded-lg">{icon}</div>}
      </div>
    </div>
  );
};
export default StatCard;