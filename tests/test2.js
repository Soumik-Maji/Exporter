import { Exporter } from "../scripts/Exporter.js";
import { tmpdata as data } from "./fake-details.js";

export async function main() {
  console.log("original data");
  console.table(data);

  const sStat = data.filter(item => item.Status === "success")
  const sHtml = Exporter.toHTML(sStat).result;

  const nsStat = data.filter(item => item.Status !== "success")
  const nsHtml = Exporter.toHTML(nsStat).result;

  const passHTML = `<h2>Successful Runs</h2>${sHtml}<h2>UnSuccessful Runs</h2>${nsHtml}`;
  // console.log(passHTML);
  document.body.innerHTML = passHTML;

  console.log("XLS from HTML");
  Exporter.toXLSfromHTML(passHTML)
    .show()
    // .download('table.xls')
    ;
}