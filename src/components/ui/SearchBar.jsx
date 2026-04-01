import { Search } from 'lucide-react';

const SearchBar = ({ value = '', onChange, placeholder = 'Cari...', className = '' }) => (
    <div className={`flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 bg-white ${className}`}>
        <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
        <input
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="text-xs sm:text-sm outline-none w-full text-gray-700 placeholder-gray-400"
        />
    </div>
);

export default SearchBar;