import { useMemo, useState } from "react";
import locations from "../../../data/locations.json";

import { useStates, useDistricts } from "../hooks/useAddressDetails";

export function useCascadingLocation(fixedState) {
  const [selectedState, setSelectedState] = useState(null);
  const [selectedDistrict, setSelectedDistrict] = useState(null);

  const countryId = "IN";

  /* ---------------- API ---------------- */

  const { data: statesData = [] } = useStates(countryId);

  // find state object from name
  const selectedStateObj = statesData.find(
    (s) => s.name === (fixedState ?? selectedState)
  );

  const { data: districtsData = [] } = useDistricts(selectedStateObj?.id);

  /* ---------------- FORMAT FOR SCREEN ---------------- */

  const states = useMemo(() => {
    return statesData.map((s) => s.name);
  }, [statesData]);

  const districts = useMemo(() => {
    return districtsData.map((d) => d.name);
  }, [districtsData]);

  /* ---------------- TEHSIL JSON ---------------- */

  const effectiveState = fixedState ?? selectedState;

  const tehsils = useMemo(() => {
    if (!effectiveState || !selectedDistrict) return [];
    return locations[effectiveState]?.[selectedDistrict] || [];
  }, [effectiveState, selectedDistrict]);

  return {
    states,
    districts,
    tehsils,
    selectedState,
    selectedDistrict,
    setSelectedState,
    setSelectedDistrict,
  };
}