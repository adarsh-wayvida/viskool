import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import React, { useState, useEffect, useRef } from 'react';

export const StudyMaterialModal = ({ isOpen, onClose }) => {
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '' });

  

  if (!isOpen) return null;

  const handleClose = () => { if (onClose) onClose(); };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  

  

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm transition-opacity duration-300 animate-fadeIn"
      onClick={handleClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-white rounded-[24px] max-w-4xl w-full max-h-[90vh] shadow-2xl flex flex-col md:flex-row relative animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-30 w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-800 text-xl font-medium cursor-pointer transition-colors hover:bg-gray-100"
        >
          &#x2715;
        </button>

                        {/* Left Column: Lottie Animation */}
        <div className="hidden md:flex md:w-5/12 bg-[#F9F4F6] relative overflow-hidden flex-col items-center justify-center min-h-[320px] rounded-l-[24px]">
                      <div className="w-full h-full flex items-center justify-center absolute inset-0 mix-blend-multiply opacity-95 overflow-hidden">
             <DotLottieReact
               src="/study-material.lottie"
               loop
               autoplay
               renderConfig={{ preserveAspectRatio: 'xMidYMid meet' }}
               style={{ width: '100%', height: '100%', maxWidth: 'calc(100% - 48px)', maxHeight: 'calc(100% - 48px)', objectFit: 'contain' }}
             />
           </div>
        </div>

        {/* Right Column: Form */}
        <div className="w-full md:w-7/12 p-6 sm:px-8 sm:py-6 lg:px-10 lg:py-7 flex flex-col justify-center bg-white rounded-[24px] md:rounded-none md:rounded-r-[24px]">
          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center text-center animate-fadeIn">
              <h2 className="text-2xl sm:text-[28px] font-bold text-[#102A43] tracking-tight mb-3">
                Thank You, {formData.fullName || 'Soorya Lekshmi'}! 🎉
              </h2>
              
              <p className="text-[#555555] text-sm sm:text-[15px] leading-relaxed mb-8 max-w-sm">
                We have received your inquiry. One of our team members will get back to you soon with the free study material. For any urgent queries, please call us.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full justify-center">
                <a 
                  href="https://chat.whatsapp.com/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-[#25D366] hover:bg-[#20BA5A] text-white text-[13px] sm:text-[14px] font-bold rounded-xl transition-all shadow-md active:scale-95"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                  Chat on Whatsapp
                </a>
                <a 
                  href="tel:+919876543210"
                  className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-[#8B1538] hover:bg-[#73152C] text-white text-[13px] sm:text-[14px] font-bold rounded-xl transition-all shadow-md active:scale-95"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                     <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Viskool Now
                </a>
              </div>
            </div>
          ) : (
            <>
              <h2 className="text-xl sm:text-[28px] font-bold text-[#102A43] tracking-tight mb-4">
                Get Your Free Study Material
              </h2>

              <form onSubmit={handleSubmit} className="space-y-3">
            {/* Full Name */}
            <div>
              <label className="block text-[12px] sm:text-[14px] font-semibold text-[#102A43] mb-1 sm:mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Enter your name"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full text-[13px] sm:text-[14px] px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-lg border border-gray-300 focus:border-[#8B1538] focus:ring-1 focus:ring-[#8B1538] outline-none transition-all placeholder:text-gray-400 text-gray-800"
              />
            </div>

            {/* Phone & Email Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-[12px] sm:text-[14px] font-semibold text-[#102A43] mb-1 sm:mb-1.5">
                  Phone Number
                </label>
                <div className="flex rounded-lg border border-gray-300 focus-within:border-[#8B1538] focus-within:ring-1 focus-within:ring-[#8B1538] overflow-hidden bg-white">
                  <div className="flex items-center px-3 border-r border-gray-300 text-[13px] sm:text-[14px] font-medium text-gray-700 select-none bg-white">
                    <span className="text-[11px] text-gray-600 font-semibold mr-1.5 tracking-wider">IN</span>
                    +91
                    <svg className="w-2.5 h-2.5 ml-1.5 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                  </div>
                  <input
                    type="tel"
                    required
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full text-[13px] sm:text-[14px] px-3 sm:px-3.5 py-2 sm:py-2.5 outline-none placeholder:text-gray-400 text-gray-800"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[12px] sm:text-[14px] font-semibold text-[#102A43] mb-1 sm:mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full text-[13px] sm:text-[14px] px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-lg border border-gray-300 focus:border-[#8B1538] focus:ring-1 focus:ring-[#8B1538] outline-none transition-all placeholder:text-gray-400 text-gray-800"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-col sm:flex-row items-center mt-5">
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-2.5 sm:py-3 bg-[#8B1538] hover:bg-[#73152C] text-white text-[13px] sm:text-[14px] font-bold rounded-xl transition-all shadow-md active:scale-95"
              >
                Download Material
              </button>
            </div>
          </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};










