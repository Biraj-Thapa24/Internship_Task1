import React from "react";
import PropTypes from "prop-types";
import TableCheckbox from "./TableCheckbox";
import { registrationColumns } from "../../config/constants"; // ["Name","Age","DOB","Role","Skills"]

const TableHeader = ({ allSelected, toggleSelectAll }) => {
  const columns = registrationColumns || []; // fallback to empty array

  return (
    <thead>
      <tr className="bg-gray-200">
        <th className="p-2">
          <TableCheckbox checked={allSelected} onChange={toggleSelectAll} />
        </th>
        {columns.map(col => (
          <th key={col} className="p-2">{col}</th>
        ))}
      </tr>
    </thead>
  );
};

// PropTypes for type safety
TableHeader.propTypes = {
  allSelected: PropTypes.bool,
  toggleSelectAll: PropTypes.func,
};

// Default props
TableHeader.defaultProps = {
  allSelected: false,
  toggleSelectAll: () => {},
};

export default TableHeader;
