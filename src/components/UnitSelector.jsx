const UnitSelector = ({ title, value, options, onChange }) => {
  return (
    <div className="mb-6">
      <label className="text-xs font-semibold text-slate-400">
        {title}
      </label>

      <div className="flex bg-slate-950 rounded-xl p-1 mt-3">
        {options.map((unit) => (
          <button
            key={unit}
            onClick={() => onChange(unit)}
            className={`flex-1 py-2 rounded-lg text-sm transition ${
              value === unit
                ? "bg-slate-600 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {unit}
          </button>
        ))}
      </div>
    </div>
  );
};

export default UnitSelector;