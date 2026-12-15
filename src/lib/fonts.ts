import { Archivo } from "next/font/google";

/* The homepage typeface, shared with every page built on the homepage frame.
   Variable weight and width: headings are set slightly expanded. */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});
