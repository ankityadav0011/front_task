import React from "react";

export default function InvoiceFooter() {
  return (
    <div className="mt-6 border-t pt-4 text-base text-black bg-blue-10">
      <div className="flex justify-between">
        {/* Left Side - Terms & Conditions */}
        <div className="w-2/3 ">
          <h3 className="font-semibold mb-3">Terms & Conditions:</h3>
          <ol className="list-decimal pl-5 space-y-2 font-semibold">
            <li>E &amp; O.E.</li>
            <li>Goods once sold will not be taken back.</li>
            <li>
              Interest @ 18% p.a. will be charged if the payment is not made
              within the stipulated time.
            </li>
            <li>
              All disputes are subject to 'Indore, Madhya Pradesh' Jurisdiction
              only.
            </li>
            <li>
              Returns accepted only within 7 days of delivery with original
              packaging.
            </li>
          </ol>
        </div>

        {/* Right Side - Receiver Signature */}
        <div className="w-1/3 text-right font-semibold opacity-80">
          <p className="mb-8">Receiver’s Signature:</p>
          <p className="mb-4">
            I/We hereby confirm that I/we have received the goods as per the
            invoice.
          </p>
          <p>For MAHAKALI ETHNIC COLLECTION</p>
          <p className="mt-6">Authorised Signatory</p>
        </div>
      </div>
    </div>
  );
}
