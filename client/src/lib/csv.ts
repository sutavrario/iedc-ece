/**
 * Escapes cells and triggers a UTF-8 BOM CSV file download in the browser.
 */
export function downloadCsv(
  filename: string,
  headers: string[],
  rows: (string | undefined)[][]
): void {
  const escapeCell = (value: string | undefined) => {
    const text = value ?? "";
    return `"${text.replace(/"/g, '""')}"`;
  };

  const csvContent = [
    headers.map(escapeCell).join(","),
    ...rows.map((row) => row.map(escapeCell).join(",")),
  ].join("\n");

  const blob = new Blob(["\uFEFF" + csvContent], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
