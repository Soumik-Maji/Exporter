import { Exporter } from "../scripts/Exporter.js";
import { tmpdata as data } from "./fake-details.js";

export async function main() {
  console.log("original data");
  console.table(data);

  const successStat = data.filter(item => item.Status === "success")
  const successHTML = Exporter.toHTML(successStat);
  // console.log("Success");
  // console.table(successStat);
  // console.log(successHTML);
  const sData = successHTML.result;

  const notSuccessStat = data.filter(item => item.Status !== "success")
  const notSuccessHTML = Exporter.toHTML(notSuccessStat);
  // const notSuccessHTML = Exporter.toXLS(notSuccessStat);   // testing for wrong type
  // console.log("Not Success");
  // console.table(notSuccessStat);
  // console.log(notSuccessHTML);
  const nsData = notSuccessHTML.result;

  const passHTML = `<h2>Successful Runs</h2>${sData}<h2>UnSuccessful Runs</h2>${nsData}`;
  // console.log(passHTML);
  // document.body.innerHTML = passHTML;

  console.log("XLS from HTML");
  Exporter.toXLSfromHTML(passHTML)
    .show()
  // .download('table.xls', 'application/vnd.ms-excel');

}