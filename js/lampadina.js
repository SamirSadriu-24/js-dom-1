
//PRIMA RISOLUZIONE

// const lampIsOn = document.querySelector("#lampada-gialla");
// const lampisOFf = document.querySelector("#lampada-bianca");
// const onOffButton = document.getElementById("light-switch");

// onOffButton.addEventListener("click", classSwtich);

// // function classSwtich() {
// //     lampisOFf.classList.remove("mostra");
// //     lampisOFf.classList.add("nascondi");
// //     lampIsOn.classList.remove("nascondi");
// //     lampIsOn.classList.add("mostra")
// // }


//SECONDA RISOLUZIONE

const lampadaSpenta = document.getElementById("lampada-bianca");
const lampadaAccesa = document.getElementById("lampada-gialla");
const onOffButton = document.getElementById("light-switch");

const immagini = ["lampada-bianca", "lampada-gialla"]

onOffButton.addEventListener("click", cambiaImmagine);

function cambiaImmagine (lampadaSpenta, immagini){
    if (lampadaSpenta.id = immagini[0]){
        immgini[0] === immagini[1];
    }else if (lampadaSpenta.id === immagini[1]){
        immagini[1] = immagini[0];
    }
}

console.log(immagini);
console.log(lampadaSpenta);
console.log(lampadaAccesa.src)
console.log(typeof(lampadaSpenta.id))
console.log(typeof(lampadaAccesa.id))
console.log(typeof(immagini[1]))
