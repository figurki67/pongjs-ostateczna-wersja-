let pole;
let szerokoscpola = 500;
let wysokoscpola = 500;
let context = null;

let szerokoscGracza = 10;
let wysokoscGracza = 50;
let predkoscGraczaY = 0;
let czygrawystartowała = false


let gracz1 = {
    x : 10,
    y : wysokoscpola /2,
    width : szerokoscGracza,
    height : wysokoscGracza,
    velocityY : predkoscGraczaY

}
let gracz2 = {
    x : szerokoscpola - szerokoscGracza - 10,
    y : wysokoscpola /2,
    width : szerokoscGracza,
    height : wysokoscGracza,
    velocityY : predkoscGraczaY

}

let gracz1Wynik = parseInt(localStorage.getItem("g1")|| 0);
let gracz2Wynik = parseInt(localStorage.getItem("g2")|| 0);

//pilka
let szerokoscpilki = 10;
let wysokoscpilki = 10;
let pilka = {
    x : szerokoscpola/2,
    y : wysokoscpola/2,
    width : szerokoscpilki,
    height : wysokoscpilki,
    velocityX : 0,
    velocityY : 0

}
window.onload = function() {
    pole = document.getElementById("pole");
    pole.height = wysokoscpola;
    pole.width = szerokoscpola;
    pole.style.width = szerokoscpola + "px";
    pole.style.height = wysokoscpola + "px";

    context = pole.getContext("2d");
    context.fillStyle = "#616161";

    requestAnimationFrame(aktualizacja);

    window.addEventListener("keydown", ruchGraczy);
    window.addEventListener("keyup", stopGraczy);
}

function aktualizacja() {
    context.clearRect(0,0, szerokoscpola, wysokoscpola);
    requestAnimationFrame(aktualizacja);
    context.fillStyle = "#616161";


    if (czygrawystartowała == false) {
        context.fillStyle = "#616161";
        context.fillRect(0, 0, szerokoscpola, wysokoscpola);
        context.fillStyle = "white";
        context.font = "30px sans-serif";
        context.textAlign = "center";
        context.fillText("Naciśnij spacje aby rozpocząć", szerokoscpola/2, wysokoscpola/2);
        context.fillText("Wyniki z poprzedniej gry : " + gracz1Wynik + "|" + gracz2Wynik, szerokoscpola/2, wysokoscpola/2 + 50);
        return; 
    }
    //Gracz 1
    context.fillRect(gracz1.x, gracz1.y, gracz1.width, gracz1.height);

    //Gracz 2
    context.fillRect(gracz2.x, gracz2.y, gracz2.width, gracz2.height);

    //pilka
    context.fillStyle = "white";
    
    pilka.x += pilka.velocityX;

    pilka.y += pilka.velocityY


    if (pilka.y <= 0 || (pilka.y + pilka.height >= wysokoscpola)) {
        pilka.velocityY *= -1;
    }

    context.fillRect(pilka.x, pilka.y, pilka.width, pilka.height);

    let nextGracz1Y = gracz1.y + gracz1.velocityY;
        if (!zadaleko(nextGracz1Y)) {
        gracz1.y = nextGracz1Y;
    }
    let nextGracz2Y = gracz2.y + gracz2.velocityY;
        if (!zadaleko(nextGracz2Y)) {
        gracz2.y = nextGracz2Y;
    }

    if (wykryjkolizje(pilka, gracz1)) {
        if (pilka.x <= gracz1.x + gracz1.width) { 
            pilka.velocityX *= -1;   
        }
    }
    else if (wykryjkolizje(pilka, gracz2)) {
        if (pilka.x + szerokoscpilki >= gracz2.x) { 
            pilka.velocityX *= -1;  
        }
    }

    if (pilka.x < 0) {
        gracz1Wynik++;
        resetujGre(1);
    }
    else if (pilka.x + szerokoscpilki > szerokoscpola) {
        gracz2Wynik++;
        resetujGre(-1);
    }

    context.font = "45px sans-serif";
    context.fillText(gracz1Wynik, szerokoscpola/5, 45);
    context.fillText(gracz2Wynik, szerokoscpola*4/5 - 45, 45);
    for (let i = 10; i < wysokoscpola; i += 25) { 
        context.fillRect(szerokoscpola / 2 - 10, i, 5, 5); 
    }




}

function zadaleko(yPosition) {
    return(yPosition < 0 || yPosition + wysokoscGracza > wysokoscpola);
}

function stopGraczy(e) {
    console.log(e.code);
    //Gracz 1
    if (e.code == "KeyW"){
        gracz1.velocityY = 0;
    }
    else if (e.code == "KeyS"){
        gracz1.velocityY = 0;
    }

    //Gracz 2
    if (e.code == "ArrowUp" ) {
        gracz2.velocityY = 0;
    }
    else if (e.code == "ArrowDown") {
        gracz2.velocityY = 0;
    } 
}
function wykryjkolizje(a,b) {
    return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}
function ruchGraczy(e) {
    //Gracz 1
    if (e.code == "KeyW"){
        gracz1.velocityY = -3;
    }
    else if (e.code == "KeyS"){
        gracz1.velocityY = 3;
    }

    //Gracz 2
    if (e.code == "ArrowUp") {
        gracz2.velocityY = -3;
    }
    else if (e.code == "ArrowDown") {
        gracz2.velocityY = 3;
    } 
    if (e.code == "Space" && czygrawystartowała == false) {
        czygrawystartowała = true;
        pilka.velocityX = 1;
        pilka.velocityY = 2;
        gracz1Wynik = 0;
        gracz2Wynik = 0;
    }
    


}

function resetujGre(direction) {
    localStorage.setItem("g1", gracz1Wynik);
    localStorage.setItem("g2", gracz2Wynik);
    pilka = {
        x : szerokoscpola/2,
        y : wysokoscpola/2,
        width: szerokoscpilki,
        height: wysokoscpilki,
        velocityX : direction,
        velocityY : 2
    }
}