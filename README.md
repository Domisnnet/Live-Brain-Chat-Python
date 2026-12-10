![Repo Size](https://img.shields.io/github/repo-size/Domisnnet/Live-Brain-Chat-Python?style=flat&label=REPO%20SIZE&labelColor=2d333b&color=0969da)
![Stars](https://img.shields.io/github/stars/Domisnnet/Live-Brain-Chat-Python?style=flat&label=STARS&labelColor=2d333b&color=0969da)
![Last Commit](https://img.shields.io/github/last-commit/Domisnnet/Live-Brain-Chat-Python?style=flat&label=LAST%20COMMIT&labelColor=2d333b&color=2ea44f)
![Version](https://img.shields.io/github/package-json/v/Domisnnet/Live-Brain-Chat-Python?style=flat&label=VERSION&labelColor=2d333b&color=0969da&logo=python&logoColor=white)

<h2 id="sobre-o-projeto">1. 🧠 Live Brain Chat - Flask + SocketIO 🔗</h2>

![Status do Deploy](https://img.shields.io/badge/Status-Online-brightgreen?style=flat&logo=render&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=flat-square&logo=flask&logoColor=white)
![SocketIO](https://img.shields.io/badge/Socket.IO-010101?style=flat-square&logo=socket.io&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=flat-square&logo=render&logoColor=black)
![Licença MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)
![Imagem Chat](src/assets/images/live-brain.png)


> Bem-vindo ao Repositório Oficial do **Live Brain Chat**! Um Chat em tempo real construído com `Python 3` + `Flask` + `SocketIO`, com interface moderna em `Dark Theme` , Avatares dinâmicos e diferenciação de mensagens próprias e de outros Usuários. Ideal para aprender `WebSockets` na prática.


---

<h2>📚 Tabela de Conteúdo:</h2>

| 💻 O Projeto | 🛠 Técnico | 🤝 Comunidade |
| :-----------: | :-------: | :------------: |
| [![1. Sobre](https://img.shields.io/badge/1%20-%20Sobre-4CAF50)](#sobre-o-projeto) | [![5. Destaques](https://img.shields.io/badge/5%20-%20Destaques-607D8B)](#destaques-tecnicos) | [![9. Código](https://img.shields.io/badge/9%20-%20Código-795548)](#codigo-fonte) |
| [![2. Techs](https://img.shields.io/badge/2%20-%20Techs-2196F3)](#tecnologias-utilizadas) | [![6. Como Funciona](https://img.shields.io/badge/6%20-%20Como%20Funciona-009688)](#como-funciona) | [![10. Créditos](https://img.shields.io/badge/10%20-%20Créditos-607D8B)](#creditos) |
| [![3. Acessar](https://img.shields.io/badge/3%20-%20Acessar-FF9800)](#como-acessar) | [![7. Contribuir](https://img.shields.io/badge/7%20-%20Contribuir-3F51B5)](#como-contribuir) | [![11. Licença](https://img.shields.io/badge/11%20-%20Licença-E91E63)](#licenca) |
| [![4. Funcionalidades](https://img.shields.io/badge/4%20-%20Funcionalidades-9C27B0)](#funcionalidades) | [![8. FAQ](https://img.shields.io/badge/8%20-%20FAQ-FFC107)](#faq) | [![12. Perfil](https://img.shields.io/badge/12%20-%20Perfil-212121)](#perfil-do-github) |


---

<h2 id="tecnologias-utilizadas">2. ⚙ Tecnologias Utilizadas:</h2>

| Camada | Tecnologias | Descrição |
| :----- | :---------- | :-------- |
| **Linguagem** | ![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white) | `Backend` do Chat com `Flask` |
| **WebSockets** | ![SocketIO](https://img.shields.io/badge/Socket.IO-010101?style=flat-square&logo=socket.io&logoColor=white) | Comunicação em tempo real |
| **Frontend** | ![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&labelColor=2d333b&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&labelColor=2d333b&logo=javascript&logoColor=black) | Interface do chat |
| **Hosting** | ![Render](https://img.shields.io/badge/Render-46E3B7?style=flat-square&logo=render&logoColor=black) | `Deploy` da Aplicação |


---

<h2 id="como-acessar">3. 🚀 Como Acessar:</h2>

> Clique no botão abaixo para abrir o Live Brain Chat Online:

<div align="left">
  <a href="https://live-brain-chat-python.onrender.com" target="_blank">
    <img src="src/assets/images/botao.webp" height="70" alt="Botão Acessar" />
  </a>
</div>

---

<h2 id="funcionalidades">4. 🧩 Funcionalidades Principais:</h2>

<h3>As principais Funcionalidades desse Projeto:</h3>

| Funcionalidade | Descrição |
| :------------- | :-------- |
| 💬 **Chat em Tempo Real** | Mensagens instantâneas via `WebSocket` - `SocketIO` |
| 👤 **Avatar Dinâmico** | Inicial do nome do usuário gerada automaticamente |
| 🎨 **Dark Theme Premium** | Interface escura com gradiente azul → verde |
| ⏱ **Timestamp** | Horário de envio exibido em cada mensagem |
| 🟢 **Status Online** | Indicador pulsante de conexão ativa |
| 📱 **Responsivo** | `Layout` Adaptado para → Celular, Tablet e Desktop |


---

<h2 id="destaques-tecnicos">5. 💻 Destaques Técnicos:</h2>

<h3> ⚡ WebSocket com Broadcast:</h3>

> O Servidor `Flask` escuta o evento `message` e reenvia para todos os clientes conectados via: &nbsp;`send(mensagem, broadcast=True)`. Isso permite que múltiplos usuários conversem simultaneamente sem Polling.

<h3> 🔐 Segurança com .env:</h3>

> A `SECRET_KEY` é lida da Variável de Ambiente. Em Produção, é gerada no `Render`. Localmente, existe apenas um `fallback` de Desenvolvimento. O `.gitignore` bloqueia o `.env` de ir para o Repositório.

<h3> 🚀 Deploy no Render com Eventlet:</h3>

> O deploy usa `gunicorn` com `eventlet` &nbsp;- Necessário para `SocketIO` em produção e `Python` travado em `3.11.0` via Variável de Ambiente.

```bash
gunicorn --worker-class eventlet -w 1 src.app.main:app --bind 0.0.0.0:$PORT
```

---

<h2 id="como-funciona">6. ⚡ Como Funciona por Dentro:</h2>

<h3>Fluxo de uma mensagem em tempo real:</h3>

| Passo | O que acontece |
| :----: | :------------- |
| **01** | Usuário entra e escolhe um nome |
| **02** | `SocketIO` abre uma conexão persistente |
| **03** | Usuário envia → servidor recebe evento `message` |
| **04** | Servidor faz → `send(mensagem, broadcast=True)` |
| **05** | Todos os conectados recebem na hora , sem Refresh |

> Sem Polling. Sem Refresh. Sem Banco. É conexão Aberta + `Broadcast.`

<h3>Por que <code>eventlet</code> e não <code>threading</code> ❓</h3>

> O `Flask-SocketIO` precisa de um servidor assíncrono em produção. O `eventlet` permite várias Conexões persistentes com 1 único **Worker** , sem travar uma esperando a outra. Com &nbsp;`threading`, o &nbsp;`WebSocket`  &nbsp; perde o tempo real no &nbsp;`Render.`


---

<h2 id="como-contribuir">7. 🤝 Como Contribuir:</h2>

> Deseja melhorar o design ou adicionar um novo recurso ❓. Siga o Fluxo Oficial:

| Fase   | Ação     | Link / Comando |
| :----: | :------- | :------------- |
| **01** | **Fork** | [![Fork](https://img.shields.io/badge/-Fazer%20Fork-blue?style=flat-square&logo=github)](https://github.com/Domisnnet/Live-Brain-Chat-Python/fork) |
| **02** | **Branch** | `git checkout -b feature/novo-recurso-chat` |
| **03** | **Commit** | `git commit -m 'feat: add indicador de digitando'` |
| **04** | **Push** | `git push origin feature/novo-recurso-chat` |
| **05** | **PR** | [![Abrir PR](https://img.shields.io/badge/-Abrir%20PR-green?style=flat-square&logo=git)](https://github.com/Domisnnet/Live-Brain-Chat-Python/compare) |

<h3>🐛 Encontrou um problema ❓</h3>

> Se algo não estiver funcionando como esperado, não hesite em abrir um Chamado:

[![Issues Abertas](https://img.shields.io/github/issues/Domisnnet/Live-Brain-Chat-Python?style=flat-square&color=red&logo=github)](https://github.com/Domisnnet/Live-Brain-Chat-Python/issues)
[![Report Bug](https://img.shields.io/badge/Reportar-Erro-critical?style=flat-square&logo=github)](https://github.com/Domisnnet/Live-Brain-Chat-Python/issues/new)


---

<h2 id="faq">8. 🧠 Perguntas Frequentes:</h2>

<details>
<summary><strong>Por que a primeira abertura demora? ❓</strong></summary>
<p>
  ⏳<strong>Resposta:</strong> A aplicação está no plano gratuito do Render, que dorme após um período sem uso. A primeira requisição acorda o serviço e pode levar cerca de 50 segundos.
</p>
</details>

<details>
<summary><strong>Como funciona o WebSocket? ❓</strong></summary>
<p>
  🔌<strong>Resposta:</strong> O <code>SocketIO</code> mantém uma conexão persistente entre Cliente e Servidor. Quando um usuário envia mensagem, o Servidor reenvia para todos os outros conectados em tempo real - Broadcast.
</p>
</details>

<details>
<summary><strong>As mensagens ficam Salvas? ❓</strong></summary>
<p>
  💾<strong>Resposta:</strong>Não ❌. Nada é salvo ⭕. A mensagem é entregue só pra quem está Online naquele momento. Quem entrar depois não vê o Histórico. Se o servidor Reiniciar, tudo é Limpo.
</p>
</details>

<details>
<summary><strong>Posso usar este projeto como base? ❓</strong></summary>
<p>
  🤝<strong>Resposta:</strong> Com certeza! O projeto é <code>Open Source</code> sob <code>Licença MIT</code>. Sinta-se livre para clonar, estudar e adaptar. Só não se esqueça de dar os devidos Créditos ao Autor Original do Projeto.
</p>
</details>


---

<h2 id="codigo-fonte">9. 💻 Código Fonte:</h2>

<h3>Conheça a Estrutura e Organização desse Projeto:</h3>

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)
![SocketIO](https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socket.io&logoColor=white)
![Repositório](https://img.shields.io/badge/Reposit%C3%B3rio-Domisnnet%2FLive--Brain--Chat--Python-3776AB?style=for-the-badge&logo=python&logoColor=white)


---

<h2 id="creditos">10. 📝 Créditos & Reconhecimentos:</h2>

<h3>Créditos aos Envolvidos no Projeto:</h3>

| Atribuição     | Responsável / Recurso |	Descrição                                             |
| :------------: | :-------------------- | :----------------------------------------------------- |
| **Python Dev** |	**DomisDev**         | Backend: `Flask` , `Frontend`, integração `SocketIO` e `Deploy.`                                                                                         |
| **WebSockets** | **SocketIO**          | Comunicação bidirecional em tempo real.                |
| **Hosting**    | **Render**            | Hospedagem da aplicação `Flask.`                       |


---

<h2 id="licenca">11. 📄 Licença:</h2>

Este Projeto está Licenciado sob a:  &nbsp;![Licença MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square) &nbsp; e também é: `Open Source.`


---

<h2 id="perfil-do-github">12. 👨‍💻 Perfil do GitHub:</h2>

<h4>Para conhecer os meus Projetos acesse o <code>Perfil Oficial</code> no <code>GitHub:</code></h4>

<a href="https://github.com/Domisnnet"> 
  <img src="src/assets/images/DomisDev.png" width="90" alt="Acessar perfil GitHub"> 
</a>
 
<p align="center">
  <a href="#sobre-o-projeto">
    <img src=
      "https://img.shields.io/badge/⬆️%20VOLTAR%20AO%20TOPO-26FF00?style=flat&labelColor=111827&color=0A0F1C" alt="Voltar ao topo" style="height: 30px;"
    >
  </a>
</p>
