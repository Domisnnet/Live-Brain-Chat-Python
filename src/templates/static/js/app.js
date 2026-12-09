document.addEventListener("DOMContentLoaded", function () {
  var socket = io();
  var chatContainer = document.getElementById("chat-container");
  var usuarioInput = document.getElementById("usuario");
  var mensagemInput = document.getElementById("mensagem");
  var botao = document.getElementById("botao");

  socket.on("connect", function () { console.log("✅ Conectado ao servidor"); });
  socket.on("disconnect", function () { console.log("❌ Desconectado do servidor"); });
  socket.on("message", function (data) {
    var usuarioAtual = usuarioInput.value.trim();
    var isMine = data.startsWith(usuarioAtual + ":") && usuarioAtual !== "";
    var agora = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    var partes = data.split(":");
    var autor = partes[0].trim();
    var conteudo = partes.slice(1).join(":").trim();
    var inicial = autor.charAt(0).toUpperCase() || "?";
    var wrapper = document.createElement("div");
    wrapper.className = "msg" + (isMine ? " mine" : "");
    wrapper.innerHTML =
      '<div class="avatar">' + inicial + "</div>" +
      "<div>" +
        '<div class="msg-meta">' + autor + "</div>" +
        '<div class="bubble">' + conteudo + "</div>" +
        '<div class="msg-time">' + agora + "</div>" +
      "</div>";
    chatContainer.appendChild(wrapper);
    chatContainer.scrollTop = chatContainer.scrollHeight;
  });

  function enviarMensagem() {
    var usuario = usuarioInput.value.trim();
    var mensagem = mensagemInput.value.trim();
    if (!usuario || !mensagem) return;
    socket.send(usuario + ": " + mensagem);
    mensagemInput.value = "";
    mensagemInput.focus();
  }

  botao.addEventListener("click", enviarMensagem);
  mensagemInput.addEventListener("keypress", function (e) { if (e.key === "Enter") enviarMensagem(); });
});
