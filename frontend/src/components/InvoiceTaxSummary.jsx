import React from "react";

export default function InvoiceTaxSummary({ rows }) {
  const total = rows.reduce((sum, r) => sum + Number(r.amount || 0), 0);
  const sgst = total * 0.06;
  const cgst = total * 0.06;
  const taxTotal = sgst + cgst;

  return (
<div className="border rounded-lg text-sm mb-3">
  {/* Header */}
  <h3 className="bg-blue-700 p-2 font-bold text-center text-white rounded-t">
    Tax Summary
  </h3>

  {/* Table */}
  <table className="w-full text-sm border-collapse">
    <thead>
      <tr className="bg-blue-100">
        <th className="border px-3 py-1 text-blue-600">Tax Rate</th>
        <th className="border px-3 py-1 text-blue-600">Taxable</th>
        <th className="border px-3 py-1 text-blue-600">CGST</th>
        <th className="border px-3 py-1 text-blue-600">SGST</th>
        <th className="border px-3 py-1 text-blue-600">Total Tax</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="border px-3 py-1 text-center">12%</td>
        <td className="border px-3 py-1 text-right">{total.toFixed(2)}</td>
        <td className="border px-3 py-1 text-right">{cgst.toFixed(2)}</td>
        <td className="border px-3 py-1 text-right">{sgst.toFixed(2)}</td>
        <td className="border px-3 py-1 text-right font-bold">{taxTotal.toFixed(2)}</td>
      </tr>
    </tbody>
  </table>
</div>

  );
}
