import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';

export const StudyMaterialModal = ({
  isOpen,
  onClose,
  materialTitle = "Digital Marketing Study Material",
  materialType = "PDF • Free resource",
  downloadUrl = "/images/Digital-Marketing-Certificate.pdf",
  downloadFileName = "Digital-Marketing-Certificate.pdf",
  modalHeading = "Get Your Free Study Material",
  lottieSrc = "/study-material.lottie",
}) => {
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '' });

  const handleClose = useCallback(() => { if (onClose) onClose(); }, [onClose]);

  const triggerDownload = useCallback(() => {
    if (typeof document === 'undefined') return;

    let href = downloadUrl;
    let isObjectUrl = false;

    if (!href) {
      const content = [
        materialTitle,
        '',
        'Thank you for requesting free study material from VISKOOL.',
        '',
        'Your course-specific study material will be added here soon.',
      ].join('\n');
      href = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
      isObjectUrl = true;
    }

    const link = document.createElement('a');
    link.href = href;
    link.download = downloadFileName || 'Study-Material.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();

    if (isObjectUrl) {
      setTimeout(() => URL.revokeObjectURL(href), 1000);
    }
  }, [downloadFileName, downloadUrl, materialTitle]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleClose, isOpen]);

  if (!isOpen) return null;
  if (typeof document === 'undefined') return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      triggerDownload();
    }, 1500);
  };

  

  

  return createPortal(
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm transition-opacity duration-300 animate-fadeIn"
      onClick={handleClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-white rounded-[24px] max-w-4xl w-full h-auto md:h-[380px] lg:h-[400px] max-h-[90vh] shadow-2xl flex flex-col md:flex-row relative animate-scaleUp"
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
        <div className="hidden md:flex md:w-5/12 bg-[#F9F4F6] relative overflow-hidden flex-col items-center justify-center rounded-l-[24px]">
                      <div className="w-full h-full flex items-center justify-center absolute inset-0 mix-blend-multiply opacity-95 overflow-hidden">
             <DotLottieReact
               src={lottieSrc}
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
                                                                        <div className="flex flex-col items-center justify-center text-center animate-fadeIn w-full h-full">
                                          <div className="w-10 h-10 flex items-center justify-center mb-3">
                <DotLottieReact
                  src="/success-icon.lottie"
                  loop
                  autoplay
                  renderConfig={{ preserveAspectRatio: 'xMidYMid meet' }}
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>

              <h2 className="text-[24px] sm:text-[28px] leading-[1.2] font-bold text-[#102A43] tracking-tight mb-2">
                Your download has started
              </h2>
              
              <p className="text-[#555555] text-[14px] sm:text-[15px] leading-relaxed mb-5 max-w-sm">
                Thanks, {formData.fullName ? formData.fullName.split(' ')[0] : 'there'}! Your free material is downloading.
              </p>

              <div className="flex items-center gap-3 w-full max-w-[340px] bg-[#8B1538]/5 border border-[#8B1538]/10 rounded-[12px] p-3 mb-6 text-left shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-white border border-gray-100 flex items-center justify-center text-[#8B1538] shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[13px] font-bold text-[#102A43] truncate">{materialTitle}</h4>
                  <p className="text-[11px] text-gray-500 font-medium">{materialType}</p>
                </div>
              </div>
              
              <button type="button" onClick={triggerDownload} className="flex items-center gap-2 px-5 py-2 bg-[#8B1538] hover:bg-[#73152C] text-white rounded-xl font-semibold text-[13px] transition-colors mb-2 active:scale-95 shadow-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download again
              </button>
              
              <p className="text-[11px] text-gray-400 mt-2">
                Having trouble? <button type="button" className="underline hover:text-gray-600 transition-colors">Report an issue</button>
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-xl sm:text-[28px] font-bold text-[#102A43] tracking-tight mb-4">
                {modalHeading}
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
    </div>,
    document.body
  );
};




















