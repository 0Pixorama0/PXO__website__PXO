import type { PolicyKey } from "@/lib/legal";
import type { PolicyDoc } from "../types";
import { doc as privacy } from "./privacy";
import { doc as terms } from "./terms";
import { doc as cookies } from "./cookies";
import { doc as ai } from "./ai";

export const docs: Record<PolicyKey, PolicyDoc> = { privacy, terms, cookies, ai };
