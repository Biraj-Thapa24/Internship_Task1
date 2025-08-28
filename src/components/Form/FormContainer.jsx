import React from "react";

const FormContainer = ({ children, onSubmit }) => {
  return (
    <form onSubmit={onSubmit} className="max-w-md mx-auto p-6 border rounded shadow bg-white">
      {children}
    </form>
  );
};

export default FormContainer;
