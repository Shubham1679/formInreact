import React from "react";

const SelectField = ({ name, register, error, options }) => {
  return (
    <div className="w-full">
      <select
        {...register(name)}
        className={`w-full border border-gray-300 rounded-md p-2 text-sm text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none ${
          error ? "border-red-500" : ""
        }`}
      >
        {options.map((opt, idx) => (
          <option
            key={idx}
            value={opt.value}
            disabled={opt.disabled || false}
            hidden={opt.hidden || false}
          >
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
    </div>
  );
};

export default SelectField;
