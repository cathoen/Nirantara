const Tabs = ({ tabs, active, onChange }) => (
    <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
        {tabs.map((t, i) => (
            <button
                key={t.id}
                onClick={() => onChange(t.id)}
                className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg border text-xs sm:text-sm font-medium cursor-pointer transition-colors
                    ${active === t.id ? 'border-primary text-primary bg-[#F0F3F9]' : 'border-gray-200 text-gray-500 bg-white hover:bg-gray-50'}`}
            >
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0
                    ${active === t.id ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'}`}>
                    {i + 1}
                </span>
                {t.label}
            </button>
        ))}
    </div>
);

export default Tabs;
