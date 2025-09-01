import React, { useState } from "react";
import PropTypes from "prop-types";
import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import Pagination from "./Pagination";
import { toast } from "react-toastify";
import { printSelectedRows } from "../utils/PrintUtils";


const DataTable = ({ data, onDelete, columns, rowsPerPage = 5 }) => {
  const [selectedIds, setSelectedIds] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  // Pagination logic
  const totalPages = Math.ceil(data.length / rowsPerPage);
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = data.slice(indexOfFirstRow, indexOfLastRow);

  const toggleSelect = id =>
    setSelectedIds(prev => (prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]));

  const toggleSelectAll = () =>
    setSelectedIds(prev => (prev.length === currentRows.length ? [] : currentRows.map(row => row.id)));

  const handleDelete = () => {
    if (!selectedIds.length) return toast.error("No rows selected");
    onDelete(selectedIds);
    setSelectedIds([]);
  };

  const handlePrint = () => {
    if (!selectedIds.length) return toast.error("No rows selected");
    printSelectedRows(currentRows.filter(row => selectedIds.includes(row.id)));
    toast.success(`${selectedIds.length} row(s) sent to print`);
  };

  return (
    <div className="max-w-full overflow-x-auto">
      <div className="flex gap-2 mb-2">
        <button onClick={handleDelete} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
          Delete
        </button>
        <button onClick={handlePrint} className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
          Print
        </button>
      </div>

      <table className="w-full border border-gray-300 border-collapse">
        <TableHeader
          allSelected={selectedIds.length === currentRows.length && currentRows.length > 0}
          toggleSelectAll={toggleSelectAll}
          columns={columns}
        />
        <TableBody
          data={currentRows}
          selectedIds={selectedIds}
          toggleSelect={toggleSelect}
          columns={columns}
        />
      </table>

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
    </div>
  );
};

DataTable.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object),
  onDelete: PropTypes.func,
  columns: PropTypes.arrayOf(PropTypes.string),
  rowsPerPage: PropTypes.number,
};

DataTable.defaultProps = {
  data: [],
  onDelete: () => {},
  columns: [],
  rowsPerPage: 5,
};

export default DataTable;
