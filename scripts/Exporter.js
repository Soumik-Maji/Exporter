import { download } from "./download.js";

const constructorKey = Symbol("Exporter");
/**
 * Exporter class for converting JSON data to various file formats.
 * Cannot be instantiated directly - use static methods instead.
 *
 * Supported data types for object values:
 * - string
 * - number
 * - boolean
 * - bigint
 * - Date
 * - null
 * - undefined
 *
 * Note: Validation checks the first row only. Ensure all rows have consistent structure
 * and data types to avoid runtime errors during export.
 *
 *
 * @class
 * @example
 * const data = [
 *   { name: "Alice", age: 30 },
 *   { name: "Bob", age: 25 }
 * ];
 *
 * // Export as CSV
 * Exporter.toCSV(data).download("users.csv");
 *
 * // Export with custom columns
 * Exporter.toJSON(data, ["name"]).show();
 *
 * // Chain methods
 * Exporter.toHTML(data).show().download("table.html");
 *
 * // Get the export string using result getter
 * Exporter.toHTML(data).result;
 */
export class Exporter {

  #data;      // stores the flat json data
  #columns;   // stores the column order
  #result;    // stores the intermediate string
  #mimeType;  // stores the mime type of file for downloading

  constructor(passedKey) {
    if (passedKey !== constructorKey)
      throw new Error("Cannot create instance of Exporter using 'new', Call its static methods toCSV, toJSON, toHTML, toXLS, or toXML instead.");
  }

  /**
   * Gets the exported result as a string.
   * @return {string}
   * @readonly
   */
  get result() {
    return this.#result;
  }

  static #validateAndSetInput(jsonData, columns) {
    // Check if data is provided and is an array
    if (jsonData !== undefined && !Array.isArray(jsonData))
      throw new Error("data must be an array");

    // Empty data + no columns = error
    if ((!jsonData || jsonData.length === 0) && !columns)
      throw new Error("empty data & no columns provided. cannot export.");

    // Validate all elements are non-null plain objects
    if (jsonData && jsonData.length > 0) {
      if (jsonData[0] === null || typeof jsonData[0] !== 'object' || Array.isArray(jsonData[0]))
        throw new Error(`data must be an array of plain objects`);
    }

    // Auto-detect columns from first row if not provided
    if (jsonData && jsonData.length > 0 && !columns)
      columns = Object.keys(jsonData[0]);

    // If still no columns (empty data case), use empty array
    if (!columns)
      columns = [];

    // Check for duplicate columns
    if (columns.length > 0 && new Set(columns).size !== columns.length)
      throw new Error("duplicate column names found");

    // Validate all columns exist in at least one row
    if (jsonData && jsonData.length > 0 && columns.length > 0) {
      const dataCols = Object.keys(jsonData[0]);
      if (!(columns.every(col => dataCols.includes(col))))
        throw new Error(`provided columns do not match the data columns present
data keys: ${dataCols.join(", ")}
columns: ${columns.join(", ")}`);
    }

    // allows only specific data types to be exported
    if (jsonData && jsonData.length > 0 && columns.length > 0) {
      columns.forEach(col => {
        const val = jsonData[0][col],
          type = typeof val;

        const isAllowed = val instanceof Date || val === null ||
          type === "string" || type === "number" ||
          type === "boolean" || type === "undefined" ||
          type === "bigint";

        if (!isAllowed)
          throw new Error("Object values must be one of: Date, null, string, number, boolean, undefined, bigint.");
      });
    }

    const obj = new Exporter(constructorKey);
    obj.#data = jsonData || [];
    obj.#columns = columns;
    obj.#result = "";
    obj.#mimeType = "text/plain";
    return obj;
  }

  /**
   * Logs the exported result to the console.
   * @returns {Exporter} Returns this for method chaining
   *
   * @example
   * Exporter.toCSV(data).show();
   */
  show() {
    console.log(this.#result);
    return this;
  }

  /**
   * Downloads the exported result as a file.
   * @param {string} fileName - Name of the file to download (including extension)
   * @param {string} [mimeType] - MIME type override (defaults to format-specific type)
   * @returns {Exporter} Returns this for method chaining
   *
   * @example
   * Exporter.toCSV(data).download("report.csv");
   * Exporter.toHTML(data).download("table.html", "text/html");
   */
  download(fileName, mimeType) {
    if (!mimeType)
      mimeType = this.#mimeType;

    download(this.#result, fileName, mimeType);
    return this;
  }

  /**
   * Exports data as JSON with optional column filtering and ordering.
   * @param {Object[]} jsonData - Array of plain objects to export
   * @param {string[]} [columns] - Column names to include (auto-detected from first row if omitted)
   * @returns {Exporter} Exporter instance with JSON result
   * @throws {Error} If data is invalid or contains unsupported types
   *
   * @example
   * Exporter.toJSON(data).download("data.json");
   * Exporter.toJSON(data, ["name", "age"]).show();
   */
  static toJSON(jsonData, columns) {
    const obj = Exporter.#validateAndSetInput(jsonData, columns);

    const filtered = obj.#data.map(row => {
      const newRow = Object.create(null);
      obj.#columns.forEach(col => newRow[col] = row[col] === undefined ? null : row[col]);
      return newRow;
    });

    obj.#result = JSON.stringify(filtered);
    obj.#mimeType = "application/json";
    return obj;
  }

  /**
   * Exports data as COLUMNAR JSON with optional column filtering and ordering.
   * @param {Object[]} jsonData - Array of plain objects to export
   * @param {string[]} [columns] - Column names to include (auto-detected from first row if omitted)
   * @returns {Exporter} Exporter instance with Columnar JSON result
   * @throws {Error} If data is invalid or contains unsupported types
   *
   * @example
   * Exporter.toColumnarJSON(data).download("data.json");
   * Exporter.toColumnarJSON(data, ["name", "age"]).show();
   */
  static toColumnarJSON(jsonData, columns) {
    const obj = Exporter.#validateAndSetInput(jsonData, columns);

    const len = obj.#data.length;
    const res = Object.create(null);
    for (const col of obj.#columns)
      res[col] = new Array(len);

    for (let i = 0; i < len; i++) {
      const row = obj.#data[i];
      for (const col of obj.#columns)
        res[col][i] = row[col];
    }

    obj.#result = JSON.stringify(res);
    obj.#mimeType = "application/json";
    return obj;
  }

  /**
   * Exports data as NEW LINE DELIMITED JSON with optional column filtering and ordering.
   * @param {Object[]} jsonData - Array of plain objects to export
   * @param {string[]} [columns] - Column names to include (auto-detected from first row if omitted)
   * @returns {Exporter} Exporter instance with New Line Delimited JSON result
   * @throws {Error} If data is invalid or contains unsupported types
   *
   * @example
   * Exporter.toNDJSON(data).download("data.json");
   * Exporter.toNDJSON(data, ["name", "age"]).show();
   */
  static toNDJSON(jsonData, columns) {
    const obj = Exporter.#validateAndSetInput(jsonData, columns);

    const res = obj.#data.map(row => {
      const newRow = Object.create(null);
      obj.#columns.forEach(col => newRow[col] = row[col] === undefined ? null : row[col]);
      return JSON.stringify(newRow);
    }).join("\n");

    obj.#result = res === "" ? "" : res + "\n";
    obj.#mimeType = "application/x-ndjson";
    return obj;
  }

  /**
   * Exports data as HTML table with Excel MIME type for opening in spreadsheet applications.
   * Note: This generates an HTML table, not a native .xls/.xlsx file. Modern Excel may show
   * security warnings. For proper Excel files, use a dedicated library. Users can copy/paste
   * into Excel and save as .xlsx for full compatibility.
   * @param {Object[]} jsonData - Array of plain objects to export
   * @param {string[]} [columns] - Column names to include (auto-detected from first row if omitted)
   * @returns {Exporter} Exporter instance with HTML table result and Excel MIME type
   * @throws {Error} If data is invalid or contains unsupported types
   *
   * @example
   * Exporter.toXLS(data).download("report.xls");
   */
  static toXLS(jsonData, columns) {
    const obj = Exporter.toHTML(jsonData, columns);
    obj.#mimeType = 'application/vnd.ms-excel';
    return obj;
  }

  /**
   * Exports a custom HTML string using Excel MIME type.
   * Use toHTML() to generate HTML tables, then concatenate additional HTML elements (headers, titles, styles, etc.)
   * in YOUR MAIN CODE before passing the consolidated HTML string to this function.
   * Chain with download(), show() or access result to retrieve the generated output.
   *
   * Note: This generates HTML content, not a native XLS file.
   * @param {string} htmlStr - Non-empty HTML string to export
   * @returns {Exporter} Exporter instance with HTML result and Excel MIME type
   */
  static toXLSfromHTML(htmlStr) {
    if (typeof htmlStr !== 'string' || htmlStr.trim().length === 0)
      throw new Error("Passed html string should be a non-empty string. Suggestion: Use toHTML().result for proper tables.");

    const obj = new Exporter(constructorKey);
    obj.#result = htmlStr;
    obj.#mimeType = 'application/vnd.ms-excel';
    return obj;
  }

  /**
   * Exports data as an HTML table with optional HTML escaping.
   * @param {Object[]} jsonData - Array of plain objects to export
   * @param {string[]} [columns] - Column names to include (auto-detected from first row if omitted)
   * @param {boolean} [doEscapeHTML=true] - Whether to escape HTML entities in values
   * @returns {Exporter} Exporter instance with HTML result
   * @throws {Error} If data is invalid or contains unsupported types
   *
   * @example
   * Exporter.toHTML(data).download("table.html");
   * Exporter.toHTML(data, null, false).show(); // No HTML escaping
   */
  static toHTML(jsonData, columns, doEscapeHTML = true) {
    const escapeHTML = (val) => {
      if (val === undefined || val === null) return '';
      if (!doEscapeHTML) return val;
      return String(val)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    };

    const obj = Exporter.#validateAndSetInput(jsonData, columns);

    const colLen = obj.#columns.length;
    const htmlArr = ["<table border='1'>"];

    let rowArr = [];
    for (let i = 0; i < colLen; i++)
      rowArr.push(`<th>${escapeHTML(obj.#columns[i])}</th>`);

    htmlArr.push(`<tr>${rowArr.join("")}</tr>`);

    for (let i = 0; i < obj.#data.length; i++) {
      rowArr = [];
      for (let j = 0; j < colLen; j++) {
        rowArr.push(`<td>${escapeHTML(obj.#data[i][obj.#columns[j]])}</td>`);
      }
      htmlArr.push(`<tr>${rowArr.join("")}</tr>`);
    }
    htmlArr.push("</table>");

    obj.#result = htmlArr.join("");
    obj.#mimeType = "text/html";
    return obj;
  }

  /**
   * Exports data as CSV with proper escaping of special characters.
   * Handles quotes, commas, and newlines within values.
   * @param {Object[]} jsonData - Array of plain objects to export
   * @param {string[]} [columns] - Column names to include (auto-detected from first row if omitted)
   * @returns {Exporter} Exporter instance with CSV result
   * @throws {Error} If data is invalid or contains unsupported types
   *
   * @example
   * Exporter.toCSV(data).download("report.csv");
   * Exporter.toCSV(data, ["id", "name", "email"]).show();
   */
  static toCSV(jsonData, columns) {
    const escapeValue = val => {
      if (val === undefined || val === null)
        return '""';
      const str = String(val);
      if (str.includes('"') || str.includes(",") || str.includes("\n"))
        return `"${str.replace(/"/g, '""')}"`;
      return `"${str}"`;
    };

    const obj = Exporter.#validateAndSetInput(jsonData, columns);

    const colLen = obj.#columns.length;
    const csvArr = [];

    let rowArr = [];
    for (let i = 0; i < colLen; i++)
      rowArr.push(escapeValue(obj.#columns[i]));

    csvArr.push(rowArr.join(","));

    for (let i = 0; i < obj.#data.length; i++) {
      rowArr = [];
      for (let j = 0; j < colLen; j++) {
        rowArr.push(escapeValue(obj.#data[i][obj.#columns[j]]));
      }
      csvArr.push(rowArr.join(","));
    }

    obj.#result = csvArr.join("\n");
    obj.#mimeType = "text/csv";
    return obj;
  }

  /**
   * Exports data as XML with sanitized tag names.
   * Column names are converted to valid XML tags (spaces to underscores, invalid chars removed).
   * @param {Object[]} jsonData - Array of plain objects to export
   * @param {string[]} [columns] - Column names to include (auto-detected from first row if omitted)
   * @returns {Exporter} Exporter instance with XML result
   * @throws {Error} If data is invalid, contains unsupported types, or column names produce invalid XML tags
   *
   * @example
   * Exporter.toXML(data).download("data.xml");
   * Exporter.toXML(data, ["id", "name"]).show();
   */
  static toXML(jsonData, columns) {
    const escapeXML = (val, isAttr = false) => {
      if (val === undefined || val === null) return '';
      let s = String(val).replace(/&/g, '&amp;')
        .replace(/</g, '&lt;').replace(/>/g, '&gt;');
      if (isAttr)
        s = s.replace(/"/g, '&quot;').replace(/'/g, '&apos;');
      return s;
    };
    const sanitizeTag = (name) => {
      let tag = name.trim()
        .replace(/\s+/g, '_')  // All spaces to underscore
        .replace(/[^a-zA-Z0-9_.-]/g, '_');  // Remove invalid chars

      if (!/^[a-zA-Z_]/.test(tag))  // XML names cannot start with a digit, hyphen, period
        tag = `_${tag}`;

      if (/^xml/i.test(tag))  // Avoid reserved XML prefixes
        tag = `_${tag}`;

      return tag || '_';
    };

    const obj = Exporter.#validateAndSetInput(jsonData, columns);

    // Identify elements and attributes and generate base tags
    const tagInfo = obj.#columns.map(col => {
      const isAttr = col.startsWith('@');
      const name = isAttr ? col.slice(1) : col;
      const sanitizedTag = sanitizeTag(name);

      return {
        col,
        isAttr,
        name: sanitizedTag,
        natural: name === sanitizedTag
      };
    });

    // Generate unique XML tag names, prioritizing natural names
    const tagMap = new Map();

    for (const isAttr of [false, true]) {
      const group = tagInfo.filter(info => info.isAttr === isAttr);

      // Reserve naturally occurring names first
      const usedTags = new Set(
        group.filter(info => info.natural).map(info => info.name)
      );

      for (const info of group) {
        let tag = info.name;

        if (!info.natural) {
          let suffix = 2;

          while (usedTags.has(tag))
            tag = `${info.name}_${suffix++}`;

          usedTags.add(tag);
        }

        tagMap.set(info.col, {
          tag,
          isAttr: info.isAttr
        });
      }
    }

    const colLen = obj.#columns.length;
    const xmlArr = [`<?xml version="1.0" encoding="UTF-8"?><records>`];

    for (let i = 0; i < obj.#data.length; i++) {
      const attrArr = [];
      const rowArr = [];
      for (let j = 0; j < colLen; j++) {
        const col = obj.#columns[j];
        const { tag, isAttr } = tagMap.get(col);
        const val = escapeXML(obj.#data[i][col], isAttr);

        if (isAttr)
          attrArr.push(`${tag}="${val}"`);
        else
          rowArr.push(`<${tag}>${val}</${tag}>`)
      }
      xmlArr.push(`<row${attrArr.length ? " " + attrArr.join(" ") : ""}>${rowArr.join("")}</row>`);
    }
    xmlArr.push("</records>");

    obj.#result = xmlArr.join("");
    obj.#mimeType = "text/xml";
    return obj;
  }
}