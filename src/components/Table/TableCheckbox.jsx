import React from "react";

const TableCheckbox = ({ checked, onChange }) => (
  <input type="checkbox" checked={checked} onChange={onChange} />
);

export default TableCheckbox;
