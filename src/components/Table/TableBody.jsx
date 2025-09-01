import React from "react";
import TableRow from "./TableRow";

const TableBody = ({ data, selectedIds, toggleSelect }) => (
  <tbody>
    {data.map((row) => (
      <TableRow
        key={row.id}
        row={row}
        selected={selectedIds.includes(row.id)}
        toggleSelect={toggleSelect}
      />
    ))}
  </tbody>
);

export default TableBody;
