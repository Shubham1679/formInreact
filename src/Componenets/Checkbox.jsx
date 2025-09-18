import React from "react";

const Checkbox = ({ label, name, value, register, error }) => {
  return (
    <div className="mb-4 flex items-center">
      <input
        id={`${name}-${value}`}
        type="checkbox"
        value={value}
        {...register(name)}
        className={`h-4 w-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500 ${
          error ? "border-red-500" : ""
        }`}
      />
      <label
        htmlFor={`${name}-${value}`}
        className="ml-2 block text-gray-700 font-medium"
      >
        {label}
      </label>
      {error && <p className="text-red-500 text-sm mt-1">{error.message}</p>}
    </div>
  );
};

export default Checkbox;
