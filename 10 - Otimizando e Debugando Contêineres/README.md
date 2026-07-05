# Módulo 10 — Otimizando e Debugando Contêineres

Este módulo aborda técnicas e ferramentas para diagnóstico, resolução de problemas e boas práticas de otimização em contêineres Docker. 

Abaixo estão descritos os desafios práticos de integração multi-serviços.

---

## 1. Ferramentas Essenciais de Debug

### Visualizar Logs de Contêineres
A primeira fonte de diagnóstico quando um serviço apresenta problemas ou não inicia é verificar a saída padrão de logs do contêiner:
```bash
docker logs <id_ou_nome_do_container>
```
*Dica: use a flag `-f` para acompanhar os logs em tempo real:*
```bash
docker logs -f <id_ou_nome_do_container>
```

### Acessar o Terminal do Contêiner
Para inspecionar o sistema de arquivos interno, configurações locais ou testar conectividade de dentro do contêiner:
```bash
# Para imagens baseadas em Alpine Linux (shell simples):
docker exec -it <id_ou_nome_do_container> sh

# Para imagens baseadas em Debian/Ubuntu (shell bash completo):
docker exec -it <id_ou_nome_do_container> bash
```

---

## 2. Desafios Práticos

### [Desafio 1: Ambiente PHP + Nginx + MySQL + Composer](./desafio1)
Um ambiente completo configurado com Docker Compose que une:
* **Nginx**: Atuando como servidor web frontal na porta `8082`.
* **PHP-FPM**: Interpretador PHP com extensões e Composer integrados.
* **MySQL 8.0**: Banco de dados com dados persistidos em volume local (`loja_data`).

Para executar este desafio, navegue até a pasta `desafio1` e rode:
```bash
docker compose up -d --build
```
Acesse o app pelo navegador em: `http://localhost:8082`

---

### [Desafio 2: Ambiente VueJS (Build) + Nginx + API NodeJS + MySQL](./desafio2)
Um ambiente típico de arquitetura SPA moderna baseada em microserviços configurado com Docker Compose:
* **Nginx**: Servindo arquivos de build estático do VueJS na rota `/` (porta `8083`) e agindo como proxy reverso encaminhando todas as requisições de `/api/*` para o serviço de backend Node.js.
* **Backend (API Node/Express)**: Serviço que responde em `/produtos` (porta `5000` internamente).
* **MySQL 8.0**: Banco de dados relacional com volume local (`catalogo_data`).

Para executar este desafio, navegue até a pasta `desafio2` e rode:
```bash
docker compose up -d --build
```
Acesse o frontend em: `http://localhost:8083`
Acesse a API em: `http://localhost:8083/api/produtos`
