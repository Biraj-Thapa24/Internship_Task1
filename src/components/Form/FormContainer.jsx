import React from "react";

const FormContainer = ({ children, onSubmit }) => {
  return (
    <div onSubmit={onSubmit} className="max-w-md mx-auto p-6 border rounded shadow bg-white">
      {children}
    </div>
  );
};

export default FormContainer;
