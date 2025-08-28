import React from "react";
import TableCheckbox from "./TableCheckbox";

const TableRow = ({ row, selected, toggleSelect }) => (
  <tr className="border-b">
    <td className="p-2"><TableCheckbox checked={selected} onChange={() => toggleSelect(row.id)} /></td>
    <td className="p-2">{row.name}</td>
    <td className="p-2">{row.age}</td>
    <td className="p-2">{row.dob}</td>
    <td className="p-2">{row.role}</td>
    <td className="p-2">{row.skills.join(", ")}</td>
  </tr>
);

export default TableRow;
