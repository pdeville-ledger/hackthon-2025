import HackathonWinInside from "./hackaton-win";
import { ClearSigningIcon } from "../hackathon/page";

const HackathonWin = () => {
  return (
    <div className="container mx-auto flex max-w-2xl flex-col justify-center p-4 lg:min-w-[1280px]">
      <div className="mt-14 flex items-center gap-2">
        <ClearSigningIcon />
        <div className="text-4xl font-bold">Clear Signing</div>
      </div>
      <div className="mx-auto mt-52">
        <HackathonWinInside />
      </div>
    </div>
  );
};

export default HackathonWin;
