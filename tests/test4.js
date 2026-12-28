import { Exporter } from "../scripts/Exporter.js";
import { tmpdata, xmlData1, xmlData2 } from "./fake-details.js";

export async function main() {
  const cols = ["Serial Number", "Job Name", "Frequency", "Status"];

  const xd = xmlData2;

  console.table(xd);

  Exporter.toXML(xd).show()
    // .download("cl-data.json")
    ;
}