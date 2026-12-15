import { PolicyModalPage } from "@/components/legal/PolicyModalPage";

/* Opens /ai-usage-policy in a pop-up when it is reached by an in-app link. A refresh or a
   direct visit renders the full page at src/app/ai-usage-policy instead. */
export default function Page() {
  return <PolicyModalPage k="ai" />;
}
