import React from "react";
import TableCheckbox from "./TableCheckbox";

const TableHeader = ({ allSelected, toggleSelectAll }) => (
  <thead>
    <tr className="bg-gray-200">
      <th className="p-2"><TableCheckbox checked={allSelected} onChange={toggleSelectAll} /></th>
      <th className="p-2">Name</th>
      <th className="p-2">Age</th>
      <th className="p-2">DOB</th>
      <th className="p-2">Role</th>
      <th className="p-2">Skills</th>
    </tr>
  </thead>
);

export default TableHeader;
