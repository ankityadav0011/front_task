import React from "react";

export default function InvoiceSummary({ rows }) {
  const total = rows.reduce((sum, r) => sum + Number(r.amount || 0), 0);
  const discount = total * 0.1;
  const sgst = total * 0.06;
  const cgst = total * 0.06;
  const grand = total - discount + sgst + cgst;

  return (
    <div className="">
      {" "}
      {/* makes it take half width */}
      {/* Invoice Summary Box */}
      <div className="border rounded-lg text-sm">
        <h3 className="bg-blue-700 p-2 font-bold">
          <span className="text-white">Invoice Summary</span>
        </h3>
        <div className="p-3 space-y-1">
          <div className="flex justify-between mt-2">
            <span className="font-bold">
              <span className="text-blue-500">Less :</span> Discount @ 10%
            </span>
            <span className="font-bold">₹{discount.toFixed(2)}</span>
          </div>

          <div className="flex justify-between mt-2">
            <span className="font-bold">
              <span className="text-blue-500">Add :</span> SGST @ 6%
            </span>
            <span className="font-bold">₹{sgst.toFixed(2)}</span>
          </div>

          <div className="flex justify-between mt-2">
            <span className="font-bold">
              <span className="text-blue-500">Add :</span> CGST @ 6%
            </span>
            <span className="font-bold">₹{cgst.toFixed(2)}</span>
          </div>

          <div className="flex justify-between mt-5">
            <span className="font-bold">
              <span className="text-blue-500">Less :</span> Rounded Off (-)
            </span>
            <span className="font-bold">0.08</span>
          </div>

          <div className="flex justify-between font-bold text-lg mt-2 border-t pt-2">
            <span className="text-blue-500">Grand Total</span>
            <span className="text-blue-500">₹{grand.toFixed(2)}</span>
          </div>
        </div>
      </div>
      {/* Amount in Words Box (smaller, below invoice summary) */}
      <div className="border rounded-lg mt-2 p-2 font-semibold">
        <span className="text-blue-500">
          Rupees One Lakh Forty Eight Thousand Six Hundred Ninety Only
        </span>
      </div>
    </div>
  );
}
