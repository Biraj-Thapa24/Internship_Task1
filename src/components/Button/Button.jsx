import React from "react";

const Button = ({ label, variant = "primary", onClick, disabled }) => {
  let baseClasses = "px-3 py-1 rounded text-white cursor-pointer";
  if (variant === "primary") baseClasses += " bg-blue-500 hover:bg-blue-600";
  else if (variant === "danger") baseClasses += " bg-red-500 hover:bg-red-600";
  else if (variant === "success") baseClasses += " bg-green-500 hover:bg-green-600";
  else if (variant === "outline") baseClasses += " border bg-white text-black hover:bg-gray-100";

  if (disabled) baseClasses += " opacity-50 cursor-not-allowed";

  return (
    <button className={baseClasses} onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
};

export default Button;
