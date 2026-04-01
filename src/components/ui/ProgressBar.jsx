const getColor = (percentage) => {
    if (percentage === 0) return '#F7F6F2';
    if (percentage >= 100) return '#1DDA00';
    return '#FFE07C';
};

const ProgressBar = ({ value, max = 10 }) => {
    const percentage = Math.min((value / max) * 100, 100);

    return (
        <div className="flex-1 h-2 sm:h-3 bg-background rounded-full overflow-hidden border border-[#D9D9D9]">
            <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${percentage}%`, backgroundColor: getColor(percentage) }}
            />
        </div>
    );
};

export default ProgressBar;
