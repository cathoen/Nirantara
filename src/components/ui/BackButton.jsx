import { ArrowLeft } from "lucide-react";

const BackButton = ({ onClick }) => {
  return (
    <button onClick={onClick} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 cursor-pointer">
      <ArrowLeft className="w-4 h-4" /> Kembali
    </button>
  );
};

export default BackButton;