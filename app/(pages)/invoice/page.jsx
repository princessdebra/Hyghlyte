import Invoice from "@/components/Invoice";
import React from "react";

export const metadata = {
  title: "Invoice || Hyghlyte Virgin Islands",
  description: "Hyghlyte Virgin Islands",
};

export default function page() {
  return (
    <>
      <main>
        <Invoice />
      </main>
    </>
  );
}
