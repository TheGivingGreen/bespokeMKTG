import { createContext } from "react";

// Two contact form designs under review. The homepage shows A; /review/contact-b shows the
// same homepage with B. Delete this file and the losing design once one is approved.
export const ContactTreatment = createContext<"a" | "b">("a");
