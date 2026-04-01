import logo from "../assets/images/logo-color.png";
import { useNavigate, Link } from "react-router-dom";

const OnboardingLayout = ({ children }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background p-6 sm:p-10 lg:px-16 lg:py-14 w-full">
      
      <div className="flex justify-between mb-6 md:mb-10 lg:mb-14 w-full items-center">
        <Link to="/"><img src={logo} alt="Nirantara" className="w-32" /></Link>

        <p
          onClick={() => navigate("/profile")}
          className="text-[#757575] cursor-pointer text-sm sm:text-base"
        >
          Lewati dulu
        </p>
      </div>

      
        {children}
    </div>
  );
};

export default OnboardingLayout;