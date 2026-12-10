# Live Brain Chat

Chat em tempo real - Flask + SocketIO. Projeto de verdade, sem mock.

## Estrutura padrao

```
src/app/app.py
src/static/css|js|images|favicon.ico
src/templates/index.html
src/assets/ # so fonte/backup
```

## Como rodar

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python src/app/app.py
```

Abra http://localhost:5000 em 2 abas com nomes diferentes e converse.
Coloque sua logo em `src/static/images/logo.png` e seu favicon em `src/static/favicon.ico`.
