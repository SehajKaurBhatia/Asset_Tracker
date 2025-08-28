import {QRCodeCanvas} from "qrcode.react";
import React from 'react'

const GoogleFormQR = () => {
  return (
    <div className="flex flex-col items-center p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Scan to Fill the Form</h1>
      <QRCodeCanvas
        value="https://forms.gle/xyz123abc" 
        size={220}
        level="H"
        includeMargin={true}
      />
      <p className="mt-4 text-gray-700">Point your camera to scan</p>
    </div>
  );
}

export default GoogleFormQR
