const gatos = [
    {
        nome: "Maine Coon",
        personalidade: "amigável"
    },
    {
        nome: "Siamês",
        personalidade: "comunicativa"
    },
    {
        nome: "Persa",
        personalidade: "tranquila"
    },
    {
        nome: "Ragdoll",
        personalidade: "carinhosa"
    }
];

function escolherGato() {
    const numero = Math.floor(Math.random() * gatos.length);
    const gato = gatos[numero];

    const resultado = document.querySelector("#resultado");

    if (gato.personalidade === "tranquila") {
        resultado.textContent = `${gato.nome} é conhecido por sua personalidade tranquila.`;
    } else {
        resultado.textContent = `${gato.nome} é conhecido por ser ${gato.personalidade}.`;
    }
}

function registrarVisita() {
    let visitas = Number(localStorage.getItem("visitasMundoDosGatos")) || 0;

    visitas++;

    localStorage.setItem("visitasMundoDosGatos", visitas);

    const contador = document.querySelector("#contador-visitas");

    if (contador) {
        contador.textContent = `Você já visitou esta página ${visitas} vez(es).`;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    registrarVisita();

    const botao = document.querySelector("#botao-gato");

    if (botao) {
        botao.addEventListener("click", escolherGato);
    }
});
