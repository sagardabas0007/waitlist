import Model from "./Components/3d-model/Model";
import Join from "./Components/join_waitlist/Join";
import Navbar from "./Components/Navbar/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-[#080808] via-[#220707] to-[#560505]">
      {/* this is for the windows */}
      <div className="hidden sm:block">
        {/* <Model /> */}
        <Navbar/>
      </div>

      {/* this is for the mobile view */}
      <div className="sm:hidden">
        <Navbar />
        <Model />
        <Join/>
      </div>
      
    </div>
  );
}
