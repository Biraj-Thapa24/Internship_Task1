import React, { useState } from "react";
import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import { toast } from "react-toastify";
import { printSelectedRows } from "../utils/PrintUtils";

const DataTable = ({ data, onDelete }) => {
  const [selectedIds, setSelectedIds] = useState([]);

  const toggleSelect = (id) => {
    setSelectedIds(selectedIds.includes(id) ? selectedIds.filter(sid => sid !== id) : [...selectedIds, id]);
  };

  const toggleSelectAll = () => {
    if(selectedIds.length === data.length) setSelectedIds([]);
    else setSelectedIds(data.map(row => row.id));
  };

  const handleDelete = () => {
    if(selectedIds.length === 0) { toast.error("No rows selected"); return; }
    onDelete(selectedIds);
    setSelectedIds([]);
  };

const handlePrint = () => {
  if (selectedIds.length === 0) {
    toast.error("No rows selected");
    return;
  }

  const rowsToPrint = data.filter(row => selectedIds.includes(row.id));
  printSelectedRows(rowsToPrint);
  toast.success(`${rowsToPrint.length} row(s) sent to print`);
};

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <div className="flex gap-2 mb-2">
        <button onClick={handleDelete} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
        <button onClick={handlePrint} className="bg-green-500 text-white px-3 py-1 rounded">Print</button>
      </div>
      <table className="w-full border-collapse border">
        <TableHeader allSelected={selectedIds.length===data.length && data.length>0} toggleSelectAll={toggleSelectAll}/>
        <TableBody data={data} selectedIds={selectedIds} toggleSelect={toggleSelect}/>
      </table>
    </div>
  );
};

export default DataTable;
