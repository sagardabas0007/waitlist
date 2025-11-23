import React from "react";
import { Button } from "@/components/ui/button";

const join = () => {
  return (
    <div>
      {/* this is for windows view */}
      <div className="hidden sm:block">
        <div className="font-(family-name:--font-martian-mono) text-3xl font-semibold text-white my-5">
          Instant Onchain <br /> Creation Engine
        </div>
        <div className="font-(family-name:--font-martian-mono) text-sm font-extralight text-white">
          Turn simple prompts into fully
          <br /> deployed onchain products on
          <br /> Avalanche - contracts, frontends,
          <br /> APIs, everything
        </div>
        <div className="mt-5">
          <Button className="bg-linear-to-r from-white to-[#8A0303] rounded-2xl px-8">
            Join waitlist
          </Button>
        </div>
      </div>

      {/* this is for mobile view */}
      <div className="sm:hidden flex flex-col justify-center items-center">
        <div className="font-(family-name:--font-martian-mono) text-3xl font-semibold text-white my-5">
          Instant Onchain <br /> Creation Engine
        </div>
        <div className="font-(family-name:--font-martian-mono) text-sm font-extralight text-white">
          Turn simple prompts into fully
          <br /> deployed onchain products on
          <br /> Avalanche - contracts, frontends,
          <br /> APIs, everything
        </div>
        <div className="mt-10">
          <Button className="bg-linear-to-r from-white to-[#8A0303] rounded-2xl px-8">
            Join waitlist
          </Button>
        </div>
      </div>
    </div>
  );
};

export default join;
