"use client";

import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import generateERC7730 from "../generateFromERC7730";
import OperationCarousel from "./operationCarousel";
import { Button } from "~/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Suspense } from "react";
// import { useState } from "react";

function GeneratePage() {
  const searchParams = useSearchParams();
  const address = searchParams.get("address");
  // const [operationIndex, setOperationIndex] = useState(0);

  const { data, error, isLoading } = useQuery({
    queryKey: ["generateERC7730", address],
    queryFn: async () => {
      if (!address) {
        throw new Error("No address provided in query parameters");
      }
      const result = await generateERC7730({
        input: address,
        inputType: "address",
      });
      if (!result) {
        throw new Error("No data returned from API");
      }
      return result;
    },
    enabled: !!address,
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!address) {
    return <div>Error: No address provided in query parameters</div>;
  }

  if (!data) {
    return <div>Error: No data returned from API</div>;
  }

  const operationName = Object.keys(data.display.formats)[0] ?? "unknown";

  return (
    <div className="flex flex-col items-start gap-4 p-4">
      <Button variant="link">
        <ArrowLeft className="h-4 w-4" />
        See others operations
      </Button>

      <div className="mt-4">
        <div className="text-2xl font-bold">{operationName}</div>
      </div>

      <OperationCarousel data={data} />

      <div className="flex w-full flex-col items-center gap-4">
        <div className="flex w-[600px] flex-row justify-center gap-4">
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
        </div>
      </div>
    </div>
  );
}

const FunctionAbove = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <GeneratePage />
    </Suspense>
  );
};

export default FunctionAbove;
