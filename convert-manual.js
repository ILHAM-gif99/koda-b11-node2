export function manual (rl){
    rl.question("Tanggal: ", (answer) =>{
        let part = answer.split("-");
        let day = Number(part[0]);
        let month = Number(part[1]);
        let year = Number(part[2]);
        let date = new Date(year, month - 1, day);
        if(date.getDate() !== day || date.getMonth() !== month - 1 || date.getFullYear() !== year){
            console.log("Format tanggal salah");
            return manual(rl
            );
        }
        let hasil = day + "/" + month + "/" + year;

        console.log(hasil);
        rl.close();
    });
}

