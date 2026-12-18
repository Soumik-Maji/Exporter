/**
 * Downloads data as a file in the browser.
 * @param {String} data The content to download
 * @param {String} fileName Name of the file to save (including extension)
 * @param {String} [mimeType="text/plain"] MIME type of the file. defaults to "text/plain"
 * @throws {Error} If data is empty or fileName is not provided
 *
 * @example
 * download("Hello World", "greeting.txt", "text/plain");
 * download(csvData, "report.csv", "text/csv");
 */
export function download(data, fileName, mimeType = "text/plain") {
  if (!isString(data))
    throw new Error("data has to be a string");
  if (!isString(fileName) || fileName.trim() === "")
    throw new Error("fileName has to be a non-empty string");
  if (!isString(mimeType))
    throw new Error("mime type has to be a string");

  mimeType = mimeType.trim() || "text/plain";

  const blob = new Blob([data], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  try { a.click(); }
  finally { setTimeout(() => URL.revokeObjectURL(url), 500); }
}

function isString(val) { return typeof val === 'string' || val instanceof String; }