import { download } from "../scripts/download.js";
import { Exporter } from "../scripts/Exporter.js";
import { tmpdata } from "./fake-details.js";

export async function main() {
  const data = tmpdata.slice(2, 5);
  const cols = ["Serial Number", "Job Name", "Frequency", "Status"];

  console.log("original data");
  console.table(data, cols);

  console.log("normal JSON");
  Exporter.toJSON(data, cols).show()
    // .download("data.json")
    ;

  console.log("NDJSON");
  Exporter.toNDJSON(data, cols).show()
    // .download("data.ndjson")
    ;

  console.log("Columnar JSON");
  Exporter.toColumnarJSON(data, cols).show()
    // .download("cl-data.json")
    ;

  console.log("CSV");
  Exporter.toCSV(data, cols).show()
    // .download("cl-data.json")
    ;

  console.log("XML");
  Exporter.toXML(data, cols).show()
    // .download("cl-data.json")
    ;

  // download("", "abc", "abcd")
}