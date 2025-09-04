
//PRIMA RISOLUZIONE

const lampIsOn = document.querySelector("#lampada-gialla");
const lampisOFf = document.querySelector("#lampada-bianca");
const onAndOffButton = document.getElementById("light-switch");

onAndOffButton.addEventListener("click", classSwtich);

function classSwtich() {
    lampisOFf.classList.remove("mostra");
    lampisOFf.classList.add("nascondi");
    lampIsOn.classList.remove("nascondi");
    lampIsOn.classList.add("mostra")
}


//SECONDA RISOLUZIONE

const lampadaSpenta = document.getElementById("lampada-bianca");
const lampadaAccesa = document.getElementById("lampada-gialla");
const onOffButton = document.getElementById("light-switch");


onOffButton.addEventListener("click", cambiaImmagine);

function cambiaImmagine (){

    if (lampadaSpenta.style.display !== "none"){
        lampadaSpenta.style.display ="none";
        lampadaAccesa.style.display= "block"
        onOffButton.textContent = "Spengi"
    }else {
        lampadaSpenta.style.display = "block";
        lampadaAccesa.style.display = "none";
        onOffButton.textContent = "Accendi"
    }
}