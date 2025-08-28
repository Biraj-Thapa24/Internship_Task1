import React from "react";
import ErrorMessage from "../ErrorMessage/ErrorMessage";

const TextField = ({ label, name, value, onChange, error, placeholder }) => {
  return (
    <div className="mb-4">
      <label className="block font-medium mb-1">{label}</label>
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full border rounded p-2 focus:ring-2 focus:ring-blue-400 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      <ErrorMessage message={error} />
    </div>
  );
};

export default TextField;
