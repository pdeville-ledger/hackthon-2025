"use client";

import * as React from "react";

import { useEffect, useState } from "react";
import {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "~/components/ui/carousel";
import { cn } from "~/lib/utils";
import useOperationStore from "~/store/useOperationStore";
import { useErc7730Store } from "~/store/erc7730Provider";
import { getScreensForOperation } from "~/shared/getScreensForOperation";
import { Device } from "~/components/devices/device";
import operationScreens from "./operationScreens";
import { Erc7730 } from "~/store/types";
import { ExpendableOperationCard } from "./screens/expendableCard";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { DateFieldFormSchema } from "../operations/fields/dateFieldForm";
import { AddressNameParametersFormSchema } from "../operations/fields/addressNameFieldForm";
import { TokenAmountFieldFormSchema } from "../operations/fields/tokenAmountFormField";
import { NftNameParametersFormSchema } from "../operations/fields/nftNameFieldForm";
import { UnitParametersFormSchema } from "../operations/fields/unitFieldForm";
import { convertOperationToSchema } from "~/lib/convertOperationToSchema";

interface OperationCarouselProps {
  data: Erc7730;
}
const FieldParams = z.union([
  DateFieldFormSchema,
  TokenAmountFieldFormSchema,
  NftNameParametersFormSchema,
  AddressNameParametersFormSchema,
  UnitParametersFormSchema,
  z.null(),
  z.object({}).strict(),
]);

export type ParamsType = z.infer<typeof FieldParams>;

const OperationFormSchema = z.object({
  intent: z.string().min(1, {
    message: "Please enter the intent of the operation.",
  }),
  fields: z.array(
    z.object({
      label: z.string(),
      format: z.union([
        z.enum([
          "raw",
          "addressName",
          "calldata",
          "amount",
          "tokenAmount",
          "nftName",
          "date",
          "duration",
          "unit",
          "enum",
        ]),
        z.null(),
        z.undefined(),
      ]),
      params: FieldParams,
      path: z.string(),
      isRequired: z.boolean(),
      isIncluded: z.boolean(),
    }),
  ),
});

export type OperationFormType = z.infer<typeof OperationFormSchema>;

const OperationCarousel = ({ data }: OperationCarouselProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [, setCount] = useState(0);
  const [selected, setSelected] = useState(0);

  console.log(data);
  const operation = Object.values(data.display.formats)[0];
  const operationName = Object.keys(data.display.formats)[0] ?? "unknown";
  const operationMetadata = {
    operationName,
    metadata: data.metadata,
  };

  console.log("operation", operation);
  console.log("operationMetadata", operationMetadata);

  const operationCheat = React.useMemo(
    () => ({
      ...operation,
      intent: "transfer",
      fields: operation?.fields ?? [],
    }),
    [operation],
  );

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setSelected(api.selectedScrollSnap());

    api.on("select", () => {
      setSelected(api.selectedScrollSnap());
    });
  }, [api]);

  const form = useForm<OperationFormType>({
    resolver: zodResolver(OperationFormSchema),
    mode: "onChange",
    defaultValues: {
      intent: "",
      fields: [],
    },
  });

  const { watch } = form;

  useEffect(() => {
    if (!operationCheat) return;
    console.log("operationToEdit", operationCheat);
    const defaultValues = convertOperationToSchema(operationCheat);

    console.log("defaultValues", defaultValues);
    form.reset(defaultValues);
  }, [operationCheat, form]);

  if (!operationCheat || !operationMetadata) return null;

  if (operationCheat.intent === "" || operationCheat.intent === null) {
    return <div>Transaction is not clear sign</div>;
  }
  const screens = getScreensForOperation(operationCheat);
  console.log("screens", screens);
  const fullOperationScreens = operationScreens(
    screens,
    operationMetadata,
    form,
    operationCheat,
  );

  return (
    <FormProvider {...form}>
      <div>
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent className="">
            {fullOperationScreens.map((screen, index) => (
              <CarouselItem key={index} className="basis-1/3">
                <Device.Frame>{screen}</Device.Frame>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <div className="mx-auto flex flex-row items-center justify-center gap-4 p-2">
          {fullOperationScreens.map((_, index) => (
            <div
              key={"carrousel-thumbnail-" + index}
              className={cn("w-fit rounded p-1 ring-primary hover:ring-2", {
                "ring-2": index === selected,
              })}
              onClick={() => api?.scrollTo(index)}
            >
              <Device.Frame size="small">{index + 1}</Device.Frame>
            </div>
          ))}
        </div>
        {/* <CarouselPrevious className="hidden md:flex" />
        <CarouselNext className="hidden md:flex" /> */}
      </div>
    </FormProvider>
  );
};

export default OperationCarousel;
