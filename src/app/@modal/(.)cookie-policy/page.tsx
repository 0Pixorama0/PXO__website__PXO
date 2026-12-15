import { PolicyModalPage } from "@/components/legal/PolicyModalPage";

/* Opens /cookie-policy in a pop-up when it is reached by an in-app link. A refresh or a
   direct visit renders the full page at src/app/cookie-policy instead. */
export default function Page() {
  return <PolicyModalPage k="cookies" />;
}
