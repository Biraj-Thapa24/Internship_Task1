import React from "react";

const Checkbox = ({ checked, onChange }) => (
  <input type="checkbox" checked={checked} onChange={onChange} className="cursor-pointer"/>
);

export default Checkbox;
