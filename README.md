# Live Brain Chat

Chat em tempo real com Flask + SocketIO. Projeto de verdade, sem mock.

## Como rodar

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
python app.py
```

Abra http://localhost:5000 em 2 abas / 2 navegadores, entre com nomes diferentes e converse. Mensagem enviada em uma aba aparece na outra em tempo real.

Coloque sua logo em `static/images/logo.png`.
