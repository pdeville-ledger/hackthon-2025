import * as React from "react";

import { Device } from "~/components/devices/device";
import { TitleScreen } from "~/components/devices/titleScreen";
import { SignScreen } from "~/components/devices/signScreen";
import { type Screen } from "~/shared/getScreensForOperation";
import { type Erc7730, type Operation } from "~/store/types";
import { type UseFormReturn } from "react-hook-form";
import { type OperationFormType } from "./operationCarousel";
import { FieldFormDialog } from "./screens/fieldFormDialog";

const operationScreens = (
  screens: Screen[],
  metadata: {
    operationName: string;
    metadata: Erc7730["metadata"] | null;
  },
  form: UseFormReturn<OperationFormType>,
  operationCheat: Operation,
) => {
  const totalPages = screens.length + 2;

  console.log("operationScreens screens", screens);
  const titleScreen = (
    <>
      <TitleScreen
        functionName={metadata?.operationName ?? "{functionName}"}
        type={"transaction"}
        owner={metadata?.metadata?.owner ?? ""}
      />
      <Device.Pagination current={1} total={totalPages} />
    </>
  );

  const reviewScreens = screens.map((screen, index) => (
    <>
      <FieldFormDialog operation={operationCheat} form={form} screen={screen} />
      <Device.Pagination current={index + 2} total={totalPages} />
    </>
  ));

  const signScreen = (
    <>
      <SignScreen
        intent={metadata?.operationName ?? "{intent}"}
        type={"transaction"}
      />
      <Device.Pagination current={totalPages} total={totalPages} />
    </>
  );

  return [titleScreen, ...reviewScreens, signScreen];
};

export default operationScreens;
