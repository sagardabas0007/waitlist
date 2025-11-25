import Model from "./Components/3d-model/Model";
import Join from "./Components/join_waitlist/Join";
import Navbar from "./Components/Navbar/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-[#080808] via-[#220707] to-[#560505] overflow-hidden">
      {/* Desktop & Tablet view (sm and above) */}
      <div className="hidden sm:block relative">
        {/* Logo in top-left */}
        <div className="absolute top-6 left-6 md:top-8 md:left-8 lg:top-10 lg:left-10 flex items-center gap-2 md:gap-3 z-10">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-white"></div>
          <span className="text-white text-lg md:text-xl font-semibold">XYZ</span>
        </div>

        {/* Vertical dividers */}
        <div className="absolute left-[70%] lg:top-[80%] sm:top-[85%]  h-screen w-0.5 bg-white/15"></div>
        <div className="absolute left-[70%] lg:bottom-[70%] sm:bottom-[80%] h-screen w-0.5 bg-white/15"></div>

        <div className="flex h-screen">
          {/* Left side - 3D Model */}
          <div className="w-[55%] md:w-[58%] lg:w-[60%] flex items-center justify-center">
            <Model />
          </div>

          {/* Right side - Navigation and Content */}
          <div className="w-[45%] md:w-[42%] lg:w-[40%] flex flex-col justify-between py-8 md:py-10 lg:py-16 px-4 md:px-8 lg:px-12 xl:px-16">
            <Navbar />
          </div>
        </div>
      </div>

      {/* Mobile view */}
      <div className="sm:hidden">
        <Navbar />
        <Model />
        <Join />
      </div>
    </div>
  );
}