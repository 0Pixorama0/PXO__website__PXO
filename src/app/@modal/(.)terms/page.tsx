import { PolicyModalPage } from "@/components/legal/PolicyModalPage";

/* Opens /terms in a pop-up when it is reached by an in-app link. A refresh or a
   direct visit renders the full page at src/app/terms instead. */
export default function Page() {
  return <PolicyModalPage k="terms" />;
}
