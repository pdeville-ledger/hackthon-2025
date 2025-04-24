"use client";

import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import OperationCarousel from "./operationCarousel";
import { Button } from "~/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Suspense, useEffect, useState } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "~/components/ui/select";
import { AIRecommendationIcon } from "./form/fieldForm";
import ExcludedFields from "./screens/excludedFields";
import FunctionCode from "./screens/functionCode";

interface FELIX_DATA {
  AI_EXPLANATIONS: string;
  FUNCTION_BODY: string;
  FUNCTION_SIGNATURE: string;
  FUNCTION_NAME: string;
  SELECTOR: string;
  TARGET_CONTRACT_ADDRESS: string;
  TX_HASH_EXAMPLE: string;
  TX_SIGNER: string;
  ERC7730_JSON_POST_PROCESSED: string;
}

export interface FelixOperation {
  excluded: string[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  fields: Record<string, any>;
  intent: string;
  required: string[];
}

const formatERC7730JSON = (json: string) => {
  const parsed = JSON.parse(json) as FelixOperation;
  return {
    excluded: parsed.excluded,
    fields: parsed.fields,
    intent: parsed.intent,
    required: parsed.required,
  };
};

const Loading = () => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      {/* <div className="h-10 w-10 animate-spin rounded-full border-b-2 border-t-2 border-gray-900" /> */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/laurent.png" alt="logo" className="h-56 w-56 animate-spin" />
    </div>
  );
};

const Error = ({ error }: { error: string }) => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <img src="/laurent.png" alt="logo" className="h-56 w-56 animate-spin" />
      <div>Error: {error}</div>
    </div>
  );
};

function GeneratePage() {
  const searchParams = useSearchParams();
  const address = searchParams.get("address");
  const [operation, setOperation] = useState<FELIX_DATA | null>(null);

  const { data, error, isLoading } = useQuery({
    queryKey: ["generateERC7730", address],
    queryFn: async () => {
      if (!address) {
        // eslint-disable-next-line @typescript-eslint/only-throw-error
        throw { error: "No address provided in query parameters" };
      }
      // const result = await generateERC7730({
      //   input: address,
      //   inputType: "address",
      // });

      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      const additionalAiInformationData = await fetch(
        `api/py/getTargetContractAddress/${address}`,
      ).then((res) => res.json());

      console.log("additionalAiInformationData", additionalAiInformationData);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      const additionalAiInformation: FELIX_DATA[] =
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        additionalAiInformationData.data;

      console.log("additionalAiInformation", additionalAiInformation);
      // console.log("result", result);
      if (additionalAiInformation.length > 0 && additionalAiInformation[0]) {
        setOperation(additionalAiInformation[0]);
      }

      return additionalAiInformation;
      // if (!result) {
      //   throw new Error("No data returned from API");
      // }
      // return result;
    },
    enabled: !!address,
  });
  useEffect(() => {
    console.log("operation", operation);
    console.log(
      "ERC7730_JSON_POST_PROCESSED",
      JSON.parse(operation?.ERC7730_JSON_POST_PROCESSED ?? "{}"),
    );
  }, [operation]);
  if (isLoading) {
    return <Loading />;
  }

  if (error) {
    return <Error error={'"No address provided in query parameters"'} />;
  }

  if (!address) {
    return <Error error="No address provided in query parameters" />;
  }

  if (!data) {
    return <Error error="No data returned from API" />;
  }

  const operationName = operation?.FUNCTION_NAME ?? operation?.SELECTOR;

  const formaterOperation = formatERC7730JSON(
    operation?.ERC7730_JSON_POST_PROCESSED ?? "{}",
  );

  return (
    <div className="flex flex-col items-start gap-4 p-4">
      <Button variant="link">
        <ArrowLeft className="h-4 w-4" />
        See others operations
      </Button>

      <div className="mt-4 flex flex-row items-center gap-4">
        <div className="text-2xl font-bold">{operationName}</div>
        <Select
          value={operation?.SELECTOR}
          onValueChange={(value) => {
            setOperation(
              data.find((operation) => operation.SELECTOR === value) ?? null,
            );
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select a operation" />
          </SelectTrigger>
          <SelectContent>
            {data.map((operation) => (
              <SelectItem key={operation.SELECTOR} value={operation.SELECTOR}>
                {operation.FUNCTION_NAME} {operation.SELECTOR}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <OperationCarousel operation={formaterOperation} />

      <div className="flex w-full flex-col items-center gap-4">
        <div className="grid w-[600px] grid-cols-2 flex-row justify-center gap-4">
          <Button
            variant="secondary"
            size="lg"
            className="flex-1 rounded-full py-5"
          >
            Request change
          </Button>
          <Button
            variant="default"
            size="lg"
            className="flex-1 rounded-full py-5"
          >
            Validate
          </Button>
          <ExcludedFields excludedFields={formaterOperation?.excluded ?? []} />
          <FunctionCode
            functionCode={operation?.FUNCTION_BODY ?? ""}
            contractAddress={operation?.TARGET_CONTRACT_ADDRESS ?? ""}
          />
        </div>
      </div>

      <div className="flex flex-row gap-4"></div>

      {operation?.AI_EXPLANATIONS && (
        <div className="relative flex flex-row gap-4">
          <div className="relative rounded-lg bg-gradient-to-b from-[#E4E2F3] to-[#F5F4FA] p-4 text-[#6358B7]">
            <div className="flex flex-wrap items-center gap-2">
              <AIRecommendationIcon />
              <span className="font-semibold">Castill-o1</span>
              {operation.AI_EXPLANATIONS.replace(/^"|"$/g, "")}
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/laurent.png"
            alt="logo"
            className="absolute -right-12 -top-12 h-32 w-32"
          />
        </div>
      )}
    </div>
  );
}

const FunctionAbove = () => {
  return (
    <Suspense fallback={<Loading />}>
      <GeneratePage />
      {/* <Loading /> */}
    </Suspense>
  );
};

export default FunctionAbove;
