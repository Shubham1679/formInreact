import React from "react";
import { Car, Monitor } from "lucide-react";

const DateMediaField = ({ register, errors }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start mb-6 w-full">
      {/* Left Side - Label */}
      <div className="md:col-span-1">
        <span className="block font-medium text-gray-700">
          Select Media Type
        </span>
        <span className="text-sm text-gray-500">
          You can select a static and Dynamic Media type to set up your compaign
        </span>
        {/* Note inside the same section */}
        <p className="text-sm text-gray-600 mt-13">
          <span className="font-semibold">Note:</span> You can only choose one
          media type.
        </p>
      </div>

      {/* Right Side - Media Cards */}
      <div className="md:col-span-2 w-full flex flex-col sm:flex-row gap-6">
        {/* Static Media */}
        <div className="flex-1">
          <label className="relative block border border-gray-300 rounded-xl p-6 flex flex-col items-center text-center cursor-pointer hover:shadow-sm transition">
            <input
              type="radio"
              value="static"
              {...register("mediaType")}
              className="peer hidden"
            />
            {/* Rounded check circle */}
            <span className="absolute top-3 left-3 w-5 h-5 rounded-full border-2 border-gray-400 peer-checked:border-blue-600 peer-checked:bg-blue-600"></span>

            <Monitor className="w-10 h-10 text-blue-600 mb-2" />
            <span className="font-medium text-gray-800">Static Media</span>
          </label>
          <p className="text-sm text-gray-500 mt-2 text-center">
            Billboards, posters, banners
          </p>
        </div>

        {/* Dynamic Media */}
        <div className="flex-1">
          <label className="relative block border border-gray-300 rounded-xl p-6 flex flex-col items-center text-center cursor-pointer hover:shadow-sm transition">
            <input
              type="radio"
              value="dynamic"
              {...register("mediaType")}
              className="peer hidden"
            />
            {/* Rounded check circle */}
            <span className="absolute top-3 left-3 w-5 h-5 rounded-full border-2 border-gray-400 peer-checked:border-green-600 peer-checked:bg-green-600"></span>

            <Car className="w-10 h-10 text-green-600 mb-2" />
            <span className="font-medium text-gray-800">Dynamic Media</span>
          </label>
          <p className="text-sm text-gray-500 mt-2 text-center">
            Digital screens, online ads
          </p>
        </div>
      </div>

      {/* Error Message (full row) */}
      {errors.mediaType && (
        <p className="text-red-500 text-sm mt-2 md:col-span-3">
          {errors.mediaType.message}
        </p>
      )}
    </div>
  );
};

export default DateMediaField;
