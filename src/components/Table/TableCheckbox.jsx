import React from "react";
import PropTypes from "prop-types";

const TableCheckbox = ({ checked, onChange }) => (
  <input type="checkbox" checked={checked} onChange={onChange} className="cursor-pointer" />
);

TableCheckbox.propTypes = {
  checked: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default TableCheckbox;
