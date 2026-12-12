import React, { createContext, useContext, useMemo, useState } from "react";
import { services } from "../constants/data";

const SelectionContext = createContext(null);

export function SelectionProvider({ children }) {
  const [selectedIds, setSelectedIds] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem("auraSelectedServices") || "[]"); }
    catch { return []; }
  });

  const selectedServices = useMemo(
    () => services.filter((service) => selectedIds.includes(service.id)),
    [selectedIds]
  );

  const addService = (id) => setSelectedIds((current) => {
    const next = current.includes(id) ? current : [...current, id];
    sessionStorage.setItem("auraSelectedServices", JSON.stringify(next));
    return next;
  });

  const removeService = (id) => setSelectedIds((current) => {
    const next = current.filter((item) => item !== id);
    sessionStorage.setItem("auraSelectedServices", JSON.stringify(next));
    return next;
  });

  const clearSelection = () => {
    sessionStorage.removeItem("auraSelectedServices");
    setSelectedIds([]);
  };

  return <SelectionContext.Provider value={{ selectedIds, selectedServices, addService, removeService, clearSelection }}>
    {children}
  </SelectionContext.Provider>;
}

export const useSelection = () => useContext(SelectionContext);
