const dobozok = document.querySelectorAll(".dobozok");
const kiiras = document.querySelector("section p");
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
        event.target.textContent="X"
        
    }else{
        lista[i]="O";
        event.target.textContent="O"
    }
    lepes++
}
}






