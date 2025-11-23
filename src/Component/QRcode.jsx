import React, { useState } from 'react'
import { QRCodeCanvas } from 'qrcode.react';


const Qrcode = () => {
    const [text, setText] = useState("");
    const [qr, setQr] = useState('');

    const generateQR = () => {
        setQr(text);

    };

    const downloadQR = () => {
        const canvas = document.getElementById("qrCode");
        const pngUrl = canvas
            .toDataURL('image/png')
            .replace('image/png', 'image/octet-stream');

        let downloadLink = document.createElement("a")
        downloadLink.href = pngUrl;
        downloadLink.download = 'qr-code.png';
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);

    }

    return (
        <div className='flex flex-col min-h-screen bg-gray-200 px-4 items-center justify-center' >
            <h1 className='text-3xl text-gray-800 font-bold mb-4'> QR CODE GENERATOR </h1>
            <div className="rounded-lg shadow-xl p-6 bg-white w-full  max-w-md">

                <input type="text" placeholder='Enter Your URL ' className='border rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 mb-5'
                    value={text} onChange={(e) => setText(e.target.value)} />

                <button onClick={generateQR} className='bg-blue-500 py-2 mb-4 w-full text-white  shadow-xl rounded-lg hover:bg-blue-700 transition cursor-pointer'>
                    Generate QR
                </button>
                {
                    qr && (
                        <div className="flex flex-col items-center">
                            <QRCodeCanvas size={220} id='qrCode' value={qr} />
                            <button onClick={downloadQR} className='px-6 py-2 mt-5 text-white rounded-lg bg-green-600 hover:bg-green-700 transition cursor-pointer'>
                                Download
                            </button>


                        </div>


                    )}



            </div>

        </div>
    )
}

export default Qrcode
