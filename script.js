const devises = [
    {
        nom: "Euro",
        taux: 1,
    },

    {
        nom: "Livre Sterling",
        taux: 0.87 // 1 euro = 0.87 Livre sterling
    },

    {
        nom: "Dollar Américain (USD)",
        taux: 1.20 // 1 Euro = 1.20 Dollar
    },

    {
        nom: "Rand Sud-Africain (ZAR)",
        taux: 19.05 // 1 Euro = 19.05 Rand
    },

    {
        nom: "Franc Congolais (CDF)",
        taux: 2745 // 1 Euro = ~2745 Francs Congolais 
    },
];

const inputstart = document.getElementById("input-start");
const inputfinish = document.getElementById("input-finish");

const selecteurStart = document.getElementById("selecteurStart");
const selecteurFinish = document.getElementById("selecteurFinish");

const boutonInverserDevises = document.getElementById("bouton-inverser-devises");

function verifierDevise() {
    if (selectStart.value === selectFinsh.value) {

        if (selectFinish.selectedIndex < selectFinish.options.length - 1) 
            {selectfinish.selectedIndex++;} 
        else 
            {selectFinish.selectedIndex--;}
    }
}

function init() {
    for (let i = 0; i < devises.length; i++) {
        const option = document.createElement("option");
        option.value = devises[i].taux;
        option.innerText = devises[i].nom;
        selecteurStart.appendChild(option);
    }
    for (let i = 0; i < devises.length; i++) {
        const option = document.createElement("option");
        option.value = devises[i].taux;
        option.innerText = devises[i].nom;
        selecteurFinish.appendChild(option);
    }
    selecteurStart.selectedIndex = 0;
    selecteurFinish.selectedIndex = 1;

    convertir();
}

init();
function convertir() {

    let montant = parseFloat(inputstart.value);

    const tauxStart = parseFloat(selecteurStart.value);
    const tauxFinish = parseFloat(selecteurFinish.value);



    const resultat = (montant / tauxStart) * tauxFinish;
    inputfinish.value = resultat.toFixed(2);
}
inputstart.addEventListener('input', convertir);
selecteurStart.addEventListener('change', convertir);
selecteurFinish.addEventListener('change', convertir);