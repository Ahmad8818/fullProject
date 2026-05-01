import { useQuery } from "@tanstack/react-query";
import { getData } from "../utils/api";

export const useHomeData = () => {
  return useQuery({
    queryKey: ["homeData"],
    queryFn: async () => {
      const res = await getData("/api/product/homeData");
      if (!res?.success) throw new Error(res?.message || "Failed to fetch home data");
      return res;
    },
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};
