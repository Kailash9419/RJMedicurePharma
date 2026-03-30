import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle } from 'lucide-react';
import axios from 'axios';

const QuickUpload = () => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append('prescription', file);
    setUploading(true);
    
    const waNumber = import.meta.env.VITE_ADMIN_WHATSAPP_NUMBER || '919528362500';
    const msg = `Hi Mukesh Rawat, I tried uploading a prescription via your website. Let me attach it here directly.`;
    const triggerRedirect = () => {
      setUploading(false);
      setFile(null);
      setTimeout(() => {
        window.open(`https://wa.me/${waNumber}?text=${msg}`, '_blank');
      }, 500);
    };

    try {
      await axios.post('http://localhost:5000/api/uploads', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert("Prescription uploaded securely! Redirecting to WhatsApp to chat with our pharmacist...");
      triggerRedirect();
    } catch (err) {
      console.error("Upload API Error (Node Server offline?):", err);
      alert("Backend connection failed. Redirecting you to WhatsApp so you can send us the prescription directly!");
      triggerRedirect();
    }
  };

  const handleDrag = function(e) {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = function(e) {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = function(e) {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <section className="py-24 bg-gray-50 border-t border-gray-100 relative overflow-hidden">
      {/* Abstract Shape */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-medical-teal opacity-[0.03] rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-500 opacity-[0.03] rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-14 text-center border border-gray-50">
          <h2 className="text-3xl md:text-4xl font-extrabold text-medical-navy mb-4">Quick Prescription Upload</h2>
          <p className="text-gray-500 mb-10 max-w-lg mx-auto text-lg">
            Have a prescription? Upload it securely and our pharmacist will arrange the medicines instantly.
          </p>

          <form onDragEnter={handleDrag} onSubmit={(e) => e.preventDefault()}>
            <input type="file" id="file-upload" multiple={false} accept=".pdf,image/*" onChange={handleChange} className="hidden" />
            <label 
              htmlFor="file-upload"
              className={`flex flex-col items-center justify-center w-full h-72 border-2 border-dashed rounded-3xl cursor-pointer transition-all duration-300 ${dragActive ? 'border-medical-teal bg-medical-lightTeal scale-[1.02]' : 'border-gray-300 bg-gray-50 hover:bg-gray-100 hover:border-gray-400'}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              {!file ? (
                <>
                  <div className="bg-white p-4 rounded-full shadow-sm mb-6">
                    <UploadCloud className={`w-12 h-12 ${dragActive ? 'text-medical-teal' : 'text-gray-400'}`} />
                  </div>
                  <p className="mb-3 text-xl text-gray-700 font-bold">
                    <span className="text-medical-teal hover:underline tracking-wide">Click to browse</span> or drag and drop
                  </p>
                  <p className="text-sm text-gray-400 font-medium tracking-wider">PDF, PNG or JPG (MAX. 5MB)</p>
                </>
              ) : (
                <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
                  <div className="bg-white p-4 rounded-full shadow-sm mb-6">
                    <FileText className="w-12 h-12 text-medical-teal" />
                  </div>
                  <p className="text-lg text-medical-navy font-bold">{file.name}</p>
                  <div className="flex items-center gap-2 mt-4 text-emerald-600 font-bold bg-emerald-50 px-4 py-1.5 rounded-full">
                    <CheckCircle className="w-5 h-5"/>
                    Ready to submit
                  </div>
                </div>
              )}
            </label>

            {file && (
              <button 
                type="button"
                className="mt-10 bg-medical-teal text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition-transform hover:-translate-y-1 shadow-xl hover:shadow-2xl w-full md:w-auto disabled:opacity-50"
                onClick={handleUpload}
                disabled={uploading}
              >
                {uploading ? 'Uploading securely...' : 'Submit Prescription securely'}
              </button>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default QuickUpload;
