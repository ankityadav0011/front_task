import React from "react";
import qr from "../assets/image.png"; // keep qr.png inside public/ folder

export default function BankDetails() {
  return (
    <div className="border rounded-lg text-sm mt-3">
      <div className="grid grid-cols-2 divide-x divide-gray-300">
        
        {/* Left side - Bank Details */}
        <div className="p-3">
          <h3 className="font-bold text-blue-600 mb-2">Bank Details</h3>
          <p><span className="font-semibold">Name:</span> MAHAKALI ETHNIC COLLECTION</p>
          <p><span className="font-semibold">A/C:</span> 1234567890123456</p>
          <p><span className="font-semibold">IFSC:</span> SBIN0012345</p>
          <p><span className="font-semibold">Bank:</span> State Bank of India</p>
          <p><span className="font-semibold">Branch:</span> M.G. Road, Indore</p>
        </div>

        {/* Right side - QR Code */}
        <div className="flex flex-col items-center justify-center p-3">
          <img src={qr} alt="QR Code" className="w-28 h-28 mb-2" />
          <p className="text-0.7xl text-gray-600 font-bold"><span className="text-blue-400">Scan to pay via UPI</span></p>
          <p className="text-sm font-semibold text-blue-600">mahakali.ethnic@upi</p>
        </div>
      </div>
    </div>
  );
}
