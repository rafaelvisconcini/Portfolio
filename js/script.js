function marcarPaginaAtual() {
    
    let paginaAtual = window.location.pathname.split("/").pop();
    if (paginaAtual === "") {
        paginaAtual = "index.html";
    }

    const linksMenu = document.querySelectorAll(".menu a");
    linksMenu.forEach(function (link) {
        if (link.getAttribute("href") === paginaAtual) {
            link.classList.add("ativo");
        }
    });
}

function configurarMenuCelular() {
    const botaoMenu = document.querySelector("#botao-menu");
    const menu = document.querySelector(".menu");

    botaoMenu.addEventListener("click", function () {
        menu.classList.toggle("aberto");

        if (menu.classList.contains("aberto")) {
            botaoMenu.textContent = "✕";
        } else {
            botaoMenu.textContent = "☰";
        }
    });
}

function aplicarTema(tema) {
    const botaoTema = document.querySelector("#botao-tema");

    if (tema === "claro") {
        document.body.classList.add("tema-claro");
        botaoTema.textContent = "🌙";
    } else {
        document.body.classList.remove("tema-claro");
        botaoTema.textContent = "☀️";
    }
}

function configurarTema() {
    const botaoTema = document.querySelector("#botao-tema");

    
    let temaSalvo = localStorage.getItem("tema");
    if (temaSalvo === null) {
        temaSalvo = "escuro";
    }
    aplicarTema(temaSalvo);

    botaoTema.addEventListener("click", function () {
        let novoTema;
        if (document.body.classList.contains("tema-claro")) {
            novoTema = "escuro";
        } else {
            novoTema = "claro";
        }
        aplicarTema(novoTema);
        localStorage.setItem("tema", novoTema);
    });
}

function configurarVoltarTopo() {
    const botaoTopo = document.querySelector("#voltar-topo");

    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            botaoTopo.classList.add("visivel");
        } else {
            botaoTopo.classList.remove("visivel");
        }
    });

    botaoTopo.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

function mostrarAnoAtual() {
    const spanAno = document.querySelector("#ano-atual");
    spanAno.textContent = new Date().getFullYear();
}

function filtrarProjetos(categoria) {
    const cards = document.querySelectorAll(".card-projeto");
    let quantidadeVisivel = 0;

    cards.forEach(function (card) {
        const categoriasDoCard = card.dataset.categoria;

        if (categoria === "todos" || categoriasDoCard.includes(categoria)) {
            card.classList.remove("escondido");
            quantidadeVisivel++;
        } else {
            card.classList.add("escondido");
        }
    });

    const contador = document.querySelector("#contador-projetos");
    contador.textContent = "Mostrando " + quantidadeVisivel + " de " + cards.length + " projetos";
}

function configurarFiltros() {
    const botoesFiltro = document.querySelectorAll(".filtro");
    if (botoesFiltro.length === 0) {
        return; 
    }

    botoesFiltro.forEach(function (botao) {
        botao.addEventListener("click", function () {
            botoesFiltro.forEach(function (b) {
                b.classList.remove("ativo");
            });
            botao.classList.add("ativo");

            filtrarProjetos(botao.dataset.filtro);
        });
    });

    filtrarProjetos("todos");
}

function mostrarErro(campo, mensagem) {
    const spanErro = document.querySelector("#erro-" + campo.id);
    spanErro.textContent = mensagem;

    if (mensagem === "") {
        campo.classList.remove("erro");
    } else {
        campo.classList.add("erro");
    }
}

function validarFormulario(evento) {
    evento.preventDefault(); 

    const nome = document.querySelector("#nome");
    const email = document.querySelector("#email");
    const assunto = document.querySelector("#assunto");
    const mensagem = document.querySelector("#mensagem");
    let formularioValido = true;

    if (nome.value.trim().length < 3) {
        mostrarErro(nome, "Digite seu nome (mínimo 3 letras).");
        formularioValido = false;
    } else {
        mostrarErro(nome, "");
    }

    if (!email.value.includes("@") || !email.value.includes(".")) {
        mostrarErro(email, "Digite um e-mail válido.");
        formularioValido = false;
    } else {
        mostrarErro(email, "");
    }

    if (assunto.value === "") {
        mostrarErro(assunto, "Escolha um assunto.");
        formularioValido = false;
    } else {
        mostrarErro(assunto, "");
    }

    if (mensagem.value.trim().length < 10) {
        mostrarErro(mensagem, "A mensagem precisa ter pelo menos 10 caracteres.");
        formularioValido = false;
    } else {
        mostrarErro(mensagem, "");
    }

    if (formularioValido) {
        
        const alertaAntigo = document.querySelector(".alerta-sucesso");
        if (alertaAntigo !== null) {
            alertaAntigo.remove();
        }

        const alerta = document.createElement("p");
        alerta.classList.add("alerta-sucesso");
        alerta.textContent = "Obrigado, " + nome.value.trim() + "! Sua mensagem sobre \"" +
            assunto.options[assunto.selectedIndex].text + "\" foi registrada. Responderei em breve.";

        evento.target.appendChild(alerta);
        evento.target.reset();
        atualizarContador();
    }
}

function atualizarContador() {
    const mensagem = document.querySelector("#mensagem");
    const contador = document.querySelector("#contador-caracteres");
    contador.textContent = mensagem.value.length + " / 500 caracteres";
}

function configurarFormulario() {
    const formulario = document.querySelector("#formulario-contato");
    if (formulario === null) {
        return; 
    }

    formulario.addEventListener("submit", validarFormulario);
    document.querySelector("#mensagem").addEventListener("input", atualizarContador);
}

document.addEventListener("DOMContentLoaded", function () {
    marcarPaginaAtual();
    configurarMenuCelular();
    configurarTema();
    configurarVoltarTopo();
    mostrarAnoAtual();

    configurarFiltros();
    configurarFormulario();
});
