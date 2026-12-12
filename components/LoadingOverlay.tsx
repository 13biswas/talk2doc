"use client";

import React from "react";
import { Loader2 } from "lucide-react";

const LoadingOverlay = () => {
  return (
    <div className="loading-wrapper">
      <div className="loading-shadow-wrapper bg-[#0b2833] shadow-soft-lg">
        <div className="loading-shadow">
          <Loader2 className="loading-animation w-12 h-12 text-[#00ed64]" />
          <h2 className="loading-title">Uploading and Analyzing Your Doc</h2>
          <p className="text-[#8aa3ad] text-center max-w-xs">
            Please wait while we analyze your document and prepare an
            interactive reading experience for you.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;
