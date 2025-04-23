import { cn } from "~/lib/utils";
import { Device } from "./device";
import { type DisplayItem } from "~/shared/getScreensForOperation";

export const ReviewScreen = ({ screen }: { screen: DisplayItem[] }) => {
  return (
    <div className={cn("flex flex-col items-start")}>
      {screen
        .filter((t) => t)
        .map(({ label, displayValue, isActive }, index) => (
          <div
            key={`${label}-field-${index}`}
            className={cn(
              "w-full px-4 py-2 text-black/30 hover:bg-black/10",
              isActive && "text-black",
            )}
          >
            <Device.ContentText>
              <span>{label}</span>
            </Device.ContentText>
            <Device.HeadingText>{displayValue}</Device.HeadingText>
          </div>
        ))}
    </div>
  );
};
