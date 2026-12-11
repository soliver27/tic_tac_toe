const dobozok = document.querySelectorAll(".dobozok");
const kiiras = document.querySelector("section p");
const ujjatek = document.querySelector("footer p");
let jatekVege = false;
let lista = ["_","_","_","_","_","_","_","_","_",];
let jatekos = "X";
let lepes = 1;
const nyerteskombo = [[0,1,2],[4,5,6],[7,8,9],[1,4,7],[2,5,8],[3,6,9],[1,5,9],[3,5,7]];
for (let index = 0; index < dobozok.length; index++) {
    dobozok[index].addEventListener("click", kattintas);
}

function kattintas(event){
    let i = Number(event.target.id)
    if(lista[i]=="_"){
    if(lepes % 2 !=0 ){
        lista[i]="X";
        event.target.textContent="X";
        kiiras.textContent="Az O játékos következik!";
        
    }else{
        lista[i]="O";
        event.target.textContent="O";
        kiiras.textContent="Az X játékos következik!";
    }
    lepes++
}
}

ujjatek.addEventListener("click", katt);

function katt() {
    lista = ["_", "_", "_", "_", "_", "_", "_", "_", "_"];
    lepes = 1;
    jatekVege = false;
    kiiras.textContent = "Az X játékos következik!";

    for (let index = 0; index < dobozok.length; index++) {
        dobozok[index].textContent = "";
    }
}



