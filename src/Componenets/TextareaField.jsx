import React from "react";

const TextareaField = ({ name, register, error, placeholder }) => {
  return (
    <div className="w-full">
      <textarea
        {...register(name)}
        placeholder={placeholder}
        rows={4}
        className={`w-full border border-gray-300 rounded-md p-2 text-sm text-gray-700 resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none ${
          error ? "border-red-500" : ""
        }`}
      ></textarea>
      {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
    </div>
  );
};

export default TextareaField;
