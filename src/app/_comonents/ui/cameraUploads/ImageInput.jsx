"use client"
import React, { useState, useRef } from 'react';



import { FaUser, FaCamera, FaFolderOpen, FaTrash } from 'react-icons/fa';

const ImageInput = () => {
  const [previewImage, setPreviewImage] = useState(null);
  const [showOptions, setShowOptions] = useState(false);
  const uploadInputRef = useRef(null);
  const captureInputRef = useRef(null);

  // Device detection
  const isMobileDevice = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  const handleBoxClick = () => {
    if (isMobileDevice) {
      setShowOptions(true);
    } else {
      uploadInputRef.current.click();
    }
  };

  const handleUploadChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
      setShowOptions(false);
    }
  };

  const handleCaptureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
      setShowOptions(false);
    }
  };

  const handleRemoveImage = () => {
    setPreviewImage(null);
    setShowOptions(false);
  };

  return (
    <div className="flex flex-col items-center justify-center p-6">
      <div
        onClick={handleBoxClick}
        className="w-40 h-40 rounded-xl border-2 border-dashed border-gray-400 flex items-center justify-center cursor-pointer overflow-hidden bg-gray-50"
      >
        {previewImage ? (
          <img src={previewImage} alt="Preview" className="object-cover w-full h-full" />
        ) : (
          <FaUser className="text-gray-400 text-6xl" />
        )}
      </div>

      {/* Hidden Inputs */}
      <input
        type="file"
        accept="image/*"
        ref={uploadInputRef}
        onChange={handleUploadChange}
        className="hidden"
      />

      <input
        type="file"
        accept="image/*"
        capture="environment"
        ref={captureInputRef}
        onChange={handleCaptureChange}
        className="hidden"
      />

      {/* Custom Modal / Options */}
      {showOptions && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-5 w-64 shadow-lg text-center">
            <h3 className="text-lg font-semibold mb-4">Choose Option</h3>

            <button
              onClick={() => uploadInputRef.current.click()}
              className="w-full flex items-center justify-center gap-2 bg-blue-500 text-white py-2 rounded mb-3 hover:bg-blue-600"
            >
              <FaFolderOpen className="text-xl" />
              Upload from Device
            </button>

            <button
              onClick={() => captureInputRef.current.click()}
              className="w-full flex items-center justify-center gap-2 bg-green-500 text-white py-2 rounded mb-3 hover:bg-green-600"
            >
              <FaCamera className="text-xl" />
              Capture from Camera
            </button>

            {previewImage && (
              <button
                onClick={handleRemoveImage}
                className="w-full flex items-center justify-center gap-2 bg-red-500 text-white py-2 rounded mb-3 hover:bg-red-600"
              >
                <FaTrash className="text-xl" />
                Remove Image
              </button>
            )}

            <button
              onClick={() => setShowOptions(false)}
              className="text-gray-500 text-sm mt-1"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <p className="text-gray-500 text-sm mt-3">Click the box to upload your image</p>
    </div>
  );
};

export default ImageInput;
