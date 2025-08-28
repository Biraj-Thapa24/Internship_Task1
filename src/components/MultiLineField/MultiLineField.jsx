import React from "react";
import ErrorMessage from "../ErrorMessage/ErrorMessage";

const MultiLineField = ({ label, name, value, onChange, error, placeholder }) => {
  return (
    <div className="mb-4">
      <label className="block font-medium mb-1">{label}</label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows="4"
        className={`w-full border rounded p-2 focus:ring-2 focus:ring-blue-400 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      <ErrorMessage message={error} />
    </div>
  );
};

export default MultiLineField;
