"use client";

import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import generateERC7730 from "../generateFromERC7730";
import OperationCarousel from "./operationCarousel";

export default function GeneratePage() {
  const searchParams = useSearchParams();
  const address = searchParams.get("address");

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

  return (
    <div className="p-4">
      <OperationCarousel data={data!} />
    </div>
  );
}
