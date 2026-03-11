
import { useQuery } from "@tanstack/react-query";
import { getDistricts, getStates } from "../services/addressDetailsService";

// district
export const useDistricts = (stateId) => {
  return useQuery({
    queryKey: ["districts", stateId],
    queryFn: () => getDistricts(stateId),
    enabled: !!stateId,
 
  });
};


// state

export const useStates = (countryId) => {
  return useQuery({
    queryKey: ["states", countryId],
    queryFn: () => getStates(countryId),
    enabled: !!countryId,
    staleTime: 1000 * 60 * 10,
  });
  };