import React from "react";
import ErrorMessage from "../ErrorMessage/ErrorMessage";

const InputField = ({ label, name, value, onChange, type = "text", error, placeholder }) => {
  return (
    <div className="mb-3">
      <label className="block font-medium mb-1">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full border rounded p-2"
      />
      {error && <ErrorMessage message={error} />}
    </div>
  );
};

export default InputField;
