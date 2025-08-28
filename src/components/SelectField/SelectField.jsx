import React from "react";
import ErrorMessage from "../ErrorMessage/ErrorMessage";

const SelectField = ({ label, name, value, onChange, error, options = [] }) => {
  return (
    <div className="mb-4">
      <label className="block font-medium mb-1">{label}</label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full border rounded p-2 focus:ring-2 focus:ring-blue-400 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      >
        <option value="">Select {label}</option>
        {options.map((opt, idx) => (
          <option key={idx} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <ErrorMessage message={error} />
    </div>
  );
};

export default SelectField;
