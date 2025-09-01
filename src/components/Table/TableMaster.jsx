"use client";
import React, { useState } from "react";
import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import Pagination from "./Pagination";
import { printSelectedRows } from "../utils/PrintUtils";


export default function TableMaster({ data, columns }) {
  const [selectedRows, setSelectedRows] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  // Pagination
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = data.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(data.length / rowsPerPage);

  // Row selection
  const handleSelectRow = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  // Select all
  const handleSelectAll = () => {
    if (selectedRows.length === currentRows.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(currentRows.map((row) => row.id));
    }
  };

  // Delete selected
  const handleDelete = () => {
    const remaining = data.filter((row) => !selectedRows.includes(row.id));
    setSelectedRows([]);
    console.log("Remaining data:", remaining); // Here you could lift state up if needed
  };

  // Print selected
  const handlePrint = () => {
    const rowsToPrint = data.filter((row) => selectedRows.includes(row.id));
    printSelectedRows(rowsToPrint, columns);
  };

  return (
    <div className="mt-6 border rounded-lg overflow-hidden">
      {/* Actions */}
      <div className="flex justify-end gap-3 p-3 bg-gray-50">
        <button
          onClick={handleDelete}
          disabled={selectedRows.length === 0}
          className="bg-red-500 text-white px-3 py-1 rounded disabled:opacity-50"
        >
          Delete
        </button>
        <button
          onClick={handlePrint}
          disabled={selectedRows.length === 0}
          className="bg-green-500 text-white px-3 py-1 rounded disabled:opacity-50"
        >
          Print
        </button>
      </div>

      {/* Table */}
      <table className="w-full border-collapse border">
        <TableHeader
          columns={columns}
          allSelected={selectedRows.length === currentRows.length}
          onSelectAll={handleSelectAll}
        />
        <TableBody
          data={currentRows}
          columns={columns}
          selectedRows={selectedRows}
          onSelectRow={handleSelectRow}
        />
      </table>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}
