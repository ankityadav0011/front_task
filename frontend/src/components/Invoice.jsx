import React, { useState } from "react";
import InvoiceHeader from "./InvoiceHeader";
import InvoiceTable from "./InvoiceTable";
import InvoiceSummary from "./InvoiceSummary";
import InvoiceTaxSummary from "./InvoiceTaxSummary";
import InvoiceFooter from "./InvoiceFooter";
import BankDetails from "./BankDetails";

export default function Invoice() {
  const [rows, setRows] = useState([
    { description: "Chikankari Embroidered Salwar Suit (Pink)", size: "S, M, L, XL", hsn: "6204", qty: 24, unit: "PCS", price: 1899, amount: 45576 },
    { description: "Anarkali Style Cotton Suit (Blue)", size: "S, M, L, XL", hsn: "6204", qty: 20, unit: "PCS", price: 1999, amount: 39980 },
    { description: "Designer Palazzo Suit (Mint Green)", size: "S, M, L", hsn: "6204", qty: 18, unit: "PCS", price: 2199, amount: 39582 },
    { description: "Heavy Work Patiala Suit (Maroon)", size: "M, L, XL", hsn: "6204", qty: 60, unit: "PCS", price: 2999, amount: 179940 },
    { description: "Printed Cotton Daily Wear Suit (Yellow)", size: "XS, S, M, L, XL", hsn: "6204", qty: 30, unit: "PCS", price: 999, amount: 29970 },
  ]);

  const handlePrint = () => window.print();

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 max-w-6xl mx-auto">
      {/* Company Title */}
      <div className="text-center mb-6">
       <div className="inline-flex items-center border-2 border-black">
  <span className="bg-black text-white font-bold px-3 py-1 mt-1 mb-1 ml-1 mr-1">STRIX</span>
  <span className="text-black font-bold px-3 py-1">DIGITAL</span>
</div>

        <hr className="mt-2 border-t-2 border-gray-300" />
        <p className="text-left mt-2 font-semibold">Invoice Template:</p>
      </div>

      {/* Invoice Content */}
      <InvoiceHeader />
      <InvoiceTable rows={rows} />

      {/* Summary + Bank + QR */}
      <div className="grid grid-cols-2 gap-6 mt-6">
        <InvoiceSummary rows={rows} />
        <div>
          <InvoiceTaxSummary rows={rows} />
          <BankDetails />
        </div>
      </div>

      <InvoiceFooter />

      {/* Buttons */}
      <div className="flex justify-center gap-3 mt-6 no-print">
        <button onClick={handlePrint} className="px-6 py-2 bg-gray-800 text-white rounded shadow">Print</button>
      </div>
    </div>
  );
}
