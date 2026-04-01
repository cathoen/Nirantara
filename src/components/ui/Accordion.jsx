import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const Accordion = ({ title, badge, children, defaultOpen = true }) => {
    const [open, setOpen] = useState(defaultOpen);

    return (
        <div className="bg-white rounded-xl border border-gray-200 w-full overflow-hidden">
            <button
                onClick={() => setOpen(o => !o)}
                className="w-full flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 cursor-pointer"
            >
                <span className="text-start text-base sm:text-lg font-semibold text-gray-800">{title}</span>
                <div className="flex items-center gap-2 sm:gap-3 text-gray-500 text-xs sm:text-sm">
                    {badge && <span>{badge}</span>}
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${open ? 'rotate-180' : 'rotate-0'}`} />
                </div>
            </button>
            <div className={`grid transition-all duration-300 ease-in-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                    <div className="border-t border-gray-100">{children}</div>
                </div>
            </div>
        </div>
    );
};

export default Accordion;
