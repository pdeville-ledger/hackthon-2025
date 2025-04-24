/* eslint-disable @typescript-eslint/no-unsafe-call */
"use client";

import * as React from "react";

import { useEffect, useState } from "react";
import {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
} from "~/components/ui/carousel";
import { cn } from "~/lib/utils";
import { getScreensForOperation } from "./screens/getScreensForOperation";
import { Device } from "~/components/devices/device";
import operationScreens from "./operationScreens";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { DateFieldFormSchema } from "../operations/fields/dateFieldForm";
import { AddressNameParametersFormSchema } from "../operations/fields/addressNameFieldForm";
import { TokenAmountFieldFormSchema } from "../operations/fields/tokenAmountFormField";
import { NftNameParametersFormSchema } from "../operations/fields/nftNameFieldForm";
import { UnitParametersFormSchema } from "../operations/fields/unitFieldForm";
import { type FelixOperation } from "./reviewFunction";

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

interface OperationCarouselProps {
  operation: FelixOperation;
}

const OperationCarousel = ({ operation }: OperationCarouselProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [, setCount] = useState(0);
  const [selected, setSelected] = useState(0);

  const operationName = operation.intent;
  const operationMetadata = {
    operationName,
    metadata: {
      owner: "none",
    },
  };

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

  useEffect(() => {
    if (!operation) return;

    form.reset({
      intent: operation.intent,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-explicit-any
      fields: operation.fields.map((field: any) => ({
        ...field,
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        params: field,
      })) as OperationFormType["fields"],
    });
  }, [operation, form]);

  const screens = getScreensForOperation({
    ...operation,
  });

  const fullOperationScreens = operationScreens(
    screens,
    operation.intent,
    operationMetadata,
    form,
  );

  return (
    <FormProvider {...form}>
      <div>
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
          }}
          className="w-full max-w-[1200px]"
        >
          <CarouselContent className="">
            {fullOperationScreens.map((screen, index) => (
              <CarouselItem key={index} className="basis-1/3">
                <Device.Frame>{screen}</Device.Frame>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <div className="mx-auto mt-4 flex flex-row items-center justify-center gap-4 p-2">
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
