import ReviewFunction from "./reviewFunction";

export const ClearSigningIcon = () => (
  <svg
    width="45"
    height="39"
    viewBox="0 0 45 39"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0 27.9261V39H16.9264V36.5441H2.46622V27.9261H0ZM42.5338 27.9261V36.5441H28.0736V38.9994H45V27.9261H42.5338ZM16.951 11.0739V27.9255H28.0736V25.7108H19.4172V11.0739H16.951ZM0 0V11.0739H2.46622V2.45531H16.9264V0H0ZM28.0736 0V2.45531H42.5338V11.0739H45V0H28.0736Z"
      fill="url(#paint0_linear_2696_3983)"
    />
    <defs>
      <linearGradient
        id="paint0_linear_2696_3983"
        x1="22.5"
        y1="0"
        x2="22.5"
        y2="39"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopOpacity="0.7" />
        <stop offset="1" />
      </linearGradient>
    </defs>
  </svg>
);

const Hackathon = () => {
  return (
    <div className="container mx-auto flex max-w-2xl flex-col justify-center p-4 lg:min-w-[1280px]">
      <div className="mt-14 flex items-center gap-2">
        <ClearSigningIcon />
        <div className="text-4xl font-bold">Clear Signing</div>
      </div>
      <div className="mx-auto">
        <ReviewFunction />
      </div>
    </div>
  );
};

export default Hackathon;
