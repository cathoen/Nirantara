const Loader = ({ loading }) => (
    <div className={`fixed inset-0 z-[2000] flex flex-col items-center justify-center bg-white transition-transform duration-1000 ease-in-out ${!loading ? '-translate-y-full' : 'translate-y-0'}`}>
        <div className="relative w-12 h-12">
            {[...Array(8)].map((_, i) => (
                <span
                    key={i}
                    className="absolute w-2 h-2 bg-primary rounded-full"
                    style={{
                        top: "50%",
                        left: "50%",
                        transform: `rotate(${i * 45}deg) translate(20px)`,
                        animation: "spinFade 1s linear infinite",
                        animationDelay: `${i * 0.1}s`
                    }}
                />
            ))}
        </div>

        <p className="mt-4 text-gray-500 text-sm sm:text-base animate-pulse">
            Memuat konten...
        </p>

        <style>
            {`
                @keyframes spinFade {
                0%, 100% { opacity: 0.3; }
                50% { opacity: 1; }
                }
            `}
        </style>
    </div>
);

export default Loader;
