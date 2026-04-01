const statusStyles = {
  selesai: {
    color: "bg-[#1DDA00]",
    text: "Selesai",
  },
  progress: {
    color: "bg-[#F9DC00]",
    text: "Progress",
  },
  belum: {
    color: "bg-[#E20303]",
    text: "Belum",
  },
};

const ProcessDashboard = ({ items = [] }) => {
  return (
    <div className="w-full bg-white rounded-xl p-6 md:p-8 h-full">
      <h2 className="font-semibold text-lg sm:text-xl text-gray-800">
        Jejak Proses
      </h2>

      <div className="border-b border-[#9D9D9D] my-4"></div>

      <div className="flex flex-col gap-5">
        {items.map((item, index) => {
          const status = statusStyles[item.status];

          return (
            <div
              key={index}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-2 sm:gap-4">
                <span
                  className={`w-3 h-3 sm:w-5 sm:h-5 rounded-full ${status.color}`}
                ></span>

                <p className="text-sm md:text-base text-[#212121]">
                  {item.title}
                </p>
              </div>

              <p className="text-sm md:text-base text-[#9D9D9D]">
                {status.text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProcessDashboard;