"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import type { ContactInput } from "@/lib/contact-schema";

type Plan = NonNullable<ContactInput["plan"]>;
const PlanContext = createContext<{ plan: Plan; setPlan: (plan: Plan) => void } | null>(null);
export function PlanProvider({ children }: { children: ReactNode }) {
  const [plan, setPlan] = useState<Plan>("");
  return <PlanContext.Provider value={{ plan, setPlan }}>{children}</PlanContext.Provider>;
}
export function useSelectedPlan() {
  const context = useContext(PlanContext);
  if (!context) throw new Error("Plan selection requires PlanProvider");
  return context;
}
