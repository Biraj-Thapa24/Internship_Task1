import React from "react";
import ErrorMessage from "../ErrorMessage/ErrorMessage";

const MultiSelectField = ({ label, name, options = [], values = [], onChange, error }) => {
  const handleSelect = (option) => {
    if (values.includes(option)) {
      onChange(values.filter((v) => v !== option));
    } else {
      onChange([...values, option]);
    }
  };

  return (
    <div className="mb-4">
      <label className="block font-medium mb-1">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map((opt, idx) => (
          <button
            type="button"
            key={idx}
            onClick={() => handleSelect(opt)}
            className={`px-3 py-1 rounded border cursor-pointer transition ${
              values.includes(opt)
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-gray-100 border-gray-300"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
      <ErrorMessage message={error} />
    </div>
  );
};

export default MultiSelectField;
