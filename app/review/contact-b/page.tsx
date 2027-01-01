"use client";

import { ContactTreatment } from "../../contact-treatment";
import Home from "../../page";

// The real homepage with contact form treatment B. Not linked, and noindexed by the review layout.
export default function ContactB() {
  return (
    <ContactTreatment.Provider value="b">
      <Home />
    </ContactTreatment.Provider>
  );
}
