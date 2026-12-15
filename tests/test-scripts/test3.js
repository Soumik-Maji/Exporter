import { Exporter } from "../../scripts/Exporter.js";
import { readJSON } from "./readFile.js";

export async function main() {
  const path = "./tests/resource/fake-details.json";
  const data = (await readJSON(path)).slice(2, 4);

  console.log("original data");
  console.table(data);

  console.log("normal JSON");
  Exporter.toJSON(data, ["Job Name", "Frequency", "Start Time", "End Time"]).show()
    // .download("data.json")
    ;

  console.log("NDJSON");
  Exporter.toNDJSON(data, ["Job Name", "Frequency", "Start Time", "End Time"]).show()
    // .download("data.ndjson")
    ;

  console.log("Columnar JSON");
  Exporter.toColumnarJSON(data, ["Job Name", "Frequency", "Start Time", "End Time"]).show()
    // .download("cl-data.json")
    ;


}