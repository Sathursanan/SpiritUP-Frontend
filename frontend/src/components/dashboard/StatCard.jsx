const StatCard = ({ title, count }) => (
  <div className="bg-dark-800 p-6 rounded-xl border border-dark-700 shadow-lg">
    <h3 className="text-slate-400 text-sm uppercase tracking-wide">{title}</h3>
    <p className="text-3xl font-bold text-white mt-2">{count}</p>
  </div>
);

export default StatCard;
