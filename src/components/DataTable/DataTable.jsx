import React, { useState, useEffect } from "react";
import Checkbox from "../Checkbox/Checkbox";
import Button from "../Button/Button";

const DataTable = ({ data = [], columns, onDelete, onPrint, pageSize = 5 }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState([]);

  useEffect(() => {
    setSelectedRows([]);
  }, [data]);

  const totalPages = Math.ceil(data.length / pageSize);

  const paginatedData = data.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSelectRow = (id) => {
    setSelectedRows(prev => prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]);
  };

  const handleSelectAll = () => {
    const allSelected = paginatedData.every(row => selectedRows.includes(row.id));
    if (allSelected) {
      setSelectedRows(prev => prev.filter(id => !paginatedData.some(row => row.id === id)));
    } else {
      setSelectedRows(prev => [
        ...prev,
        ...paginatedData.filter(row => !prev.includes(row.id)).map(row => row.id),
      ]);
    }
  };

  return (
    <div className="p-4 bg-white shadow rounded-lg w-full max-w-4xl">
      <div className="flex gap-2 mb-2">
        <Button label="Delete" variant="danger" onClick={() => onDelete(selectedRows)} disabled={selectedRows.length === 0}/>
        <Button label="Print" variant="success" onClick={() => onPrint(selectedRows)} disabled={selectedRows.length === 0}/>
      </div>

      <table className="min-w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">
              <Checkbox checked={paginatedData.length > 0 && paginatedData.every(row => selectedRows.includes(row.id))} onChange={handleSelectAll}/>
            </th>
            {columns.map(col => (
              <th key={col.accessor} className="p-2 border text-left">{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {paginatedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length + 1} className="text-center p-4">No data available</td>
            </tr>
          ) : (
            paginatedData.map(row => (
              <tr key={row.id} className="hover:bg-gray-50">
                <td className="p-2 border">
                  <Checkbox checked={selectedRows.includes(row.id)} onChange={() => handleSelectRow(row.id)}/>
                </td>
                {columns.map(col => (
                  <td key={col.accessor} className="p-2 border">{row[col.accessor]}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div className="flex justify-between items-center mt-2">
        <div>Page {currentPage} of {totalPages || 1}</div>
        <div className="flex gap-1">
          <Button label="Prev" variant="outline" onClick={() => setCurrentPage(prev => prev - 1)} disabled={currentPage === 1}/>
          <Button label="Next" variant="outline" onClick={() => setCurrentPage(prev => prev + 1)} disabled={currentPage === totalPages || totalPages === 0}/>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
