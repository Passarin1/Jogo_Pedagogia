
(() => {
  "use strict";

  // ==========================================
  // 1. CONFIGURAÇÃO DAS FASES
  // ==========================================

  const FASES = [
    {
      id: 1,
      nome: "Aprender",
      titulo: "Conhecendo as letras",
      emoji: "📖",
      descricao: "Conheça os grafemas, os nomes das letras e exemplos de palavras."
    },
    {
      id: 2,
      nome: "Reconhecer",
      titulo: "Qual é a letra?",
      emoji: "🔎",
      descricao: "Ouça uma palavra e identifique seu som inicial."
    },
    {
      id: 3,
      nome: "Associar",
      titulo: "Sons e palavras",
      emoji: "🧩",
      descricao: "Encontre outra palavra que começa com o mesmo som."
    },
    {
      id: 4,
      nome: "Escrever",
      titulo: "Praticando as letras",
      emoji: "✏️",
      descricao: "Ouça uma palavra e escreva a letra inicial."
    },
    {
      id: 5,
      nome: "Montar palavras",
      titulo: "Monte a palavra!",
      emoji: "🧠",
      descricao: "Observe a imagem e organize as letras para formar a palavra."
    }
  ];

  // ==========================================
  // 2. BANCO DE LETRAS
  // ==========================================

  // Grafema: representação escrita.
  // Fonema: unidade sonora da fala.
  //
  // O áudio utiliza palavras completas.
  // A pronúncia de letras isoladas pode variar
  // conforme o contexto e a região.

  const LETRAS = [
    { letra: "A", nome: "A", palavra: "Abelha", som: "/a/" },
    { letra: "B", nome: "Bê", palavra: "Bola", som: "/b/" },
    { letra: "C", nome: "Cê", palavra: "Casa", som: "/k/" },
    { letra: "D", nome: "Dê", palavra: "Dado", som: "/d/" },
    { letra: "E", nome: "E", palavra: "Elefante", som: "/e/" },
    { letra: "F", nome: "Éfe", palavra: "Foca", som: "/f/" },
    { letra: "G", nome: "Gê", palavra: "Gato", som: "/g/" },
    {
      letra: "H",
      nome: "Agá",
      palavra: "Hotel",
      som: "Não possui som próprio nessa palavra",
      observacao: "O H inicial de hotel não representa um som."
    },
    { letra: "I", nome: "I", palavra: "Ilha", som: "/i/" },
    { letra: "J", nome: "Jota", palavra: "Janela", som: "/ʒ/" },
    {
      letra: "K",
      nome: "Cá",
      palavra: "Ketchup",
      som: "/k/",
      observacao: "O K aparece principalmente em palavras de outras línguas e nomes próprios."
    },
    { letra: "L", nome: "Éle", palavra: "Livro", som: "/l/" },
    { letra: "M", nome: "Ême", palavra: "Mochila", som: "/m/" },
    { letra: "N", nome: "Êne", palavra: "Navio", som: "/n/" },
    { letra: "O", nome: "O", palavra: "Ovo", som: "/o/" },
    { letra: "P", nome: "Pê", palavra: "Pato", som: "/p/" },
    {
      letra: "Q",
      nome: "Quê",
      palavra: "Queijo",
      som: "/k/",
      observacao: "Em queijo, o Q aparece junto do U."
    },
    {
      letra: "R",
      nome: "Érre",
      palavra: "Rato",
      som: "Som inicial de R",
      observacao: "A pronúncia do R pode variar conforme a região."
    },
    { letra: "S", nome: "Ésse", palavra: "Sapo", som: "/s/" },
    { letra: "T", nome: "Tê", palavra: "Tatu", som: "/t/" },
    { letra: "U", nome: "U", palavra: "Uva", som: "/u/" },
    { letra: "V", nome: "Vê", palavra: "Vaca", som: "/v/" },
    {
      letra: "W",
      nome: "Dáblio",
      palavra: "Wi-Fi",
      som: "Depende da palavra",
      observacao: "O W aparece em palavras estrangeiras e nomes como Wi-Fi e WhatsApp."
    },
    {
      letra: "X",
      nome: "Xis",
      palavra: "Xícara",
      som: "/ʃ/",
      observacao: "A letra X pode representar sons diferentes em outras palavras."
    },
    {
      letra: "Y",
      nome: "Ípsilon",
      palavra: "YouTube",
      som: "Depende da palavra",
      observacao: "O Y aparece principalmente em palavras estrangeiras e nomes próprios."
    },
    { letra: "Z", nome: "Zê", palavra: "Zebra", som: "/z/" }
  ];

  // ==========================================
  // 3. BANCO DE PRÁTICA
  // ==========================================

  // Nesta parte usamos exemplos com relações
  // iniciais mais simples para as atividades.

  const PRATICA = [
    {
      letra: "A",
      palavra: "Abelha",
      som: "/a/",
      associacao: "Avião"
    },
    {
      letra: "B",
      palavra: "Bola",
      som: "/b/",
      associacao: "Banana"
    },
    {
      letra: "C",
      palavra: "Casa",
      som: "/k/",
      associacao: "Cama"
    },
    {
      letra: "D",
      palavra: "Dado",
      som: "/d/",
      associacao: "Doce"
    },
    {
      letra: "F",
      palavra: "Foca",
      som: "/f/",
      associacao: "Fita"
    },
    {
      letra: "G",
      palavra: "Gato",
      som: "/g/",
      associacao: "Galo"
    },
    {
      letra: "J",
      palavra: "Janela",
      som: "/ʒ/",
      associacao: "Jogo"
    },
    {
      letra: "L",
      palavra: "Livro",
      som: "/l/",
      associacao: "Lápis"
    },
    {
      letra: "M",
      palavra: "Mochila",
      som: "/m/",
      associacao: "Mesa"
    },
    {
      letra: "N",
      palavra: "Navio",
      som: "/n/",
      associacao: "Nariz"
    },
    {
      letra: "P",
      palavra: "Pato",
      som: "/p/",
      associacao: "Panela"
    },
    {
      letra: "S",
      palavra: "Sapo",
      som: "/s/",
      associacao: "Suco"
    },
    {
      letra: "T",
      palavra: "Tatu",
      som: "/t/",
      associacao: "Tomate"
    },
    {
      letra: "V",
      palavra: "Vaca",
      som: "/v/",
      associacao: "Vestido"
    },
    {
      letra: "Z",
      palavra: "Zebra",
      som: "/z/",
      associacao: "Zero"
    }
  ];

  // ==========================================
  // 4. BANCO DE PALAVRAS DA FASE 5
  // ==========================================

  // As imagens são carregadas pela internet.
  // Caso uma imagem não carregue, o texto alternativo
  // continua identificando a atividade.

  const PALAVRAS = [
    {
      palavra: "BOLA",
      imagem: "soccer ball",
      descricao: "Uma bola"
    },
    {
      palavra: "CASA",
      imagem: "small house",
      descricao: "Uma casa"
    },
    {
      palavra: "DADO",
      imagem: "dice",
      descricao: "Um dado"
    },
    {
      palavra: "GATO",
      imagem: "cat",
      descricao: "Um gato"
    },
    {
      palavra: "LIVRO",
      imagem: "book",
      descricao: "Um livro"
    },
    {
      palavra: "MESA",
      imagem: "wooden table",
      descricao: "Uma mesa"
    },
    {
      palavra: "PATO",
      imagem: "duck",
      descricao: "Um pato"
    },
    {
      palavra: "SAPO",
      imagem: "frog",
      descricao: "Um sapo"
    },
    {
      palavra: "TATU",
      imagem: "armadillo",
      descricao: "Um tatu"
    },
    {
      palavra: "UVA",
      imagem: "grapes",
      descricao: "Um cacho de uvas"
    },
    {
      palavra: "VACA",
      imagem: "cow",
      descricao: "Uma vaca"
    },
    {
      palavra: "BANANA",
      imagem: "banana",
      descricao: "Uma banana"
    },
    {
      palavra: "MOCHILA",
      imagem: "school backpack",
      descricao: "Uma mochila"
    },
    {
      palavra: "TOMATE",
      imagem: "tomato",
      descricao: "Um tomate"
    },
    {
      palavra: "FOCA",
      imagem: "seal animal",
      descricao: "Uma foca"
    }
  ];

  // ==========================================
  // 5. ARMAZENAMENTO
  // ==========================================

  const STORAGE_KEY = "jogoFonemasResultadosV12";
  const PROGRESS_KEY = "jogoFonemasProgressoV12";
  const NAME_KEY = "jogoFonemasNomeAlunoV12";

  const $ = (id) => document.getElementById(id);

  const screens = [
    "tela-inicial",
    "tela-como-jogar",
    "tela-selecao",
    "tela-jogo",
    "tela-resultado",
    "tela-professor"
  ];

  // ==========================================
  // 6. VARIÁVEIS DO JOGO
  // ==========================================

  let faseAtual = 1;
  let indice = 0;

  let perguntasAtuais = [];
  let selecao = null;
  let respondida = false;

  let acertosPartida = 0;
  let errosPartida = 0;

  let nomeAluno = localStorage.getItem(NAME_KEY) || "";

  // Variáveis da montagem de palavras.
  let letrasDisponiveis = [];
  let letrasMontadas = [];

  // ==========================================
  // 7. NAVEGAÇÃO
  // ==========================================

  function mostrarTela(id) {
    screens.forEach((screenId) => {
      $(screenId).classList.toggle(
        "hidden",
        screenId !== id
      );
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function abrirModal(titulo, texto) {
    $("modal-titulo").textContent = titulo;
    $("modal-texto").textContent = texto;

    const modal = $("modal-mensagem");

    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      alert(`${titulo}\n\n${texto}`);
    }
  }

  // ==========================================
  // 8. ÁUDIO
  // ==========================================

  function falarTexto(texto) {
    if (!("speechSynthesis" in window)) {
      abrirModal(
        "Áudio indisponível",
        "Seu navegador não oferece suporte à voz sintetizada."
      );
      return;
    }

    window.speechSynthesis.cancel();

    const fala = new SpeechSynthesisUtterance(texto);

    fala.lang = "pt-BR";
    fala.rate = 0.85;
    fala.pitch = 1;

    const vozes = window.speechSynthesis.getVoices();

    const vozPortugues = vozes.find((voz) =>
      voz.lang &&
      voz.lang.toLowerCase().startsWith("pt-br")
    ) || vozes.find((voz) =>
      voz.lang &&
      voz.lang.toLowerCase().startsWith("pt")
    );

    if (vozPortugues) {
      fala.voice = vozPortugues;
    }

    window.speechSynthesis.speak(fala);
  }

  function reproduzirAudio(item) {
    if (!item) return;

    // Sempre falamos a palavra completa.
    // Não tratamos o nome da letra como fonema.

    falarTexto(item.palavra);
  }

  // ==========================================
  // 9. FUNÇÕES AUXILIARES
  // ==========================================

  function embaralhar(lista) {
    const copia = [...lista];

    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [copia[i], copia[j]] = [
        copia[j],
        copia[i]
      ];
    }

    return copia;
  }

  function lerResultados() {
    try {
      return JSON.parse(
        localStorage.getItem(STORAGE_KEY)
      ) || [];
    } catch {
      return [];
    }
  }

  function progressoSalvo() {
    try {
      return JSON.parse(
        localStorage.getItem(PROGRESS_KEY)
      ) || {
        concluidas: []
      };
    } catch {
      return {
        concluidas: []
      };
    }
  }

  function salvarProgresso() {
    const progresso = progressoSalvo();

    if (!progresso.concluidas.includes(faseAtual)) {
      progresso.concluidas.push(faseAtual);
    }

    localStorage.setItem(
      PROGRESS_KEY,
      JSON.stringify(progresso)
    );
  }

  function escapar(texto) {
    return String(texto).replace(
      /[&<>"']/g,
      caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[caractere]
    );
  }

  function imagemPalavra(item, tamanho = 320) {
    const busca = encodeURIComponent(item.imagem);

    const url =
      `https://loremflickr.com/${tamanho}/${tamanho}/${busca}`;

    return `
      <div class="word-image">
        <img
          src="${url}"
          alt="${escapar(item.descricao)}"
          loading="lazy"
          onerror="
            this.style.display='none';
            this.parentElement.classList.add('image-fallback');
          "
        >
        <span class="image-fallback-text">
          ${escapar(item.descricao)}
        </span>
      </div>
    `;
  }

  // ==========================================
  // 10. SELEÇÃO DAS FASES
  // ==========================================

  function renderizarFases() {
    const progresso = progressoSalvo();

    $("lista-fases").innerHTML = FASES.map((fase) => {
      const concluida =
        progresso.concluidas.includes(fase.id);

      return `
        <button
          class="phase-card"
          data-fase="${fase.id}"
          type="button"
        >
          <span class="phase-emoji">
            ${fase.emoji}
          </span>

          <h3>${fase.id}. ${fase.nome}</h3>

          <p>${fase.descricao}</p>

          <span class="phase-status">
            ${concluida ? "✓ Concluída" : "Disponível"}
          </span>
        </button>
      `;
    }).join("");

    $("lista-fases")
      .querySelectorAll("[data-fase]")
      .forEach((botao) => {
        botao.addEventListener("click", () => {
          iniciarFase(Number(botao.dataset.fase));
        });
      });

    const concluidas = progresso.concluidas.length;

    $("progresso-jornada").innerHTML = `
      <div class="progress-info">
        <span>Seu progresso</span>
        <strong>${concluidas} de 5 atividades concluídas</strong>
      </div>

      <div class="question-progress">
        <div style="width:${(concluidas / 5) * 100}%"></div>
      </div>
    `;
  }

  // ==========================================
  // 11. INICIAR UMA FASE
  // ==========================================

  function iniciarFase(id) {
    faseAtual = id;
    indice = 0;

    selecao = null;
    respondida = false;

    acertosPartida = 0;
    errosPartida = 0;

    letrasDisponiveis = [];
    letrasMontadas = [];

    if (faseAtual === 1) {
      perguntasAtuais = embaralhar(LETRAS);
    } else if (faseAtual === 2 || faseAtual === 4) {
      perguntasAtuais = embaralhar(PRATICA);
    } else if (faseAtual === 3) {
      perguntasAtuais = embaralhar(PRATICA);
    } else {
      perguntasAtuais = embaralhar(PALAVRAS);
    }

    mostrarTela("tela-jogo");
    renderizarPergunta();
  }

  // ==========================================
  // 12. ALTERNATIVAS DE LETRAS
  // ==========================================

  function construirAlternativasLetras(item) {
    const outras = embaralhar(
      PRATICA.filter(
        opcao => opcao.letra !== item.letra
      )
    ).slice(0, 3);

    const alternativas = embaralhar([
      item.letra,
      ...outras.map(opcao => opcao.letra)
    ]);

    return `
      <div class="choices">
        ${alternativas.map(letra => `
          <button
            class="choice ${selecao === letra ? "selected" : ""}"
            data-resposta="${letra}"
            type="button"
          >
            ${letra}
          </button>
        `).join("")}
      </div>
    `;
  }

  // ==========================================
  // 13. ALTERNATIVAS DE PALAVRAS
  // ==========================================

  function construirAlternativasPalavras(item) {
    const outras = embaralhar(
      PRATICA.filter(
        opcao => opcao.letra !== item.letra
      )
    ).slice(0, 3);

    const alternativas = embaralhar([
      {
        palavra: item.associacao,
        correta: true
      },
      ...outras.map(opcao => ({
        palavra: opcao.associacao,
        correta: false
      }))
    ]);

    return `
      <div class="choices word-choices">
        ${alternativas.map(opcao => `
          <button
            class="choice"
            data-resposta="${escapar(opcao.palavra)}"
            type="button"
          >
            ${escapar(opcao.palavra)}
          </button>
        `).join("")}
      </div>
    `;
  }

  // ==========================================
  // 14. MONTAGEM DE PALAVRAS
  // ==========================================

  function prepararLetras(item) {
    const palavra = item.palavra.split("");

    const extras = embaralhar(
      "ABCDEFLMNOPRSTUV"
        .split("")
        .filter(letra => !palavra.includes(letra))
    ).slice(0, 3);

    letrasDisponiveis = embaralhar([
      ...palavra,
      ...extras
    ].map((letra, id) => ({
      id,
      letra
    })));

    letrasMontadas = [];
  }

  function renderizarMontagem(item) {
    const area = $("area-montagem");

    if (!area) return;

    const palavra = item.palavra.split("");

    const espacos = palavra.map((letra, posicao) => {
      const indiceSelecionado = letrasMontadas[posicao];

      const valor = indiceSelecionado !== undefined
        ? letrasDisponiveis[indiceSelecionado].letra
        : "";

      return `
        <button
          type="button"
          class="letter-slot ${valor ? "filled" : ""}"
          data-slot="${posicao}"
          aria-label="Espaço ${posicao + 1}"
        >
          ${valor || "_"}
        </button>
      `;
    }).join("");

    const banco = letrasDisponiveis.map((itemLetra, posicao) => {
      const usada = letrasMontadas.includes(posicao);

      return `
        <button
          type="button"
          class="letter-tile ${usada ? "used" : ""}"
          data-letra-index="${posicao}"
          ${usada ? "disabled" : ""}
        >
          ${itemLetra.letra}
        </button>
      `;
    }).join("");

    area.innerHTML = `
      <div class="word-slots">
        ${espacos}
      </div>

      <p class="letter-instruction">
        Selecione as letras na ordem correta.
      </p>

      <div class="letter-bank">
        ${banco}
      </div>

      <button
        type="button"
        class="btn btn-ghost"
        id="btn-limpar-palavra"
      >
        Limpar letras
      </button>
    `;

    area.querySelectorAll("[data-letra-index]").forEach((botao) => {
      botao.addEventListener("click", () => {
        if (respondida) return;

        const posicao = Number(botao.dataset.letraIndex);

        if (letrasMontadas.length >= palavra.length) return;

        if (letrasMontadas.includes(posicao)) return;

        letrasMontadas.push(posicao);

        renderizarMontagem(item);
      });
    });

    area.querySelectorAll("[data-slot]").forEach((botao) => {
      botao.addEventListener("click", () => {
        if (respondida) return;

        const posicao = Number(botao.dataset.slot);

        if (letrasMontadas[posicao] === undefined) return;

        letrasMontadas.splice(posicao, 1);

        renderizarMontagem(item);
      });
    });

    $("btn-limpar-palavra").addEventListener("click", () => {
      if (respondida) return;

      letrasMontadas = [];

      renderizarMontagem(item);
    });
  }

  // ==========================================
  // 15. MOSTRAR UMA PERGUNTA
  // ==========================================

  function renderizarPergunta() {
    const item = perguntasAtuais[indice];
    const fase = FASES[faseAtual - 1];

    selecao = null;
    respondida = false;

    $("fase-atual-label").textContent =
      `${fase.emoji} ${fase.nome}`;

    $("pergunta-contador").textContent =
      `Atividade ${indice + 1} de ${perguntasAtuais.length}`;

    $("tentativas-label").textContent =
      faseAtual === 5
        ? "Monte a palavra"
        : "Pode tentar novamente";

    $("barra-progresso").style.width =
      `${(indice / perguntasAtuais.length) * 100}%`;

    $("feedback").className = "feedback hidden";
    $("feedback").textContent = "";

    $("btn-verificar").classList.remove("hidden");
    $("btn-proxima").classList.add("hidden");

    // O botão de áudio não revela a resposta
    // da atividade de montagem de palavras.
    $("btn-ouvir").classList.toggle("hidden", faseAtual === 5);

    let conteudo = "";

    // FASE 1: APRENDER
    if (faseAtual === 1) {
      conteudo = `
        <span class="question-kicker">Conheça o grafema</span>

        <h2 class="question-title">
          Vamos conhecer esta letra?
        </h2>

        <div class="big-letter">${item.letra}</div>

        <div class="learning-example">
          <h3>Nome da letra: ${item.nome}</h3>

          <p>
            Palavra de exemplo:
            <strong>${item.palavra}</strong>
          </p>

          <p>
            Som inicial:
            <strong>${item.som}</strong>
          </p>

          ${
            item.observacao
              ? `<p class="learning-note">${item.observacao}</p>`
              : ""
          }
        </div>

        <button class="sound-button" data-ouvir-item>
          🔊 Ouvir a palavra
        </button>

        <p>
          Observe a letra e escute a palavra.
        </p>

        <button class="btn btn-primary" id="btn-aprendi">
          Aprendi esta letra →
        </button>
      `;
    }

    // FASE 2: RECONHECER
    else if (faseAtual === 2) {
      conteudo = `
        <span class="question-kicker">Escute com atenção</span>

        <h2 class="question-title">
          Qual grafema representa o som inicial da palavra?
        </h2>

        <button class="sound-button" data-ouvir-item>
          🔊 Ouvir palavra
        </button>

        ${construirAlternativasLetras(item)}
      `;
    }

    // FASE 3: ASSOCIAR
    else if (faseAtual === 3) {
      conteudo = `
        <span class="question-kicker">Sons e palavras</span>

        <h2 class="question-title">
          Qual outra palavra começa com o mesmo som inicial?
        </h2>

        <div class="word-prompt">
          <p>Palavra de referência:</p>
          <strong>${item.palavra}</strong>
        </div>

        <button class="sound-button" data-ouvir-item>
          🔊 Ouvir palavra
        </button>

        ${construirAlternativasPalavras(item)}
      `;
    }

    // FASE 4: ESCREVER
    else if (faseAtual === 4) {
      conteudo = `
        <span class="question-kicker">Pratique a escrita</span>

        <h2 class="question-title">
          Digite o grafema que representa o som inicial.
        </h2>

        <button class="sound-button" data-ouvir-item>
          🔊 Ouvir palavra
        </button>

        <input
          class="write-input"
          id="resposta-digitada"
          maxlength="1"
          autocomplete="off"
          autocapitalize="characters"
          aria-label="Digite a letra inicial"
          placeholder="?"
        />
      `;
    }

    // FASE 5: MONTE A PALAVRA
    else {
      prepararLetras(item);

      conteudo = `
        <span class="question-kicker">Desafio final</span>

        <h2 class="question-title">
          Qual é o nome dessa figura?
        </h2>

        ${imagemPalavra(item, 360)}

        <div id="area-montagem"></div>
      `;
    }

    $("conteudo-pergunta").innerHTML = conteudo;

    // Configura a montagem de palavras.
    if (faseAtual === 5) {
      renderizarMontagem(item);
    }

    // Seleção das alternativas.
    $("conteudo-pergunta")
      .querySelectorAll("[data-resposta]")
      .forEach((botao) => {
        botao.addEventListener("click", () => {
          if (respondida) return;

          selecao = botao.dataset.resposta;

          $("conteudo-pergunta")
            .querySelectorAll("[data-resposta]")
            .forEach((outro) => {
              outro.classList.toggle(
                "selected",
                outro === botao
              );
            });
        });
      });

    // Botão para ouvir a palavra.
    const botaoAudio = $("conteudo-pergunta")
      .querySelector("[data-ouvir-item]");

    if (botaoAudio) {
      botaoAudio.addEventListener("click", () => {
        reproduzirAudio(item);
      });
    }

    // Fase 1: concluir apresentação.
    const botaoAprendi = $("btn-aprendi");

    if (botaoAprendi) {
      botaoAprendi.addEventListener("click", () => {
        if (respondida) return;

        respondida = true;
        acertosPartida++;

        mostrarFeedback(
          `Muito bem! Você conheceu a letra ${item.letra} e a palavra ${item.palavra}.`,
          true
        );

        $("btn-verificar").classList.add("hidden");
        $("btn-proxima").classList.remove("hidden");
      });
    }

    // Permitir Enter no campo de escrita.
    const campo = $("resposta-digitada");

    if (campo) {
      campo.addEventListener("keydown", (evento) => {
        if (evento.key === "Enter") {
          verificarResposta();
        }
      });

      campo.focus();
    }

    // Áudio automático na fase 1.
    if (faseAtual === 1) {
      reproduzirAudio(item);
    }
  }

  // ==========================================
  // 16. FEEDBACK
  // ==========================================

  function mostrarFeedback(texto, sucesso) {
    const caixa = $("feedback");

    caixa.textContent = texto;

    caixa.className =
      `feedback ${sucesso ? "success" : "error"}`;
  }

  function marcarAlternativa(valor, classe) {
    $("conteudo-pergunta")
      .querySelectorAll("[data-resposta]")
      .forEach((botao) => {
        if (botao.dataset.resposta === valor) {
          botao.classList.add(classe);
        }
      });
  }

  // ==========================================
  // 17. VERIFICAR RESPOSTAS
  // ==========================================

  function verificarResposta() {
    if (respondida) return;

    const item = perguntasAtuais[indice];

    let resposta = selecao;
    let correta = false;

    // FASE 4: RESPOSTA DIGITADA
    if (faseAtual === 4) {
      resposta = (
        $("resposta-digitada")?.value || ""
      ).trim().toUpperCase();

      if (!resposta) {
        mostrarFeedback(
          "Digite uma letra antes de conferir.",
          false
        );
        return;
      }

      correta = resposta === item.letra;
    }

    // FASE 5: MONTAGEM DA PALAVRA
    else if (faseAtual === 5) {
      resposta = letrasMontadas
        .map(posicao => letrasDisponiveis[posicao].letra)
        .join("");

      if (resposta.length !== item.palavra.length) {
        mostrarFeedback(
          "Ainda faltam letras! Complete todos os espaços.",
          false
        );
        return;
      }

      correta = resposta === item.palavra;
    }

    // FASE 3: ASSOCIAÇÃO
    else if (faseAtual === 3) {
      if (!resposta) {
        mostrarFeedback(
          "Escolha uma palavra antes de conferir.",
          false
        );
        return;
      }

      correta = resposta === item.associacao;
    }

    // FASE 2: RECONHECIMENTO
    else {
      if (!resposta) {
        mostrarFeedback(
          "Escolha uma letra antes de conferir.",
          false
        );
        return;
      }

      correta = resposta === item.letra;
    }

    if (correta) {
      respondida = true;
      acertosPartida++;

      let mensagem = "Muito bem! Você acertou!";

      if (faseAtual === 5) {
        mensagem = `Parabéns! Você formou a palavra ${item.palavra}!`;
      } else if (faseAtual === 3) {
        mensagem = `Isso mesmo! ${item.associacao} começa com o mesmo som inicial de ${item.palavra}.`;
      } else {
        mensagem = `Muito bem! A palavra ${item.palavra} começa com o grafema ${item.letra}.`;
      }

      mostrarFeedback(mensagem, true);

      if (faseAtual === 4) {
        $("resposta-digitada").disabled = true;
      }

      $("conteudo-pergunta")
        .querySelectorAll("button")
        .forEach((botao) => {
          botao.disabled = true;
        });

      $("btn-verificar").classList.add("hidden");
      $("btn-proxima").classList.remove("hidden");

    } else {
      errosPartida++;

      if (faseAtual === 5) {
        mostrarFeedback(
          "Ainda não! Observe as letras e tente organizar novamente.",
          false
        );
      } else {
        mostrarFeedback(
          "Quase! Escute novamente e tente mais uma vez.",
          false
        );
      }

      if (faseAtual === 2) {
        marcarAlternativa(resposta, "wrong");
      }

      if (faseAtual === 3) {
        marcarAlternativa(resposta, "wrong");
      }

      if (faseAtual !== 5) {
        reproduzirAudio(item);
      }
    }
  }

  // ==========================================
  // 18. PRÓXIMA PERGUNTA
  // ==========================================

  function proximaPergunta() {
    if (!respondida) return;

    indice++;

    if (indice < perguntasAtuais.length) {
      renderizarPergunta();
    } else {
      finalizarFase();
    }
  }

  // ==========================================
  // 19. FINALIZAR FASE
  // ==========================================

  function finalizarFase() {
    salvarProgresso();

    const totalRespostas =
      acertosPartida + errosPartida;

    const precisao = totalRespostas
      ? Math.round(
          (acertosPartida / totalRespostas) * 100
        )
      : 0;

    const resultado = {
      id: Date.now().toString(),
      nome: nomeAluno || "Sem nome",
      fase: FASES[faseAtual - 1].nome,
      faseId: faseAtual,
      acertos: acertosPartida,
      erros: errosPartida,
      precisao,
      data: new Date().toISOString()
    };

    const historico = lerResultados();

    historico.unshift(resultado);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(historico)
    );

    $("resultado-titulo").textContent =
      acertosPartida === perguntasAtuais.length
        ? "Parabéns! Você conseguiu!"
        : "Muito bem por chegar até aqui!";

    $("resultado-mensagem").textContent =
      faseAtual === 5
        ? "Você concluiu o desafio de montar palavras!"
        : `Você concluiu a atividade ${faseAtual}: ${FASES[faseAtual - 1].nome}.`;

    $("resultado-acertos").textContent = acertosPartida;
    $("resultado-erros").textContent = errosPartida;
    $("resultado-percentual").textContent = `${precisao}%`;

    $("resultado-detalhe").innerHTML = `
      <h3>Resumo desta atividade</h3>

      <div class="detail-row">
        <span>Atividade</span>
        <strong>${FASES[faseAtual - 1].titulo}</strong>
      </div>

      <div class="detail-row">
        <span>Questões concluídas</span>
        <strong>${perguntasAtuais.length}</strong>
      </div>

      <div class="detail-row">
        <span>Tentativas incorretas</span>
        <strong>${errosPartida}</strong>
      </div>
    `;

    $("barra-progresso").style.width = "100%";

    mostrarTela("tela-resultado");
  }

  // ==========================================
  // 20. ÁREA DO PROFESSOR
  // ==========================================

  function renderizarProfessor() {
    const filtro = (
      $("filtro-aluno").value || ""
    ).trim().toLowerCase();

    const todos = lerResultados();

    const lista = todos.filter((resultado) =>
      String(resultado.nome).toLowerCase().includes(filtro)
    );

    const media = lista.length
      ? Math.round(
          lista.reduce(
            (soma, resultado) => soma + resultado.precisao,
            0
          ) / lista.length
        )
      : 0;

    $("resumo-professor").innerHTML = `
      <div class="summary-card">
        <small>Partidas registradas</small>
        <strong>${lista.length}</strong>
      </div>

      <div class="summary-card">
        <small>Média de precisão</small>
        <strong>${media}%</strong>
      </div>
    `;

    if (!lista.length) {
      $("tabela-resultados").innerHTML = `
        <tr>
          <td colspan="6" class="empty-row">
            Nenhum resultado registrado ainda.
            Conclua uma atividade para começar.
          </td>
        </tr>
      `;

      return;
    }

    $("tabela-resultados").innerHTML = lista.map(
      (resultado) => `
        <tr>
          <td>${escapar(resultado.nome)}</td>
          <td>${escapar(resultado.fase)}</td>
          <td>${resultado.acertos}</td>
          <td>${resultado.erros}</td>
          <td>${resultado.precisao}%</td>
          <td>
            ${new Date(resultado.data).toLocaleString("pt-BR")}
          </td>
        </tr>
      `
    ).join("");
  }

  // ==========================================
  // 21. EXPORTAR RESULTADOS CSV
  // ==========================================

  function exportarCSV() {
    const dados = lerResultados();

    if (!dados.length) {
      abrirModal(
        "Sem resultados",
        "Ainda não existem resultados para exportar."
      );
      return;
    }

    const linhas = [
      [
        "Aluno",
        "Atividade",
        "Acertos",
        "Tentativas incorretas",
        "Precisao",
        "Data"
      ]
    ];

    dados.forEach((resultado) => {
      linhas.push([
        resultado.nome,
        resultado.fase,
        resultado.acertos,
        resultado.erros,
        `${resultado.precisao}%`,
        new Date(resultado.data).toLocaleString("pt-BR")
      ]);
    });

    const csv =
      "\uFEFF" +
      linhas.map((linha) =>
        linha.map((valor) =>
          `"${String(valor).replace(/"/g, '""')}"`
        ).join(";")
      ).join("\r\n");

    const arquivo = new Blob(
      [csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(arquivo);
    const link = document.createElement("a");

    link.href = url;
    link.download = "resultados-jogo-de-fonemas.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  // ==========================================
  // 22. EVENTOS DOS BOTÕES
  // ==========================================

  $("btn-jogar").addEventListener("click", () => {
    renderizarFases();
    mostrarTela("tela-selecao");
  });

  $("btn-como-jogar").addEventListener("click", () => {
    mostrarTela("tela-como-jogar");
  });

  $("btn-comecar-como").addEventListener("click", () => {
    renderizarFases();
    mostrarTela("tela-selecao");
  });

  $("btn-professor-topo").addEventListener("click", () => {
    renderizarProfessor();
    mostrarTela("tela-professor");
  });

  $("btn-sair-fase").addEventListener("click", () => {
    renderizarFases();
    mostrarTela("tela-selecao");
  });

  $("btn-ouvir").addEventListener("click", () => {
    if (faseAtual === 5) return;

    if (perguntasAtuais[indice]) {
      reproduzirAudio(perguntasAtuais[indice]);
    }
  });

  $("btn-verificar").addEventListener(
    "click",
    verificarResposta
  );

  $("btn-proxima").addEventListener(
    "click",
    proximaPergunta
  );

  $("btn-voltar-fases").addEventListener("click", () => {
    renderizarFases();
    mostrarTela("tela-selecao");
  });

  $("btn-jogar-novamente").addEventListener("click", () => {
    iniciarFase(faseAtual);
  });

  $("btn-jogar-professor").addEventListener("click", () => {
    renderizarFases();
    mostrarTela("tela-selecao");
  });

  $("btn-exportar").addEventListener(
    "click",
    exportarCSV
  );

  $("filtro-aluno").addEventListener(
    "input",
    renderizarProfessor
  );

  // ==========================================
  // 23. NOME DO ALUNO
  // ==========================================

  $("form-aluno").addEventListener("submit", (evento) => {
    evento.preventDefault();

    nomeAluno = $("nome-aluno").value.trim();

    localStorage.setItem(NAME_KEY, nomeAluno);

    abrirModal(
      "Nome salvo",
      nomeAluno
        ? `As próximas partidas serão registradas como "${nomeAluno}".`
        : "As próximas partidas serão registradas sem nome."
    );
  });

  // ==========================================
  // 24. LIMPAR HISTÓRICO
  // ==========================================

  $("btn-limpar-resultados").addEventListener("click", () => {
    const confirmou = confirm(
      "Tem certeza de que deseja apagar todo o histórico deste navegador?"
    );

    if (confirmou) {
      localStorage.removeItem(STORAGE_KEY);
      renderizarProfessor();
    }
  });

  // ==========================================
  // 25. NAVEGAÇÃO GERAL
  // ==========================================

  $("btn-fechar-modal").addEventListener("click", () => {
    $("modal-mensagem").close();
  });

  $("brand-home").addEventListener("click", (evento) => {
    evento.preventDefault();
    mostrarTela("tela-inicial");
  });

  document.querySelectorAll("[data-go-home]").forEach((botao) => {
    botao.addEventListener("click", () => {
      mostrarTela("tela-inicial");
    });
  });

  // ==========================================
  // 26. INICIALIZAÇÃO
  // ==========================================

  $("nome-aluno").value = nomeAluno;

  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
  }

})();
