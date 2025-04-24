"use client";

/* eslint-disable @next/next/no-img-element */
import { Button } from "~/components/ui/button";
import confettiAnimation from "./confetti.json";
import dynamic from "next/dynamic";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

const HackathonWinInside = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <img
        src="/laurent.png"
        alt="laurent"
        className="h-56 w-56 animate-bounce"
      />
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Lottie animationData={confettiAnimation} loop />
      </div>
      <h1 className="text-2xl font-bold">Operation successfully validated</h1>
      <Button size="lg" className="h-16 rounded-full">
        See other operations
      </Button>
    </div>
  );
};

export default HackathonWinInside;
