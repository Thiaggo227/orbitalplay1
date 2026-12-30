/* ==========================================================================
   CONFIGURAÇÃO DO WHATSAPP
   ========================================================================== */
   const NUMERO_WHATSAPP_DESTINO = "5543984448763"; // Ex.: "5543999999999" (DDI + DDD + número, só dígitos)
   const TEXTO_PLANO_WHATSAPP = "Quero assinar o plano da Orbital Play de R$ 34,99";
   
   document.addEventListener("DOMContentLoaded", () => {
       iniciarMenuMobile();
       iniciarCarrosseis();
       iniciarModalCadastro();
   });
   
   /* ==========================================================================
      MENU MOBILE (HAMBÚRGUER)
      ========================================================================== */
   function iniciarMenuMobile() {
       const menuToggle = document.getElementById("menuToggle");
       const navegacao = document.getElementById("navegacaoPrincipal");
       const backdrop = document.getElementById("menuBackdrop");
   
       if (!menuToggle || !navegacao) return;
   
       const linksENavegacao = navegacao.querySelectorAll("a, button");
       const BREAKPOINT_DESKTOP = 960;
       let menuAberto = false;
   
       function definirEstadoMenu(abrir) {
           menuAberto = Boolean(abrir);
   
           menuToggle.classList.toggle("ativo", menuAberto);
           navegacao.classList.toggle("ativo", menuAberto);
           document.body.classList.toggle("menu-aberto", menuAberto);
   
           if (backdrop) {
               backdrop.classList.toggle("ativo", menuAberto);
               backdrop.setAttribute("aria-hidden", String(!menuAberto));
           }
   
           menuToggle.setAttribute("aria-expanded", String(menuAberto));
           menuToggle.setAttribute(
               "aria-label",
               menuAberto ? "Fechar menu de navegação" : "Abrir menu de navegação"
           );
       }
   
       function alternarMenu(evento) {
           if (evento) evento.stopPropagation();
           definirEstadoMenu(!menuAberto);
       }
   
       function fecharMenu() {
           if (menuAberto) {
               definirEstadoMenu(false);
           }
       }
   
       menuToggle.addEventListener("click", alternarMenu);
   
       if (backdrop) {
           backdrop.addEventListener("click", fecharMenu);
       }
   
       linksENavegacao.forEach((item) => {
           item.addEventListener("click", fecharMenu);
       });
   
       document.addEventListener("click", (evento) => {
           if (!menuAberto) return;
           const clicouDentroMenu = navegacao.contains(evento.target);
           const clicouNoBotao = menuToggle.contains(evento.target);
   
           if (!clicouDentroMenu && !clicouNoBotao) {
               fecharMenu();
           }
       });
   
       document.addEventListener("keydown", (evento) => {
           if (
               evento.key === "Escape" &&
               menuAberto &&
               !document.body.classList.contains("modal-cadastro-aberto")
           ) {
               fecharMenu();
               menuToggle.focus();
           }
       });
   
       window.addEventListener("resize", () => {
           if (window.innerWidth > BREAKPOINT_DESKTOP && menuAberto) {
               fecharMenu();
           }
       });
   
       window.addEventListener("hashchange", fecharMenu);
   }
   
   /* ==========================================================================
      CARROSSÉIS DE DESTAQUES (DESKTOP E MOBILE)
      ========================================================================== */
   function iniciarCarrosseis() {
       const carrosseis = document.querySelectorAll(".bannerCarrossel");
       if (carrosseis.length === 0) return;
   
       const instancias = [];
   
       carrosseis.forEach((carrossel) => {
           const instancia = configurarCarrossel(carrossel);
           if (instancia) {
               instancias.push(instancia);
           }
       });
   
       document.addEventListener("keydown", (evento) => {
           if (document.body.classList.contains("modal-cadastro-aberto")) return;
           if (evento.key !== "ArrowRight" && evento.key !== "ArrowLeft") return;
   
           const carrosselVisivel = instancias.find((item) => item.estaVisivel());
           if (!carrosselVisivel) return;
   
           if (evento.key === "ArrowRight") {
               carrosselVisivel.proximoSlide();
           } else if (evento.key === "ArrowLeft") {
               carrosselVisivel.slideAnterior();
           }
           carrosselVisivel.reiniciarAutoPlay();
       });
   }
   
   function configurarCarrossel(carrossel) {
       const slides = carrossel.querySelectorAll(".slide");
       const btnPrev = carrossel.querySelector(".carrossel-btn.prev");
       const btnNext = carrossel.querySelector(".carrossel-btn.next");
       const indicadoresContainer = carrossel.querySelector(".carrossel-indicadores");
   
       if (slides.length === 0) return null;
   
       let indiceAtual = 0;
       let intervaloAutoPlay = null;
       const TEMPO_TROCA = 5000;
   
       if (indicadoresContainer) {
           indicadoresContainer.innerHTML = "";
           slides.forEach((_, index) => {
               const dot = document.createElement("button");
               dot.type = "button";
               dot.classList.add("indicador");
               dot.setAttribute("aria-label", `Ir para o banner ${index + 1}`);
               if (index === 0) dot.classList.add("ativo");
   
               dot.addEventListener("click", () => {
                   mostrarSlide(index);
                   reiniciarAutoPlay();
               });
   
               indicadoresContainer.appendChild(dot);
           });
       }
   
       const indicadores = carrossel.querySelectorAll(".indicador");
   
       function mostrarSlide(novoIndice) {
           if (novoIndice >= slides.length) {
               indiceAtual = 0;
           } else if (novoIndice < 0) {
               indiceAtual = slides.length - 1;
           } else {
               indiceAtual = novoIndice;
           }
   
           slides.forEach((slide, i) => {
               slide.classList.toggle("ativo", i === indiceAtual);
           });
   
           indicadores.forEach((dot, i) => {
               dot.classList.toggle("ativo", i === indiceAtual);
           });
       }
   
       function proximoSlide() {
           mostrarSlide(indiceAtual + 1);
       }
   
       function slideAnterior() {
           mostrarSlide(indiceAtual - 1);
       }
   
       function pararAutoPlay() {
           if (intervaloAutoPlay) {
               clearInterval(intervaloAutoPlay);
               intervaloAutoPlay = null;
           }
       }
   
       function iniciarAutoPlay() {
           pararAutoPlay();
           intervaloAutoPlay = setInterval(proximoSlide, TEMPO_TROCA);
       }
   
       function reiniciarAutoPlay() {
           iniciarAutoPlay();
       }
   
       function estaVisivel() {
           const estilo = window.getComputedStyle(carrossel);
           return estilo.display !== "none" && estilo.visibility !== "hidden";
       }
   
       if (btnNext) {
           btnNext.addEventListener("click", () => {
               proximoSlide();
               reiniciarAutoPlay();
           });
       }
   
       if (btnPrev) {
           btnPrev.addEventListener("click", () => {
               slideAnterior();
               reiniciarAutoPlay();
           });
       }
   
       carrossel.addEventListener("mouseenter", pararAutoPlay);
       carrossel.addEventListener("mouseleave", iniciarAutoPlay);
   
       let touchStartX = 0;
       let touchEndX = 0;
   
       carrossel.addEventListener(
           "touchstart",
           (evento) => {
               touchStartX = evento.changedTouches[0].screenX;
           },
           { passive: true }
       );
   
       carrossel.addEventListener(
           "touchend",
           (evento) => {
               touchEndX = evento.changedTouches[0].screenX;
               const diferenca = touchStartX - touchEndX;
   
               if (Math.abs(diferenca) > 50) {
                   if (diferenca > 0) {
                       proximoSlide();
                   } else {
                       slideAnterior();
                   }
                   reiniciarAutoPlay();
               }
           },
           { passive: true }
       );
   
       iniciarAutoPlay();
   
       return {
           proximoSlide,
           slideAnterior,
           reiniciarAutoPlay,
           estaVisivel
       };
   }
   
   /* ==========================================================================
      AUXILIARES DE WHATSAPP
      ========================================================================== */
   function montarMensagemWhatsapp({ nome, email, whatsapp, tv }) {
       return [
           TEXTO_PLANO_WHATSAPP,
           "",
           `*Nome completo:* ${nome}`,
           `*E-mail:* ${email}`,
           `*WhatsApp:* ${whatsapp}`,
           `*Modelo da TV:* ${tv}`
       ].join("\n");
   }
   
   function criarUrlWhatsapp(numeroDestino, mensagem) {
       const numeroLimpo = String(numeroDestino || "").replace(/\D/g, "");
       return `https://wa.me/${numeroLimpo}?text=${encodeURIComponent(mensagem)}`;
   }
   
   /* ==========================================================================
      MODAL DE CADASTRO, VALIDAÇÃO E ENVIO PARA WHATSAPP
      ========================================================================== */
   function iniciarModalCadastro() {
       const backdrop = document.getElementById("modalCadastroBackdrop");
       const modal = document.getElementById("modalCadastro");
       const btnFechar = document.getElementById("fecharModalCadastro");
       const form = document.getElementById("formCadastroOrbital");
       const sucessoBox = document.getElementById("modalSucesso");
       const resumoSucesso = document.getElementById("resumoCadastroSucesso");
       const btnConcluirSucesso = document.getElementById("btnConcluirSucesso");
   
       const tagEl = document.getElementById("modalCadastroTag");
       const tituloEl = document.getElementById("modalCadastroTitulo");
       const descricaoEl = document.getElementById("modalCadastroDescricao");
   
       const inputNome = document.getElementById("nomeCompleto");
       const inputEmail = document.getElementById("emailUsuario");
       const inputWhatsapp = document.getElementById("whatsappUsuario");
       const inputTv = document.getElementById("modeloTelevisao");
   
       const erroNome = document.getElementById("erroNomeCompleto");
       const erroEmail = document.getElementById("erroEmailUsuario");
       const erroWhatsapp = document.getElementById("erroWhatsappUsuario");
       const erroTv = document.getElementById("erroModeloTelevisao");
   
       if (!backdrop || !modal || !form || !inputNome || !inputEmail || !inputWhatsapp || !inputTv) {
           return;
       }
   
       let modalAberto = false;
       let ultimoElementoFocado = null;
   
       function obterGatilhosConversao() {
           const candidatos = document.querySelectorAll(
               "[data-modal-trigger], .btnAssinar, .btnAssistir, .btnAssinarGrande"
           );
   
           return Array.from(candidatos).filter((el) => {
               if (modal.contains(el)) return false;
               const texto = (el.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
               return (
                   el.hasAttribute("data-modal-trigger") ||
                   texto.includes("assinar plano") ||
                   texto.includes("assistir agora") ||
                   texto.includes("assinar agora")
               );
           });
       }
   
       function aplicarContextoGatilho(gatilho) {
           const tipo = gatilho ? gatilho.getAttribute("data-modal-trigger") : "";
           const textoBotao = gatilho
               ? (gatilho.textContent || "").replace(/\s+/g, " ").trim().toLowerCase()
               : "";
   
           if (tipo === "assistir" || textoBotao.includes("assistir agora")) {
               if (tagEl) tagEl.textContent = "ACESSO IMEDIATO • R$ 34,99/MÊS";
               if (tituloEl) tituloEl.textContent = "Cadastre-se para assistir";
               if (descricaoEl) {
                   descricaoEl.textContent =
                       "Informe seus dados para liberar o acesso ao catálogo completo da Orbital PLAY (pagamento via Pix, sem renovação automática).";
               }
           } else {
               if (tagEl) tagEl.textContent = "PLANO MENSAL • R$ 34,99/MÊS";
               if (tituloEl) tituloEl.textContent = "Complete seu cadastro";
               if (descricaoEl) {
                   descricaoEl.textContent =
                       "Preencha seus dados para liberar o acesso à Orbital PLAY. Pagamento apenas via Pix, sem renovação automática.";
               }
           }
       }
   
       function limparEstadoCampo(input, erroEl) {
           const grupo = input.closest(".campo-grupo");
           if (grupo) {
               grupo.classList.remove("invalido", "valido");
           }
           input.removeAttribute("aria-invalid");
           if (erroEl) {
               erroEl.textContent = "";
           }
       }
   
       function definirErroCampo(input, erroEl, mensagem) {
           const grupo = input.closest(".campo-grupo");
           if (grupo) {
               grupo.classList.remove("valido");
               grupo.classList.add("invalido");
           }
           input.setAttribute("aria-invalid", "true");
           if (erroEl) {
               erroEl.textContent = mensagem;
           }
       }
   
       function definirValidoCampo(input, erroEl) {
           const grupo = input.closest(".campo-grupo");
           if (grupo) {
               grupo.classList.remove("invalido");
               grupo.classList.add("valido");
           }
           input.removeAttribute("aria-invalid");
           if (erroEl) {
               erroEl.textContent = "";
           }
       }
   
       function formatarWhatsappBR(valor) {
           const digitos = valor.replace(/\D/g, "").slice(0, 11);
           if (digitos.length === 0) return "";
           if (digitos.length <= 2) return `(${digitos}`;
           if (digitos.length <= 6) return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
           if (digitos.length <= 10) {
               return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 6)}-${digitos.slice(6)}`;
           }
           return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
       }
   
       function validarNome() {
           const valor = inputNome.value.trim();
           if (!valor) {
               definirErroCampo(inputNome, erroNome, "Informe seu nome completo.");
               return false;
           }
           const partes = valor.split(/\s+/).filter((parte) => parte.length >= 2);
           if (partes.length < 2 || valor.length < 5) {
               definirErroCampo(inputNome, erroNome, "Digite seu nome e sobrenome completos.");
               return false;
           }
           definirValidoCampo(inputNome, erroNome);
           return true;
       }
   
       function validarEmail() {
           const valor = inputEmail.value.trim();
           const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
           if (!valor) {
               definirErroCampo(inputEmail, erroEmail, "Informe seu e-mail.");
               return false;
           }
           if (!regexEmail.test(valor)) {
               definirErroCampo(inputEmail, erroEmail, "Digite um endereço de e-mail válido.");
               return false;
           }
           definirValidoCampo(inputEmail, erroEmail);
           return true;
       }
   
       function validarWhatsapp() {
           const digitos = inputWhatsapp.value.replace(/\D/g, "");
           if (!digitos) {
               definirErroCampo(inputWhatsapp, erroWhatsapp, "Informe seu WhatsApp com DDD.");
               return false;
           }
           const ddd = Number(digitos.slice(0, 2));
           if (digitos.length < 10 || digitos.length > 11 || ddd < 11 || ddd > 99) {
               definirErroCampo(
                   inputWhatsapp,
                   erroWhatsapp,
                   "Digite um número válido com DDD (10 ou 11 dígitos)."
               );
               return false;
           }
           if (digitos.length === 11 && digitos[2] !== "9") {
               definirErroCampo(
                   inputWhatsapp,
                   erroWhatsapp,
                   "Celulares com 11 dígitos devem começar com 9 após o DDD."
               );
               return false;
           }
           definirValidoCampo(inputWhatsapp, erroWhatsapp);
           return true;
       }
   
       function validarTv() {
           const valor = inputTv.value.trim();
           if (!valor) {
               definirErroCampo(inputTv, erroTv, "Informe o modelo da sua televisão.");
               return false;
           }
           if (valor.length < 2) {
               definirErroCampo(
                   inputTv,
                   erroTv,
                   "Digite pelo menos 2 caracteres para o modelo da TV."
               );
               return false;
           }
           definirValidoCampo(inputTv, erroTv);
           return true;
       }
   
       function resetarFormulario() {
           form.reset();
           limparEstadoCampo(inputNome, erroNome);
           limparEstadoCampo(inputEmail, erroEmail);
           limparEstadoCampo(inputWhatsapp, erroWhatsapp);
           limparEstadoCampo(inputTv, erroTv);
           form.hidden = false;
           if (sucessoBox) {
               sucessoBox.hidden = true;
           }
       }
   
       function abrirModal(gatilho) {
           ultimoElementoFocado =
               document.activeElement instanceof HTMLElement ? document.activeElement : null;
   
           aplicarContextoGatilho(gatilho);
           resetarFormulario();
   
           modalAberto = true;
           document.body.classList.add("modal-cadastro-aberto");
           backdrop.classList.add("ativo");
           backdrop.setAttribute("aria-hidden", "false");
   
           requestAnimationFrame(() => {
               inputNome.focus();
           });
       }
   
       function fecharModal() {
           if (!modalAberto) return;
   
           modalAberto = false;
           backdrop.classList.remove("ativo");
           backdrop.setAttribute("aria-hidden", "true");
           document.body.classList.remove("modal-cadastro-aberto");
   
           if (ultimoElementoFocado && document.body.contains(ultimoElementoFocado)) {
               ultimoElementoFocado.focus();
           }
           ultimoElementoFocado = null;
       }
   
       obterGatilhosConversao().forEach((gatilho) => {
           gatilho.addEventListener("click", (evento) => {
               evento.preventDefault();
               abrirModal(gatilho);
           });
       });
   
       modal.addEventListener("click", (evento) => {
           evento.stopPropagation();
       });
   
       backdrop.addEventListener("click", (evento) => {
           if (evento.target === backdrop) {
               fecharModal();
           }
       });
   
       if (btnFechar) {
           btnFechar.addEventListener("click", fecharModal);
       }
   
       if (btnConcluirSucesso) {
           btnConcluirSucesso.addEventListener("click", fecharModal);
       }
   
       document.addEventListener("keydown", (evento) => {
           if (evento.key === "Escape" && modalAberto) {
               evento.preventDefault();
               fecharModal();
           }
       });
   
       inputWhatsapp.addEventListener("input", () => {
           const formatado = formatarWhatsappBR(inputWhatsapp.value);
           if (inputWhatsapp.value !== formatado) {
               inputWhatsapp.value = formatado;
           }
           const grupo = inputWhatsapp.closest(".campo-grupo");
           if (grupo && grupo.classList.contains("invalido")) {
               validarWhatsapp();
           } else {
               limparEstadoCampo(inputWhatsapp, erroWhatsapp);
           }
       });
   
       [
           [inputNome, erroNome, validarNome],
           [inputEmail, erroEmail, validarEmail],
           [inputTv, erroTv, validarTv]
       ].forEach(([input, erroEl, validador]) => {
           input.addEventListener("input", () => {
               const grupo = input.closest(".campo-grupo");
               if (grupo && grupo.classList.contains("invalido")) {
                   validador();
               } else {
                   limparEstadoCampo(input, erroEl);
               }
           });
       });
   
       inputNome.addEventListener("blur", validarNome);
       inputEmail.addEventListener("blur", validarEmail);
       inputWhatsapp.addEventListener("blur", validarWhatsapp);
       inputTv.addEventListener("blur", validarTv);
   
       form.addEventListener("submit", (evento) => {
           evento.preventDefault();
   
           const nomeOk = validarNome();
           const emailOk = validarEmail();
           const whatsappOk = validarWhatsapp();
           const tvOk = validarTv();
   
           if (!nomeOk || !emailOk || !whatsappOk || !tvOk) {
               const primeiroInvalido = form.querySelector('.campo-input[aria-invalid="true"]');
               if (primeiroInvalido instanceof HTMLElement) {
                   primeiroInvalido.focus();
               }
               return;
           }
   
           const nomeLimpo = inputNome.value.trim();
           const emailLimpo = inputEmail.value.trim();
           const whatsappLimpo = inputWhatsapp.value.trim();
           const tvLimpa = inputTv.value.trim();
   
           const mensagem = montarMensagemWhatsapp({
               nome: nomeLimpo,
               email: emailLimpo,
               whatsapp: whatsappLimpo,
               tv: tvLimpa
           });
   
           const urlWhatsapp = criarUrlWhatsapp(NUMERO_WHATSAPP_DESTINO, mensagem);
   
           const novaJanela = window.open(urlWhatsapp, "_blank", "noopener,noreferrer");
           if (!novaJanela) {
               window.location.href = urlWhatsapp;
           }
   
           form.hidden = true;
           if (sucessoBox) {
               if (resumoSucesso) {
                   resumoSucesso.innerHTML = `Cadastro registrado para <strong>${nomeLimpo}</strong> (${emailLimpo} • ${whatsappLimpo} • TV: ${tvLimpa}). Caso o WhatsApp não abra automaticamente, <a href="${urlWhatsapp}" target="_blank" rel="noopener noreferrer" style="color: var(--accent-light); text-decoration: underline;">clique aqui para enviar</a>.`;
               }
               sucessoBox.hidden = false;
               if (btnConcluirSucesso) {
                   btnConcluirSucesso.focus();
               }
           }
       });
   }