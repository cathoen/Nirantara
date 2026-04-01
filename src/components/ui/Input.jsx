const Input = ({ className = '', error, ...props }) => (
    <div className="w-full">
        <input
            className={`w-full border rounded-lg px-4 py-2.5 text-sm bg-white focus:ring-2 focus:outline-none transition-colors ${error ? 'border-red-400 focus:ring-red-200 focus:border-red-400' : 'border-gray-200 focus:ring-blue-200 focus:border-blue-200'} ${className}`}
            {...props}
        />
        {error && (
            <p className="flex items-center gap-1 mt-1 text-xs text-red-500 px-1 animate-[fadeIn_0.15s_ease-out]">
                <svg className="w-3 h-3 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {error}
            </p>
        )}
    </div>
);

export default Input;
