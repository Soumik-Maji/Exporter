import { download } from "../../scripts/download.js";
import { Exporter } from "../../scripts/Exporter.js";
import { tmpdata } from "../resource/fake-details.js";

export async function main() {
  const data = tmpdata.slice(2, 4);

  console.log("original data");
  console.table(data);

  console.log("normal JSON");
  Exporter.toJSON(data, ["Job Name", "Frequency", "Status"]).show()
    // .download("data.json")
    ;

  console.log("NDJSON");
  Exporter.toNDJSON(data, ["Job Name", "Frequency", "Status"]).show()
    // .download("data.ndjson")
    ;

  console.log("Columnar JSON");
  Exporter.toColumnarJSON(data, ["Job Name", "Frequency", "Status"]).show()
    // .download("cl-data.json")
    ;

  console.log("CSV");
  Exporter.toCSV(data, ["Job Name", "Frequency", "Status"]).show()
    // .download("cl-data.json")
    ;

  console.log("XML");
  Exporter.toXML(data, ["Job Name", "Frequency", "Status"]).show()
    // .download("cl-data.json")
    ;

  // download("", "abc", "abcd")
}