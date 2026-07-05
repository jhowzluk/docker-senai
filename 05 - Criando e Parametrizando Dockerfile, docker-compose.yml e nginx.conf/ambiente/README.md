# Ambiente: Nginx + API Node + MySQL

Ambiente de exemplo que junta os três arquivos do módulo (Dockerfile, docker-compose.yml e nginx.conf).

## Serviços

- **web** (Nginx): serve o frontend estático em `web/` e faz proxy reverso de `/api/` para a API.
- **api** (Node/Express): responde em `/status`.
- **db** (MySQL 8): banco com volume nomeado (`db_data`) para persistência.

## Como rodar

```bash
docker compose up -d --build
```

- Frontend: http://localhost:8080
- API via proxy: http://localhost:8080/api/status

## Mapeamento de portas

No serviço `web`, `8080:80` liga a porta 8080 do host à porta 80 interna do contêiner Nginx.
