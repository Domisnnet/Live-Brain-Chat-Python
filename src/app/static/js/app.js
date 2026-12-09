// static/js/app.js - Live Brain Chat | JS separado do HTML
// Sem innerHTML com dados do usuario (anti-XSS), sem split(":") que quebra o texto.
document.addEventListener("DOMContentLoaded", () => {
  const socket = io();
  const chatContainer = document.getElementById("chat-container");
  const usuarioInput = document.getElementById("usuario");
  const mensagemInput = document.getElementById("mensagem");
  const botao = document.getElementById("botao");
  const onlineCount = document.getElementById("online-count");
  const typingIndicator = document.getElementById("typing-indicator");
  let joined = false;
  let typingTimer = null;

  function getUsuario() { return usuarioInput.value.trim(); }

  function renderMessage({ autor, conteudo, hora, tipo }) {
    const wrapper = document.createElement("div");
    if (tipo === "system") {
      wrapper.className = "msg system";
      const bubble = document.createElement("div");
      bubble.className = "bubble";
      bubble.textContent = conteudo; // textContent = sem XSS
      wrapper.appendChild(bubble);
    } else {
      const isMine = autor === getUsuario() && getUsuario() !== "";
      wrapper.className = "msg" + (isMine ? " mine" : "");
      const avatar = document.createElement("div");
      avatar.className = "avatar";
      avatar.textContent = (autor[0] || "?").toUpperCase();
      const content = document.createElement("div");
      const meta = document.createElement("div");
      meta.className = "msg-meta";
      meta.textContent = autor;
      const bubble = document.createElement("div");
      bubble.className = "bubble";
      bubble.textContent = conteudo;
      const time = document.createElement("div");
      time.className = "msg-time";
      time.textContent = hora || "";
      content.append(meta, bubble, time);
      wrapper.append(avatar, content);
    }
    chatContainer.appendChild(wrapper);
    chatContainer.scrollTop = chatContainer.scrollHeight;
  }

  function enviarMensagem() {
    const usuario = getUsuario();
    const mensagem = mensagemInput.value.trim();
    if (!usuario || !mensagem) return;
    if (!joined) { socket.emit("join", { usuario }); joined = true; }
    socket.emit("message", { conteudo: mensagem });
    mensagemInput.value = "";
    mensagemInput.focus();
  }

  socket.on("connect", () => console.log("✅ Conectado"));
  socket.on("disconnect", () => console.log("❌ Desconectado"));
  socket.on("message", renderMessage);
  socket.on("online_count", (data) => { onlineCount.textContent = `ONLINE: ${data.total}`; });
  socket.on("typing", (data) => {
    if (data.autor === getUsuario()) return;
    typingIndicator.hidden = false;
    typingIndicator.textContent = `${data.autor} está digitando...`;
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => { typingIndicator.hidden = true; }, 1500);
  });

  botao.addEventListener("click", enviarMensagem);
  mensagemInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") enviarMensagem();
    else socket.emit("typing", {});
  });
  usuarioInput.addEventListener("change", () => { if (getUsuario() && !joined) { socket.emit("join", { usuario: getUsuario() }); joined = true; } });
});
