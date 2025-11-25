import React, { memo } from "react";
import { Button } from "@/components/ui/button";

const Join = memo(() => {
  return (
    <div>
      {/* Desktop view */}
      <div className="hidden sm:block">
        <div className="font-(family-name:--font-martian-mono) text-xl md:text-xl lg:text-3xl font-semibold text-white mb-6 leading-tight">
          Instant Onchain
          <br />
          Creation Engine
        </div>
        <div className="font-(family-name:--font-martian-mono) text-sm md:text-sm lg:text-base font-light text-white mb-8 leading-relaxed">
          Turn simple prompts into fully
          <br />
          deployed onchain products on
          <br />
          Avalanche - contracts, frontends,
          <br />
          APIs, everything
        </div>
        <div>
          <Button className="bg-linear-to-r from-white to-[#8A0303] text-black font-semibold rounded-full px-10 py-6 text-base hover:opacity-90 transition-opacity cursor-pointer">
            Join the Waitlist
          </Button>
        </div>
      </div>

      {/* Mobile view */}
      <div className="sm:hidden flex flex-col justify-center items-center">
        <div className="font-(family-name:--font-martian-mono) text-3xl font-semibold text-white">
          Instant Onchain <br /> Creation Engine
        </div>
        <div className="font-(family-name:--font-martian-mono) text-sm font-extralight text-white">
          Turn simple prompts into fully
          <br /> deployed onchain products on
          <br /> Avalanche - contracts, frontends,
          <br /> APIs, everything
        </div>
        <div className="py-5">
          <Button className="bg-linear-to-r from-white to-[#8A0303] text-black rounded-2xl px-8">
            Join waitlist
          </Button>
        </div>
      </div>
    </div>
  );
});

Join.displayName = 'Join';

export default Join;