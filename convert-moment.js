import moment from "moment";

export function formatDate(rl){
    rl.question("Tanggal: ", (answer) =>{
    let choice = moment(answer, "DD-MM-YYYY");
    if(!choice.isValid()){
        console.log("Format tanggal salah");
        formatDate(rl);
    }else{
        console.log(choice.format("DD/MM/YYYY"));
        rl.close();
    }
});
}

