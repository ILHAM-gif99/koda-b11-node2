import readline from "readline";
import {formatDate} from "./convert-moment.js";
import {manual} from "./convert-manual.js";
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function dash (){
    console.log("============ SELAMAT DATANG ============");
    const dash = ["1. Moment", "2. Tanpa Moment"];
    console.log("=== Pilih Menu ===");
    dash.forEach((item)=>{
        console.log(item);
        console.log("========================");
  });
  choiceDash();
}
function choiceDash(){
  rl.question("Pilihan kamu :", (answer)=>{
    switch (answer) {
      case  "1":
        formatDate(rl);
        break;
      case  "2":
        manual(rl);
        break;
      default:
        console.log("Pilihan tidak ada");
        choiceDash();
        break;
    }
  });
}
dash();