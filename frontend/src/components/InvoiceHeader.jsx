import React from "react";

export default function InvoiceHeader() {
  return (
    <div className="border p-4 rounded-lg mb-4">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-bold ml-30"><span className="text-blue-400">MAHAKALI ETHNIC COLLECTION</span></h2>
          <p className="text-sm">Indore, MP – 452001 | GSTIN: 23AA********R1Z7</p>
        </div>
        <div className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-bold">
          TAX INVOICE
        </div>
      </div>

      <div className="flex justify-between text-sm mt-3">
        <div>
          <p className="ml-10"><strong><span className="text-blue-400">Invoice Invoice No:</span></strong> ME/2023-24/256</p>
          <p className="ml-10"><strong><span className="text-blue-400">Dated:</span></strong> 15-09-2023</p>
        </div>
        <div>
          <p className="mr-17"><strong><span className="text-blue-400">Place of Supply:</span></strong> Madhya Pradesh (23)</p>
          <p><strong><span className="text-blue-400">Reverse Charge:</span></strong> N</p>
        </div>
      </div>

<div className="grid grid-cols-2 text-sm mt-4 border border-gray-300">
  {/* Billed To */}
  <div className="p-4 text-center border-r-2 border-blue-500">
    <h3 className="font-bold mb-1">Billed to:</h3>
    <p>Fashion Paradise</p>
    <p>32, New Market, Bhopal, MP - 462001</p>
    <p>GSTIN: 23AA********R1Z7</p>
  </div>

  {/* Shipped To */}
  <div className="p-4 text-center">
    <h3 className="font-bold mb-1">Shipped to:</h3>
    <p>Fashion Paradise</p>
    <p>32, New Market, Bhopal, MP - 462001</p>
    <p>GSTIN: 23AA********R1Z7</p>
  </div>
</div>


    </div>
  );
}
