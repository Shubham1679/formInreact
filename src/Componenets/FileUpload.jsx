// FileUpload.jsx
import React, { useState, useRef, useEffect } from "react";

const FileUpload = ({ name, value, onChange, onBlur, error }) => {
  const [localFile, setLocalFile] = useState(value || null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    setLocalFile(value || null);
    if (!value && fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, [value]);

  const handleFileChange = (event) => {
    const newFile =
      event.target.files.length > 0 ? event.target.files[0] : null;
    setLocalFile(newFile);
    onChange(newFile);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    const newFile =
      event.dataTransfer.files.length > 0 ? event.dataTransfer.files[0] : null;
    setLocalFile(newFile);
    onChange(newFile);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleRemoveFile = () => {
    setLocalFile(null);
    onChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div
        className={`w-full p-6 bg-white rounded-lg shadow-sm border-2 border-dashed ${
          error ? "border-red-500" : "border-gray-300 hover:border-blue-500"
        } transition-all duration-300`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onBlur={onBlur}
      >
        <div className="flex flex-col items-center justify-center py-8">
          {localFile ? (
            <div className="text-center">
              <p className="text-lg font-semibold text-gray-800 mb-2">
                Selected File:
              </p>
              <p className="text-purple-600 font-medium break-all">
                {localFile.name}
              </p>
              <button
                type="button"
                onClick={handleRemoveFile}
                className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
              >
                Remove File
              </button>
            </div>
          ) : (
            <>
              {/* New File Upload SVG Icon - Document with an upward arrow */}
              <svg
                className="w-16 h-16 text-gray-400 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                ></path>
              </svg>

              {/* Combined text for drag and drop or browse */}
              <p className="mb-2 text-lg font-bold text-gray-700">
                Drag and drop your files here, or{" "}
                {/* Note the space after 'or ' */}
                <label
                  htmlFor={`file-upload-${name}`}
                  className="cursor-pointer text-purple-600 hover:text-purple-800 font-semibold inline" // `inline` to keep it on the same line, no underline
                >
                  Browse
                  <input
                    id={`file-upload-${name}`}
                    type="file"
                    className="hidden"
                    onChange={handleFileChange}
                    ref={fileInputRef}
                    name={name}
                  />
                </label>
              </p>

              {/* Lighter bold text for additional info */}
              <p className="text-gray-600 font-medium mb-4">
                Supported formats: JPG, PNG, PDF, MP4, MOV. Max size: 20MB.
              </p>

              {/* Note section */}
              <p className="text-sm text-gray-500">
                <span className="font-semibold">Note:</span> Ensure sensitive
                data is not included in uploaded files.
              </p>
            </>
          )}
        </div>
      </div>
      {error && (
        <p className="text-red-500 text-sm mt-1 self-start">{error.message}</p>
      )}
    </div>
  );
};

export default FileUpload;
