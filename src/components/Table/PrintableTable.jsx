import React, { forwardRef } from "react";

const PrintableTable = forwardRef(({ data = [], columns = [] }, ref) => {
  return (
    <div ref={ref}>
      <h2 className="text-xl font-bold mb-2">Selected Data</h2>
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            {columns.map(col => (
              <th key={col.accessor} className="p-2 border">{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="text-center p-4">
                No data to print
              </td>
            </tr>
          ) : (
            data.map((row) => (
              <tr key={row.id} className="border-b">
                {columns.map(col => (
                  <td key={col.accessor} className="p-2 border">
                    {row[col.accessor]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
});

export default PrintableTable;
