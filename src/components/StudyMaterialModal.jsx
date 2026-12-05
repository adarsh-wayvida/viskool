import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import React, { useState, useEffect, useRef } from 'react';

export const StudyMaterialModal = ({ isOpen, onClose }) => {
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '' });

  

  if (!isOpen) return null;

  const handleClose = () => { if (onClose) onClose(); };

    const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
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
                        <div className="flex flex-col items-center justify-center text-center animate-fadeIn py-6">
              <div className="w-12 h-12 rounded-full border-[2.5px] border-[#8B1538] text-[#8B1538] flex items-center justify-center mb-5 bg-[#8B1538]/5">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <h2 className="text-2xl sm:text-[28px] font-bold text-[#102A43] tracking-tight mb-3">
                Thanks, {formData.fullName ? formData.fullName.split(' ')[0] : 'there'}!
              </h2>
              
              <p className="text-[#555555] text-sm sm:text-[15px] leading-relaxed mb-6 max-w-sm">
                Your free material is downloading now.
              </p>
              
              <div className="flex flex-col items-center gap-4">
                <button type="button" className="text-[#8B1538] font-bold text-[13px] hover:underline hover:text-[#73152C] transition-colors">
                  Download again
                </button>
                
                <p className="text-[11px] text-gray-400 mt-2">
                  Having trouble? <button type="button" className="underline hover:text-gray-600 transition-colors">Report an issue</button>
                </p>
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
                    placeholder="Phone Number"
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
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-2.5 sm:py-3 bg-[#8B1538] hover:bg-[#73152C] text-white text-[13px] sm:text-[14px] font-bold rounded-xl transition-all shadow-md active:scale-95 disabled:opacity-80 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Preparing download...' : 'Download Material'}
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











