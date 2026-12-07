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

function mostrarGatos() {
    const lista = document.querySelector("#lista-gatos");

    if (!lista) {
        return;
    }

    lista.innerHTML = "";

    gatos.forEach((gato) => {
        const item = document.createElement("li");
        item.textContent = `${gato.nome} - personalidade ${gato.personalidade}.`;
        lista.appendChild(item);
    });
}

function escolherGato() {
    const numero = Math.floor(Math.random() * gatos.length);
    const gato = gatos[numero];

    const resultado = document.querySelector("#resultado");

    if (gato.personalidade === "tranquila") {
        resultado.textContent =
            `${gato.nome} é conhecido por sua personalidade tranquila.`;
    } else {
        resultado.textContent =
            `${gato.nome} é conhecido por ser ${gato.personalidade}.`;
    }
}

function registrarVisita() {
    let visitas = Number(localStorage.getItem("visitasMundoDosGatos")) || 0;

    visitas++;

    localStorage.setItem("visitasMundoDosGatos", visitas);

    const contador = document.querySelector("#contador-visitas");

    if (contador) {
        contador.textContent =
            `Você já visitou esta página ${visitas} vez(es).`;
    }
}

function enviarFormulario(evento) {
    evento.preventDefault();

    const nome = document.querySelector("#nome").value;
    const mensagem = document.querySelector("#mensagem-formulario");

    if (mensagem) {
        mensagem.textContent =
            `Obrigado, ${nome}! Sua experiência foi registrada com sucesso.`;
    }

    document.querySelector("#formulario-gato").reset();
}

document.addEventListener("DOMContentLoaded", () => {
    registrarVisita();
    mostrarGatos();

    const botao = document.querySelector("#botao-gato");

    if (botao) {
        botao.addEventListener("click", escolherGato);
    }

    const formulario = document.querySelector("#formulario-gato");

    if (formulario) {
        formulario.addEventListener("submit", enviarFormulario);
    }
});
