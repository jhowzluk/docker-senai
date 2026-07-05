# Trilha de Docker — UniSenai 2026

Repositório contendo a resolução das atividades e desafios práticos desenvolvidos durante a **Trilha de Docker** (UniSenai 2026).

Cada módulo contém a sua respectiva apostila (`.pdf`), as respostas completas das questões teóricas de fixação (`atividades.md`) e, onde solicitado, os arquivos de código prático de laboratório (Dockerfiles, Docker Compose e configurações associadas).

---

## Estrutura dos Módulos

Abaixo está o mapeamento dos conteúdos teóricos e práticos contidos neste repositório:

| Módulo | Conteúdo e Atividades | Código Prático (Links) |
| :--- | :--- | :---: |
| **01** | [Introdução ao Docker](./01%20-%20Introdução%20ao%20Docker/atividades.md) | — |
| **02** | [Compreendendo Contêineres e Imagens](./02%20-%20Compreendendo%20Contêineres%20e%20Imagens/atividades.md) | — |
| **03** | [Gerenciamento de Contêineres](./03%20-%20Gerenciamento%20de%20Contêineres/atividades.md) | — |
| **04** | [Criando sua Primeira Imagem Docker](./04%20-%20Criando%20sua%20Primeira%20Imagem%20Docker/atividades.md) | [imagem/](./04%20-%20Criando%20sua%20Primeira%20Imagem%20Docker/imagem) |
| **05** | [Dockerfile, docker-compose.yml e nginx.conf](./05%20-%20Criando%20e%20Parametrizando%20Dockerfile,%20docker-compose.yml%20e%20nginx.conf/atividades.md) | [ambiente/](./05%20-%20Criando%20e%20Parametrizando%20Dockerfile,%20docker-compose.yml%20e%20nginx.conf/ambiente) |
| **06 e 07** | [Volume, Persistência de Dados e Redes](./06%20e%2007%20-%20Volume%20e%20Persistência%20de%20Dados%20e%20Redes%20no%20Docker/atividades.md) | [exemplo-volume/](./06%20e%2007%20-%20Volume%20e%20Persistência%20de%20Dados%20e%20Redes%20no%20Docker/exemplo-volume) |
| **08 e 09** | [Gerenciamento e Publicação de Imagens](./08%20e%2009%20-%20Gerencimento%20e%20Publicação%20de%20Imagens/atividades.md) | — |
| **10** | [Otimizando e Debugando Contêineres](./10%20-%20Otimizando%20e%20Debugando%20Contêineres/README.md) | [desafio1/](./10%20-%20Otimizando%20e%20Debugando%20Contêineres/desafio1) / [desafio2/](./10%20-%20Otimizando%20e%20Debugando%20Cont%C3%AAineres/desafio2) |

---

## Como Executar os Projetos Práticos

Cada diretório de código prático possui seu próprio arquivo instrutivo `README.md` detalhando as portas e configurações específicas, mas a execução básica segue a mesma padronização.

### Pré-requisitos
* Ter o **Docker** e o **Docker Compose** instalados (ou Docker Desktop ativo no Windows/Mac).
* Git configurado.

### Passos Gerais para Rodar os Laboratórios:
1. Navegue até o diretório do laboratório prático desejado (ex: `05 - Criando e Parametrizando.../ambiente/` ou `10 - Otimizando.../desafio2/`):
   ```bash
   cd "nome-do-diretorio"
   ```
2. Inicialize o ambiente multi-serviços com construção em segundo plano:
   ```bash
   docker compose up -d --build
   ```
3. Para parar e destruir os contêineres e redes associadas, execute:
   ```bash
   docker compose down
   ```

---

## Formato de Entrega
* As respostas teóricas foram desenvolvidas diretamente no formato **Markdown (`atividades.md`)**, o que permite a visualização interativa, responsiva e formatada diretamente pela interface do GitHub, tornando o portfólio acadêmico muito mais legível e profissional.
