import React from "react";

const InputField = ({ type = "text", name, placeholder, register, error }) => {
  return (
    <div className="w-full">
      <input
        type={type}
        {...register(name)}   // ✅ connects with react-hook-form
        placeholder={placeholder}
        className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
    </div>
  );
};

export default InputField;





// InputField.jsx (Example, if you don't have it or need to ensure it matches)
// import React from 'react';

// const InputField = ({ name, placeholder, register, error, type = "text" }) => {
//   return (
//     <input
//       type={type}
//       {...register(name)}
//       placeholder={placeholder}
//       className={`w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none ${
//         error ? 'border-red-500' : 'border-gray-300'
//       }`}
//     />
//   );
// };

// export default InputField;
