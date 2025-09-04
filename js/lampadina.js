const lampIsOn = document.querySelector("#lampada-gialla");
const lampisOFf = document.querySelector("#lampada-bianca");
const onOffButton = document.getElementById("light-switch");

onOffButton.addEventListener("click", classSwtich);

function classSwtich() {
    lampisOFf.classList.remove("mostra");
    lampisOFf.classList.add("nascondi");
    lampIsOn.classList.remove("nascondi");
    lampIsOn.classList.add("mostra")
}


