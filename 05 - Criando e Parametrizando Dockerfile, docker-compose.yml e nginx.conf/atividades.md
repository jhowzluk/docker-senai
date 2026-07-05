# Atividades de Fixação — Módulo 05: Criando e Parametrizando Dockerfile, docker-compose.yml e nginx.conf

As soluções práticas deste módulo estão totalmente estruturadas e implementadas na pasta [ambiente](./ambiente).

## 1. Criação do Dockerfile para uma Aplicação Simples

A API Node.js/Express foi configurada com o seguinte `Dockerfile` localizado em [ambiente/api/Dockerfile](./ambiente/api/Dockerfile):

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 4000

CMD ["npm", "start"]
```

---

## 2. Criação do `docker-compose.yml` com MySQL

O ambiente multi-serviços está configurado em [ambiente/docker-compose.yml](./ambiente/docker-compose.yml):

```yaml
services:
  web:
    image: nginx:alpine
    ports:
      - "8080:80"
    volumes:
      - ./web:/usr/share/nginx/html:ro
      - ./nginx/default.conf:/etc/nginx/conf.d/default.conf:ro
    depends_on:
      - api

  api:
    build: ./api
    expose:
      - "4000"
    depends_on:
      - db

  db:
    image: mysql:8.0
    restart: unless-stopped
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: appdb
      MYSQL_USER: appuser
      MYSQL_PASSWORD: apppass
    volumes:
      - db_data:/var/lib/mysql

volumes:
  db_data:
```

---

## 3. Configuração do `nginx.conf` (Proxy Reverso e Arquivos Estáticos)

O arquivo de configuração do Nginx está em [ambiente/nginx/default.conf](./ambiente/nginx/default.conf):

```nginx
server {
    listen 80;
    server_name localhost;

    # Serve arquivos estáticos da pasta web/
    location / {
        root /usr/share/nginx/html;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    # Proxy reverso para a API Express
    location /api/ {
        proxy_pass http://api:4000/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

---

## 4. Pergunta Teórica: Como funciona o mapeamento de portas no Docker?

O mapeamento de portas (port forwarding) no Docker serve para conectar a rede interna do contêiner à rede externa do computador hospedeiro (host). 

* Por padrão, a rede interna do contêiner é isolada. Se uma aplicação roda na porta `80` dentro do contêiner, ninguém de fora consegue acessá-la diretamente.
* Ao definir a instrução de portas no formato `PORTA_HOST:PORTA_CONTAINER` (ex: `"8080:80"`), estamos configurando o Docker para escutar requisições que chegam na porta `8080` do computador real (host) e redirecioná-las (encaminhá-las) diretamente para a porta `80` interna do contêiner.
* Isso nos permite acessar o contêiner pelo navegador digitando `http://localhost:8080`.
