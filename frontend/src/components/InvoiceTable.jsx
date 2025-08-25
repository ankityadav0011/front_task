import React, { useState } from "react";

export default function InvoiceTable() {
  const [rows, setRows] = useState([
    { description: "Chikankari Embroidered Salwar Suit (Pink)", size: "S, M, L, XL", hsn: "6204", qty: 24, unit: "PCS", price: 1899, amount: 45576 },
    { description: "Anarkali Style Cotton Suit (Blue)", size: "M, L, XL", hsn: "6204", qty: 12, unit: "PCS", price: 1499, amount: 17988 },
    { description: "Designer Palazzo Suit (Mint Green)", size: "S, M, L", hsn: "6204", qty: 18, unit: "PCS", price: 2199, amount: 39582 },
    { description: "Heavy Work Patiala Suit (Maroon)", size: "M, L, XL", hsn: "6204", qty: 6, unit: "PCS", price: 2399, amount: 14394 },
    { description: "Printed Cotton Daily Wear Suit (Yellow)", size: "XS, S, M, L, XL", hsn: "6204", qty: 30, unit: "PCS", price: 999, amount: 29970 },
  ]);

  const [isEditable, setIsEditable] = useState(true);

  // Handle cell change
  const handleChange = (index, field, value) => {
    const updatedRows = [...rows];
    updatedRows[index][field] = value;

    // Auto calculate amount
    if (field === "qty" || field === "price") {
      const qty = parseFloat(updatedRows[index].qty) || 0;
      const price = parseFloat(updatedRows[index].price) || 0;
      updatedRows[index].amount = (qty * price).toFixed(2);
    }

    setRows(updatedRows);
  };

  // Add row
  const addRow = () => {
    setRows([...rows, { description: "", size: "", hsn: "", qty: "", unit: "", price: "", amount: "" }]);
  };

  // Save (disable editing)
  const saveInvoice = () => {
    setIsEditable(false);
  };

  // Print
  const printInvoice = () => {
    window.print();
  };

  // Totals
  const totalQty = rows.reduce((sum, row) => sum + (parseFloat(row.qty) || 0), 0);
  const totalAmount = rows.reduce((sum, row) => sum + (parseFloat(row.amount) || 0), 0);
  const unit = rows.length > 0 ? rows[0].unit : "";

  return (
    <div className="text-black text-base">
      <table className="w-full border border-collapse">
        <thead className="bg-blue-100 font-bold">
          <tr>
            <th className="border px-2 py-2 text-center w-12">S.N.</th>
            <th className="border px-2 py-2 text-left">DESCRIPTION OF GOODS</th>
            <th className="border px-2 py-2 text-center w-20">SIZE</th>
            <th className="border px-2 py-2 text-center w-28">HSN/SAC</th>
            <th className="border px-2 py-2 text-center w-16">QTY.</th>
            <th className="border px-2 py-2 text-center w-16">UNIT</th>
            <th className="border px-2 py-2 text-right w-24">PRICE</th>
            <th className="border px-2 py-2 text-right w-32">AMOUNT (₹)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-gray-50">
              <td className="border px-2 py-1 text-center">{i + 1}</td>
              {["description", "size", "hsn", "qty", "unit", "price", "amount"].map((field, j) => (
                <td
                  key={j}
                  className={`border px-2 py-1 ${field === "price" || field === "amount" ? "text-right" : "text-left"}`}
                >
                  {isEditable ? (
                    <input
                      type={field === "qty" || field === "price" ? "number" : "text"}
                      value={row[field]}
                      onChange={(e) => handleChange(i, field, e.target.value)}
                      className="w-full outline-none"
                    />
                  ) : (
                    row[field]
                  )}
                </td>
              ))}
            </tr>
          ))}

          {/* Total Row */}
          <tr className="font-bold bg-blue-50">
            <td colSpan={4} className="border px-2 py-2 text-right">Total</td>
            <td className="border px-2 py-2 text-center">{totalQty.toFixed(2)}</td>
            <td className="border px-2 py-2 text-center">{unit}</td>
            <td className="border px-2 py-2"></td>
            <td className="border px-2 py-2 text-right">{totalAmount.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>

      {/* Buttons */}
      <div className="flex justify-between mt-4">
        {isEditable && (
          <button
            onClick={addRow}
            className="bg-green-600 text-white px-4 py-2 rounded shadow hover:bg-green-700"
          >
            Add Row
          </button>
        )}
        <div className="space-x-3">
          {isEditable && (
            <button
              onClick={saveInvoice}
              className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
            >
              Save
            </button>
          )}
          
        </div>
      </div>
    </div>
  );
}
