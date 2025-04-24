import { type OperationFormType } from "~/app/operations/editOperation";
import matchFieldFormatToMockData from "~/lib/matchFormatToMockData";
import { FelixOperation } from "../reviewFunction";

const ITEM_PER_SCREEN = 4;
export interface DisplayItem {
  label: string;
  displayValue: string;
}

export type Screen = DisplayItem[];

export const getScreensForOperation = (operation: FelixOperation) => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  const displays = operation.fields.map(
    (field: { label: string; format: string }) => {
      return {
        label: field.label,
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        displayValue: field.format,
      };
    },
  ) as DisplayItem[];

  const itemsPerScreen = ITEM_PER_SCREEN;

  const screens: Screen[] = [];
  let screen: DisplayItem[] = [];

  for (let i = 0; i < displays.length; i++) {
    const isLastItem = i === displays.length - 1;

    const displayItem = displays[i];
    const label =
      displayItem && "label" in displayItem ? displayItem.label : undefined;

    if (label === undefined || label === null || label === "") continue;
    if (!displayItem) continue;

    screen.push({
      label,
      displayValue: displayItem.label,
    });

    if (screen.length === itemsPerScreen || isLastItem) {
      screens.push(screen);
      screen = [];
    }
  }

  return screens;
};

export const getScreensForForm = (
  formFields: OperationFormType["fields"],
): Screen[] => {
  const screens: Screen[] = [];

  let screen: DisplayItem[] = [];

  formFields.forEach((field, index) => {
    if (field.isIncluded) {
      screen.push({
        label: field.label,
        displayValue: matchFieldFormatToMockData(
          field.format ?? "raw",
          field.params,
        ),
      });
    }

    if (screen.length === ITEM_PER_SCREEN || index === formFields.length - 1) {
      screens.push(screen);
      screen = [];
    }
  });

  return screens;
};
