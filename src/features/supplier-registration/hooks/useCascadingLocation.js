import { useMemo, useState } from "react";
import locations from "../../../data/locations.json";

export function useCascadingLocation(fixedState) {
  const [selectedState, setSelectedState] = useState(null);
  const [selectedDistrict, setSelectedDistrict] = useState(null);

  

  // Decide which state to use
  const effectiveState = fixedState ?? selectedState;

  const states = useMemo(() => Object.keys(locations), []);

  const districts = useMemo(() => {
    if (!effectiveState) return [];
    return Object.keys(locations[effectiveState] || {});
  }, [effectiveState]);

  const tehsils = useMemo(() => {
    if (!effectiveState || !selectedDistrict) return [];
    return locations[effectiveState]?.[selectedDistrict] || [];
  }, [effectiveState, selectedDistrict]);

  return {
    states,            // useful when state selection is enabled
    districts,
    tehsils,
    selectedState,
    selectedDistrict,
    setSelectedState,
    setSelectedDistrict,
  };
}
