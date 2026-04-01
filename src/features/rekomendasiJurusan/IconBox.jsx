const IconBox = ({ jurusan, size = 22 }) => {
    const Icon = jurusan.icon;
    return (
        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: jurusan.iconBg, color: jurusan.iconColor }}>
            <Icon size={size} />
        </div>
    );
};

export default IconBox;
