import { toast } from "react-toastify";
export const printSelectedRows = (rows) => {
  if (!rows || rows.length === 0) {
    toast.error("No rows selected for printing!");
    return;
  }

  const printWindow = window.open("", "_blank");

  const html = `
    <html>
      <head>
        <title>Print Data</title>
        <style>
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #000; padding: 8px; text-align: left; }
          th { background-color: #f2f2f2; }
        </style>
      </head>
      <body>
        <h2>Selected Data</h2>
        <table>
          <thead>
            <tr>
              ${Object.keys(rows[0]).filter(key => key !== "id").map(key => `<th>${key}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${rows.map(row => `<tr>${Object.keys(row).filter(key => key !== "id").map(key => `<td>${row[key]}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
  printWindow.onload = () => {
    printWindow.focus(); 
    printWindow.print();
  };
};
