"use client";

import { Button } from "~/components/ui/button";
import { Switch } from "~/components/ui/switch";
import {
  FormField,
  FormItem,
  FormControl,
  FormMessage,
  FormLabel,
} from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { type UseFormReturn } from "react-hook-form";
import { type Operation } from "~/store/types";
import { Trash } from "lucide-react";
import { Card } from "~/components/ui/card";
import { type OperationFormType } from "~/app/operations/editOperation";
import FieldSelector from "~/app/operations/fields/fieldSelector";
import ValidOperationButton from "~/app/operations/validOperationButton";

const FieldNotIncluded = ({
  form,
  index,
}: {
  form: UseFormReturn<OperationFormType>;
  index: number;
}) => (
  <div className="flex h-full w-full flex-col items-center justify-center gap-8">
    <div>
      This field is not included and will not be displayed to the user during
      their operation.
    </div>
    <FormField
      control={form.control}
      name={`fields.${index}.isIncluded`}
      render={({ field }) => (
        <Button onClick={() => field.onChange(true)}>Include</Button>
      )}
    />
  </div>
);

const FieldHeader = ({
  field,
  form,
  index,
}: {
  field: Operation["fields"][number];
  form: UseFormReturn<OperationFormType>;
  index: number;
}) => (
  <div className="flex items-center justify-between">
    <div>{field.path}</div>
    <FormField
      control={form.control}
      name={`fields.${index}.isIncluded`}
      render={({ field }) => (
        <Button variant="outline" onClick={() => field.onChange(false)}>
          <Trash />
        </Button>
      )}
    />
  </div>
);

const FieldLabelInput = ({
  form,
  index,
}: {
  form: UseFormReturn<OperationFormType>;
  index: number;
}) => (
  <FormField
    control={form.control}
    name={`fields.${index}.label`}
    render={({ field }) => (
      <FormItem>
        <FormLabel>Field Name</FormLabel>
        <FormControl>
          <Input placeholder="Enter field name" {...field} />
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
);

const FieldRequiredSwitch = ({
  form,
  index,
}: {
  form: UseFormReturn<OperationFormType>;
  index: number;
}) => (
  <FormField
    control={form.control}
    name={`fields.${index}.isRequired`}
    render={({ field }) => (
      <FormItem>
        <div className="flex items-center gap-2">
          <FormLabel>Required</FormLabel>
          <Switch checked={field.value} onCheckedChange={field.onChange} />
        </div>
        <p className="text-sm text-muted-foreground">
          The required key indicates which parameters wallets SHOULD display.
        </p>
      </FormItem>
    )}
  />
);

interface Props {
  form: UseFormReturn<OperationFormType>;
  operation: Operation | null;
  field: Operation["fields"][number];
  index: number;
}

const FieldForm = ({ field, form, index, operation }: Props) => {
  // const { isIncluded, path } = form.watch(`fields.${index}`);
  const isIncluded = true;

  if (!operation) return null;

  return (
    <div className="grid gap-4">
      {!isIncluded ? (
        <FieldNotIncluded form={form} index={index} />
      ) : (
        <div className="flex flex-col gap-4">
          <FieldLabelInput form={form} index={index} />
          <FieldRequiredSwitch form={form} index={index} />
          <FieldSelector field={field} form={form} index={index} />
          <div className="rounded-lg bg-gradient-to-b from-[#E4E2F3] to-[#F5F4FA] p-4 text-[#6358B7]">
            <div className="flex items-center gap-2">
              <AIRecommendationIcon />
              <span className="font-semibold">AI recommendation:</span> This
              field is because
            </div>
          </div>
          <Button size="lg" className="rounded-full py-3">
            Apply edits
          </Button>
          <div className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-3 text-destructive hover:underline">
            Delete field <Trash className="h-4 w-4" />
          </div>
        </div>
      )}
    </div>
  );
};

const AIRecommendationIcon = () => (
  <svg
    width="24"
    height="25"
    viewBox="0 0 24 25"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M5.99752 3.07227C5.99752 5.28233 4.20591 7.07393 1.99585 7.07393C4.20591 7.07393 5.99752 8.86554 5.99752 11.0756C5.99752 8.86554 7.78912 7.07393 9.99918 7.07393C7.78912 7.07393 5.99752 5.28233 5.99752 3.07227Z"
      stroke="url(#paint0_linear_2716_981)"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M17.0021 15.0774C17.0021 12.3148 14.7626 10.0753 12 10.0753C14.7626 10.0753 17.0021 7.83582 17.0021 5.07324C17.0021 7.83582 19.2416 10.0753 22.0042 10.0753C19.2416 10.0753 17.0021 12.3148 17.0021 15.0774Z"
      stroke="url(#paint1_linear_2716_981)"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M17.0022 15.0771V16.0776"
      stroke="url(#paint2_linear_2716_981)"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M17.0022 5.07366V4.07324"
      stroke="url(#paint3_linear_2716_981)"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M9.99923 21.0801V22.0805"
      stroke="url(#paint4_linear_2716_981)"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M9.99923 14.0776V13.0771"
      stroke="url(#paint5_linear_2716_981)"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M5.99752 11.0762V12.0766"
      stroke="url(#paint6_linear_2716_981)"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M5.99752 2.07227V3.07268"
      stroke="url(#paint7_linear_2716_981)"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M9.99923 13.5771C9.99923 15.7872 8.20762 17.5788 5.99756 17.5788C8.20762 17.5788 9.99923 19.3704 9.99923 21.5805C9.99923 19.3704 11.7908 17.5788 14.0009 17.5788C11.7908 17.5788 9.99923 15.7872 9.99923 13.5771Z"
      stroke="url(#paint8_linear_2716_981)"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <defs>
      <linearGradient
        id="paint0_linear_2716_981"
        x1="5.99752"
        y1="3.07227"
        x2="5.99752"
        y2="11.0756"
        gradientUnits="userSpaceOnUse"
      >
        <stop stop-color="#6358B7" />
        <stop offset="1" stop-color="#8A82C9" />
      </linearGradient>
      <linearGradient
        id="paint1_linear_2716_981"
        x1="17.0021"
        y1="5.07324"
        x2="17.0021"
        y2="15.0774"
        gradientUnits="userSpaceOnUse"
      >
        <stop stop-color="#6358B7" />
        <stop offset="1" stop-color="#8A82C9" />
      </linearGradient>
      <linearGradient
        id="paint2_linear_2716_981"
        x1="17.0022"
        y1="15.0771"
        x2="17.0022"
        y2="16.0776"
        gradientUnits="userSpaceOnUse"
      >
        <stop stop-color="#6358B7" />
        <stop offset="1" stop-color="#8A82C9" />
      </linearGradient>
      <linearGradient
        id="paint3_linear_2716_981"
        x1="17.0022"
        y1="4.07324"
        x2="17.0022"
        y2="5.07366"
        gradientUnits="userSpaceOnUse"
      >
        <stop stop-color="#6358B7" />
        <stop offset="1" stop-color="#8A82C9" />
      </linearGradient>
      <linearGradient
        id="paint4_linear_2716_981"
        x1="9.99923"
        y1="21.0801"
        x2="9.99923"
        y2="22.0805"
        gradientUnits="userSpaceOnUse"
      >
        <stop stop-color="#6358B7" />
        <stop offset="1" stop-color="#8A82C9" />
      </linearGradient>
      <linearGradient
        id="paint5_linear_2716_981"
        x1="9.99923"
        y1="13.0771"
        x2="9.99923"
        y2="14.0776"
        gradientUnits="userSpaceOnUse"
      >
        <stop stop-color="#6358B7" />
        <stop offset="1" stop-color="#8A82C9" />
      </linearGradient>
      <linearGradient
        id="paint6_linear_2716_981"
        x1="5.99752"
        y1="11.0762"
        x2="5.99752"
        y2="12.0766"
        gradientUnits="userSpaceOnUse"
      >
        <stop stop-color="#6358B7" />
        <stop offset="1" stop-color="#8A82C9" />
      </linearGradient>
      <linearGradient
        id="paint7_linear_2716_981"
        x1="5.99752"
        y1="2.07227"
        x2="5.99752"
        y2="3.07268"
        gradientUnits="userSpaceOnUse"
      >
        <stop stop-color="#6358B7" />
        <stop offset="1" stop-color="#8A82C9" />
      </linearGradient>
      <linearGradient
        id="paint8_linear_2716_981"
        x1="9.99923"
        y1="13.5771"
        x2="9.99923"
        y2="21.5805"
        gradientUnits="userSpaceOnUse"
      >
        <stop stop-color="#6358B7" />
        <stop offset="1" stop-color="#8A82C9" />
      </linearGradient>
    </defs>
  </svg>
);

export default FieldForm;
