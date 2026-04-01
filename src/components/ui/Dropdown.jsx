import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const Dropdown = ({ value, options, onChange, dot = false, className = '' }) => {
    const [open, setOpen] = useState(false);

    return (
        <div className="relative">
            <button
                onClick={() => setOpen(o => !o)}
                className={`flex items-center justify-between gap-2 w-full border border-gray-200 rounded-lg px-4 py-2.5 text-xs sm:text-sm bg-white hover:bg-gray-50 focus:ring-2 focus:ring-blue-200 focus:border-blue-200 focus:outline-none transition-colors text-gray-700 cursor-pointer ${className}`}
            >
                <span className="flex items-center gap-2">
                    {dot && <span className="w-2.5 h-2.5 rounded-full bg-secondary inline-block" />}
                    {value}
                </span>
                <ChevronDown className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : 'rotate-0'}`} />
            </button>
            <div className={`absolute top-full mt-1 left-0 right-0 z-10 min-w-full bg-white rounded-lg overflow-hidden grid transition-all duration-300 ease-in-out ${open ? 'grid-rows-[1fr] shadow-md' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                    {options.map(opt => (
                        <button
                            key={opt}
                            onClick={() => { onChange(opt); setOpen(false); }}
                            className={`block w-full text-left px-3 sm:px-4 py-2 text-xs sm:text-sm hover:bg-gray-50 cursor-pointer transition-colors ${opt === value ? 'text-primary font-medium' : 'text-gray-700'}`}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dropdown;
