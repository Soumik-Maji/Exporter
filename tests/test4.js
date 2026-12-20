import { download } from "../scripts/download.js";
import { Exporter } from "../scripts/Exporter.js";
import { tmpdata, xmlData1, xmlData2 } from "./fake-details.js";

export async function main() {
  // const cols = ["Serial Number", "Job Name", "Frequency", "Status"];

  const xd = tmpdata;

  console.table(xd);

  Exporter.toXML(xd).show()
    // .download("cl-data.json")
    ;
}