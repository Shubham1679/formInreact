// FormRow.jsx
import React from "react";

const FormRow = ({ label, error, render }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start mb-5">
      {/* Label */}
      <label className="text-sm font-medium text-gray-700">{label}</label>

      {/* Input + Error */}
      <div className="sm:col-span-2 w-full">
        {render()}
        {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
      </div>
    </div>
  );
};

export default FormRow;
