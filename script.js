(() => {
  "use strict";

  // ==========================================
  // 1. CONFIGURAÇÃO DAS ATIVIDADES
  // ==========================================

  const FASES = [
    {
      id: 1,
      nome: "Aprender",
      titulo: "Conhecendo as letras",
      emoji: "🌱",
      descricao: "Conheça as 26 letras e escute suas gravações."
    },
    {
      id: 2,
      nome: "Reconhecer",
      titulo: "Que letra é essa?",
      emoji: "🔎",
      descricao: "Escute o áudio e escolha a letra correspondente."
    },
    {
      id: 3,
      nome: "Associar",
      titulo: "Letras e palavras",
      emoji: "🧩",
      descricao: "Relacione as letras com palavras."
    },
    {
      id: 4,
      nome: "Escrever",
      titulo: "Hora de escrever",
      emoji: "✏️",
      descricao: "Escute e digite a letra correspondente."
    },
    {
      id: 5,
      nome: "Desafio",
      titulo: "Desafio das letras",
      emoji: "🏆",
      descricao: "Enfrente perguntas variadas com as 26 letras."
    }
  ];

  // ==========================================
  // 2. BANCO DAS 26 LETRAS
  // ==========================================

  // As gravações convertidas para MP3 ficam na pasta "Áudio do jogo".

  const LETRAS = [
    { letra: "A", fala: "Á", palavra: "Abelha", emoji: "🐝" },
    { letra: "B", fala: "Bê", palavra: "Bola", emoji: "⚽" },
    { letra: "C", fala: "Cê", palavra: "Casa", emoji: "🏠" },
    { letra: "D", fala: "Dê", palavra: "Dado", emoji: "🎲" },
    { letra: "E", fala: "É", palavra: "Elefante", emoji: "🐘" },
    { letra: "F", fala: "Éfe", palavra: "Faca", emoji: "🔪" },
    { letra: "G", fala: "Gê", palavra: "Gato", emoji: "🐱" },
    { letra: "H", fala: "Agá", palavra: "Hipopótamo", emoji: "🦛" },
    { letra: "I", fala: "I", palavra: "Igreja", emoji: "⛪" },
    { letra: "J", fala: "Jota", palavra: "Jacaré", emoji: "🐊" },
    { letra: "K", fala: "Cá", palavra: "Kiwi", emoji: "🥝" },
    { letra: "L", fala: "Éle", palavra: "Leão", emoji: "🦁" },
    { letra: "M", fala: "Ême", palavra: "Macaco", emoji: "🐒" },
    { letra: "N", fala: "Êne", palavra: "Navio", emoji: "🚢" },
    { letra: "O", fala: "Ó", palavra: "Ovo", emoji: "🥚" },
    { letra: "P", fala: "Pê", palavra: "Pato", emoji: "🦆" },
    { letra: "Q", fala: "Quê", palavra: "Queijo", emoji: "🧀" },
    { letra: "R", fala: "Érre", palavra: "Rato", emoji: "🐭" },
    { letra: "S", fala: "Ésse", palavra: "Sapo", emoji: "🐸" },
    { letra: "T", fala: "Tê", palavra: "Tartaruga", emoji: "🐢" },
    { letra: "U", fala: "U", palavra: "Uva", emoji: "🍇" },
    { letra: "V", fala: "Vê", palavra: "Vaca", emoji: "🐄" },
    { letra: "W", fala: "Dáblio", palavra: "Wi-fi", emoji: "🛜" },
    { letra: "X", fala: "Xis", palavra: "Xícara", emoji: "☕" },
    { letra: "Y", fala: "Ípsilon", palavra: "Yoga", emoji: "🧘" },
    { letra: "Z", fala: "Zê", palavra: "Zebra", emoji: "🦓" }
  ];

  // ==========================================
  // 3. ARMAZENAMENTO
  // ==========================================

  const STORAGE_KEY = "jogoFonemasResultadosV12";
  const PROGRESS_KEY = "jogoFonemasProgressoV12";
  const NAME_KEY = "jogoFonemasNomeAlunoV12";

  const $ = id => document.getElementById(id);

  const screens = [
    "tela-inicial",
    "tela-como-jogar",
    "tela-selecao",
    "tela-jogo",
    "tela-resultado",
    "tela-professor"
  ];

  // ==========================================
  // 4. VARIÁVEIS
  // ==========================================

  let faseAtual = 1;
  let indice = 0;
  let perguntasAtuais = [];
  let selecao = null;
  let respondida = false;
  let tipoPergunta = "audio";
  let audioAtual = null;
  let leituraAtual = null;

  let acertosPartida = 0;
  let errosPartida = 0;

  let nomeAluno = localStorage.getItem(NAME_KEY) || "";

  // ==========================================
  // 5. NAVEGAÇÃO
  // ==========================================

  function mostrarTela(id) {
    screens.forEach(screenId => {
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
  // 6. ÁUDIOS GRAVADOS
  // ==========================================

  function caminhoAudio(item) {
    const nomesEspeciais = {
      H: "Explicação do som H.mp3",
      M: "M-1.mp3",
      U: "Uu.mp3",
      W: "W(improviso).mp3"
    };

    const arquivo = nomesEspeciais[item.letra] || `${item.letra}.mp3`;

    return encodeURI(`Áudio do jogo/${arquivo}`);
  }

  function pararAudio() {
    if (audioAtual) {
      audioAtual.pause();
      audioAtual.currentTime = 0;
      audioAtual = null;
    }

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function reproduzirAudio(item) {
    pararAudio();

    const caminho = caminhoAudio(item);
    const audio = new Audio(caminho);

    audioAtual = audio;

    audio.addEventListener("error", () => {
      if (audioAtual === audio) {
        audioAtual = null;

        mostrarFeedback(
          `Não foi possível carregar a gravação da letra ${item.letra}. Verifique o arquivo ${caminho}.`,
          false
        );
      }
    }, { once: true });

    audio.play().catch(() => {
      mostrarFeedback(
        "Não foi possível reproduzir o áudio. Tente tocar novamente.",
        false
      );
    });
  }

  function lerTexto(texto) {
    if (!("speechSynthesis" in window)) {
      mostrarFeedback(
        "Este navegador não oferece suporte à leitura em voz alta.",
        false
      );
      return;
    }

    window.speechSynthesis.cancel();

    leituraAtual = new SpeechSynthesisUtterance(texto);
    leituraAtual.lang = "pt-BR";
    leituraAtual.rate = 0.82;
    window.speechSynthesis.speak(leituraAtual);
  }

  function lerPerguntaAtual() {
    const titulo = $("conteudo-pergunta")
      ?.querySelector(".question-title");

    if (!titulo) return;

    lerTexto(`Pergunta: ${titulo.textContent.replace(/\s+/g, " ").trim()}`);
  }

  // ==========================================
  // 7. FUNÇÕES AUXILIARES
  // ==========================================

  function embaralhar(lista) {
    const copia = [...lista];

    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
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
      ) || { concluidas: [] };
    } catch {
      return { concluidas: [] };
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

  // ==========================================
  // 8. SELEÇÃO DAS ATIVIDADES
  // ==========================================

  function renderizarFases() {
    const progresso = progressoSalvo();

    $("lista-fases").innerHTML = FASES.map(fase => {
      const concluida = progresso.concluidas.includes(fase.id);

      return `
        <button class="phase-card" data-fase="${fase.id}">
          <span class="phase-emoji">${fase.emoji}</span>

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
      .forEach(botao => {
        botao.addEventListener("click", () => {
          iniciarFase(Number(botao.dataset.fase));
        });
      });
  }

  // ==========================================
  // 9. INICIAR ATIVIDADE
  // ==========================================

  function iniciarFase(id) {
    pararAudio();

    faseAtual = id;
    indice = 0;
    selecao = null;
    respondida = false;

    acertosPartida = 0;
    errosPartida = 0;

    // Todas as atividades apresentam as letras na ordem do alfabeto.
    perguntasAtuais = [...LETRAS];

    mostrarTela("tela-jogo");
    renderizarPergunta();
  }

  // ==========================================
  // 10. ALTERNATIVAS
  // ==========================================

  function construirAlternativas(item, tipo) {
    let alternativas;

    if (tipo === "palavra") {
      const distratoras = embaralhar(
        LETRAS.filter(letra => letra.letra !== item.letra)
      ).slice(0, 3);

      alternativas = embaralhar([
        item,
        ...distratoras
      ]);

      return `
        <div class="choices">
          ${alternativas.map(opcao => `
            <button
              class="choice ${selecao === opcao.letra ? "selected" : ""}"
              data-resposta="${opcao.letra}"
              aria-label="${opcao.letra}: ${opcao.palavra}"
            >
              <span class="word-choice">
                <span class="word-picture">${opcao.emoji}</span>
                <span class="word-name">${opcao.palavra}</span>
              </span>
            </button>
          `).join("")}
        </div>
      `;
    }

    const outrasLetras = embaralhar(
      LETRAS.filter(letra => letra.letra !== item.letra)
    ).slice(0, 3);

    alternativas = embaralhar([
      item,
      ...outrasLetras
    ]);

    return `
      <div class="choices">
        ${alternativas.map(opcao => `
          <button
            class="choice ${selecao === opcao.letra ? "selected" : ""}"
            data-resposta="${opcao.letra}"
            aria-label="Letra ${opcao.letra}"
          >
            ${opcao.letra}
          </button>
        `).join("")}
      </div>
    `;
  }

  function construirOpcoesDeAudio(item) {
    const outrasOpcoes = embaralhar(
      LETRAS.filter(letra => letra.letra !== item.letra)
    ).slice(0, 3);

    const opcoes = embaralhar([item, ...outrasOpcoes]);

    return `
      <div class="audio-choices">
        ${opcoes.map((opcao, indiceOpcao) => `
          <button
            class="choice audio-choice ${selecao === opcao.letra ? "selected" : ""}"
            type="button"
            data-resposta="${opcao.letra}"
            data-opcao-audio="${opcao.letra}"
            aria-label="Ouvir opção ${indiceOpcao + 1} e selecioná-la"
          >
            <span aria-hidden="true">🔊</span>
            <strong>Opção ${indiceOpcao + 1}</strong>
          </button>
        `).join("")}
      </div>
    `;
  }

  // ==========================================
  // 11. MONTAR PERGUNTA
  // ==========================================

  function renderizarPergunta() {
    pararAudio();

    const item = perguntasAtuais[indice];
    const fase = FASES[faseAtual - 1];

    selecao = null;
    respondida = false;

    $("fase-atual-label").textContent =
      `${fase.emoji} ${fase.nome}`;

    $("pergunta-contador").textContent =
      `Atividade ${indice + 1} de ${perguntasAtuais.length}`;

    $("barra-progresso").style.width =
      `${(indice / perguntasAtuais.length) * 100}%`;

    $("feedback").className = "feedback hidden";
    $("feedback").textContent = "";

    $("btn-verificar").classList.remove("hidden");
    $("btn-proxima").classList.add("hidden");

    if (faseAtual === 1) {
      $("btn-verificar").classList.add("hidden");
    }

    $("btn-ouvir").classList.add("hidden");

    let conteudo = "";

    // ------------------------------------------
    // FASE 1: APRENDER
    // ------------------------------------------

    if (faseAtual === 1) {
      conteudo = `
        <span class="question-kicker">Conhecendo o alfabeto</span>

        <h2 class="question-title">
          Esta é a letra ${item.letra}!
        </h2>

        <div class="big-letter">${item.letra}</div>

        <button class="sound-button" data-ouvir-item>
          Ouvir gravação da letra ${item.letra}
        </button>

        <div class="concept-note">
          <strong>Você sabia?</strong>
          <p>
            A letra é a representação escrita.
            O fonema é a unidade sonora da fala.
            Uma mesma letra pode representar sons diferentes,
            dependendo da palavra.
          </p>
        </div>

        <p>Escute a gravação e observe a letra.</p>

        <button class="btn btn-primary" id="btn-aprendi">
          Próxima letra →
        </button>
      `;

      tipoPergunta = "aprender";
    }

    // ------------------------------------------
    // FASE 2: RECONHECER
    // ------------------------------------------

    else if (faseAtual === 2) {
      conteudo = `
        <span class="question-kicker">Escute com atenção</span>

        <h2 class="question-title">
          Qual letra corresponde à gravação?
        </h2>

        <button class="sound-button" data-ouvir-item>
          Ouvir gravação
        </button>

        ${construirAlternativas(item, "letra")}
      `;

      tipoPergunta = "audio";
    }

    // ------------------------------------------
    // FASE 3: ASSOCIAR
    // ------------------------------------------

    else if (faseAtual === 3) {
      conteudo = `
        <span class="question-kicker">Letras e palavras</span>

        <h2 class="question-title">
          Qual palavra começa com a letra
          <span style="color:var(--primary)">${item.letra}</span>?
        </h2>

        <div class="big-letter">${item.letra}</div>

        <p>Observe as figuras e escolha a palavra correta.</p>

        ${construirAlternativas(item, "palavra")}
      `;

      tipoPergunta = "palavra";
    }

    // ------------------------------------------
    // FASE 4: ESCREVER
    // ------------------------------------------

    else if (faseAtual === 4) {
      conteudo = `
        <span class="question-kicker">Pratique a escrita</span>

        <h2 class="question-title">
          Escute a gravação e digite a letra.
        </h2>

        <button class="sound-button" data-ouvir-item>
          Ouvir gravação
        </button>

        <input
          class="write-input"
          id="resposta-digitada"
          maxlength="1"
          autocomplete="off"
          autocapitalize="characters"
          aria-label="Digite a letra"
          placeholder="?"
        />
      `;

      tipoPergunta = "escrita";
    }

    // ------------------------------------------
    // FASE 5: DESAFIO FINAL
    // ------------------------------------------

    else {
      tipoPergunta = "audio";

      conteudo = `
        <span class="question-kicker">Desafio final</span>

        <h2 class="question-title">
          Qual áudio corresponde à letra
          <span style="color:var(--primary)">${item.letra}</span>?
        </h2>

        <div class="big-letter" aria-label="Letra ${item.letra}">
          ${item.letra}
        </div>

        <p>Ouça as quatro opções e escolha o verdadeiro áudio desta letra.</p>
        ${construirOpcoesDeAudio(item)}
      `;
    }

    $("conteudo-pergunta").innerHTML = conteudo;

    // Botão geral para repetir o áudio.
    const botaoAudio = $("conteudo-pergunta")
      .querySelector("[data-ouvir-item]");

    if (botaoAudio) {
      botaoAudio.addEventListener("click", () => {
        reproduzirAudio(item);
      });

      $("btn-ouvir").classList.remove("hidden");
    }

    // Seleção das alternativas.
    $("conteudo-pergunta")
      .querySelectorAll("[data-resposta]")
      .forEach(botao => {
        botao.addEventListener("click", () => {
          if (respondida) return;

          selecao = botao.dataset.resposta;

          const opcaoAudio = botao.dataset.opcaoAudio;

          if (opcaoAudio) {
            const itemOpcao = LETRAS.find(
              letra => letra.letra === opcaoAudio
            );

            if (itemOpcao) {
              reproduzirAudio(itemOpcao);
            }
          }

          $("conteudo-pergunta")
            .querySelectorAll("[data-resposta]")
            .forEach(outro => {
              outro.classList.toggle(
                "selected",
                outro === botao
              );
            });
        });
      });

    // Botão de aprendizagem.
    const botaoAprendi = $("btn-aprendi");

    if (botaoAprendi) {
      botaoAprendi.addEventListener("click", () => {
        if (respondida) return;

        respondida = true;
        acertosPartida++;

        mostrarFeedback(
          `Muito bem! Você conheceu a letra ${item.letra}.`,
          true
        );

        $("btn-verificar").classList.add("hidden");
        $("btn-proxima").classList.remove("hidden");
      });
    }

    // Campo de escrita.
    const campo = $("resposta-digitada");

    if (campo) {
      campo.addEventListener("keydown", evento => {
        if (evento.key === "Enter") {
          verificarResposta();
        }
      });

      campo.focus();
    }

    // Reprodução automática na aprendizagem.
    if (faseAtual === 1) {
      reproduzirAudio(item);
    }
  }

  // ==========================================
  // 12. FEEDBACK
  // ==========================================

  function mostrarFeedback(texto, sucesso) {
    const caixa = $("feedback");

    caixa.textContent = texto;
    caixa.className =
      `feedback ${sucesso ? "success" : "error"}`;
  }

  function marcarAlternativa(letra, classe) {
    $("conteudo-pergunta")
      .querySelectorAll("[data-resposta]")
      .forEach(botao => {
        if (botao.dataset.resposta === letra) {
          botao.classList.add(classe);
        }
      });
  }

  // ==========================================
  // 13. VERIFICAR RESPOSTA
  // ==========================================

  function verificarResposta() {
    if (respondida) return;

    const item = perguntasAtuais[indice];

    let resposta = selecao;

    if (tipoPergunta === "escrita") {
      resposta = (
        $("resposta-digitada")?.value || ""
      ).trim().toUpperCase();
    }

    if (!resposta) {
      mostrarFeedback(
        tipoPergunta === "escrita"
          ? "Digite uma letra antes de conferir."
          : "Escolha uma resposta para continuar.",
        false
      );

      return;
    }

    const correta = resposta === item.letra;

    if (correta) {
      respondida = true;
      acertosPartida++;

      const mensagens = [
        "Muito bem! Você acertou!",
        "Excelente! Resposta correta!",
        "Isso mesmo! Você encontrou a letra!",
        "Parabéns! Continue assim!"
      ];

      const mensagem =
        mensagens[Math.floor(Math.random() * mensagens.length)];

      mostrarFeedback(mensagem, true);

      marcarAlternativa(item.letra, "correct");

      $("btn-verificar").classList.add("hidden");
      $("btn-proxima").classList.remove("hidden");
    } else {
      errosPartida++;

      mostrarFeedback(
        "Não foi dessa vez! Tente novamente.",
        false
      );

      if (tipoPergunta !== "escrita") {
        marcarAlternativa(resposta, "wrong");
      }

      if (tipoPergunta === "audio") {
        reproduzirAudio(item);
      }
    }
  }

  // ==========================================
  // 14. PRÓXIMA PERGUNTA
  // ==========================================

  function proximaPergunta() {
    if (!respondida) return;

    pararAudio();

    indice++;

    if (indice < perguntasAtuais.length) {
      renderizarPergunta();
    } else {
      finalizarFase();
    }
  }

  // ==========================================
  // 15. FINALIZAR ATIVIDADE
  // ==========================================

  function finalizarFase() {
    pararAudio();
    salvarProgresso();

    const totalTentativas =
      acertosPartida + errosPartida;

    const precisao = totalTentativas
      ? Math.round(
          (acertosPartida / totalTentativas) * 100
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
        : "Atividade concluída!";

    $("resultado-mensagem").textContent =
      `Você terminou a atividade "${FASES[faseAtual - 1].nome}". Continue praticando!`;

    $("resultado-acertos").textContent = acertosPartida;
    $("resultado-erros").textContent = errosPartida;
    $("resultado-percentual").textContent = `${precisao}%`;

    $("resultado-detalhe").innerHTML = `
      <h3>Resumo da atividade</h3>

      <div class="detail-row">
        <span>Atividade</span>
        <strong>${FASES[faseAtual - 1].titulo}</strong>
      </div>

      <div class="detail-row">
        <span>Letras trabalhadas</span>
        <strong>${perguntasAtuais.length}</strong>
      </div>

      <div class="detail-row">
        <span>Acertos</span>
        <strong>${acertosPartida}</strong>
      </div>

      <div class="detail-row">
        <span>Tentativas incorretas</span>
        <strong>${errosPartida}</strong>
      </div>
    `;

    $("barra-progresso").style.width = "100%";

    mostrarTela("tela-resultado");
  }  // ==========================================
  // 16. ÁREA DO PROFESSOR
  // ==========================================

  function renderizarProfessor() {
    const filtro = (
      $("filtro-aluno").value || ""
    ).trim().toLowerCase();

    const todos = lerResultados();

    const lista = todos.filter(resultado =>
      resultado.nome.toLowerCase().includes(filtro)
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

    $("tabela-resultados").innerHTML = lista.map(resultado => `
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
    `).join("");
  }

  // ==========================================
  // 17. EXPORTAR CSV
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

    dados.forEach(resultado => {
      linhas.push([
        resultado.nome,
        resultado.fase,
        resultado.acertos,
        resultado.erros,
        `${resultado.precisao}%`,
        new Date(resultado.data).toLocaleString("pt-BR")
      ]);
    });

    const csv = "\uFEFF" + linhas.map(linha =>
      linha.map(valor =>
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
  // 18. EVENTOS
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
    pararAudio();
    renderizarFases();
    mostrarTela("tela-selecao");
  });

  $("btn-ouvir").addEventListener("click", () => {
    const item = perguntasAtuais[indice];

    if (item) {
      reproduzirAudio(item);
    }
  });

  $("btn-ouvir-pergunta").addEventListener("click", lerPerguntaAtual);

  $("btn-aumentar-fonte").addEventListener("click", evento => {
    const ativo = document.body.classList.toggle("fonte-grande");
    evento.currentTarget.setAttribute("aria-pressed", String(ativo));
  });

  $("btn-alto-contraste").addEventListener("click", evento => {
    const ativo = document.body.classList.toggle("alto-contraste");
    evento.currentTarget.setAttribute("aria-pressed", String(ativo));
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
  // 19. NOME DO ALUNO
  // ==========================================

  $("form-aluno").addEventListener("submit", evento => {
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
  // 20. LIMPAR HISTÓRICO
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
  // 21. NAVEGAÇÃO GERAL
  // ==========================================

  $("btn-fechar-modal").addEventListener("click", () => {
    $("modal-mensagem").close();
  });

  $("brand-home").addEventListener("click", evento => {
    evento.preventDefault();
    pararAudio();
    mostrarTela("tela-inicial");
  });

  document.querySelectorAll("[data-go-home]").forEach(botao => {
    botao.addEventListener("click", () => {
      pararAudio();
      mostrarTela("tela-inicial");
    });
  });

  // ==========================================
  // 22. INICIALIZAÇÃO
  // ==========================================

  $("nome-aluno").value = nomeAluno;

})();