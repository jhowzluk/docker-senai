# Atividades de Fixação — Módulo 06 e 07: Volume, Persistência de Dados e Redes no Docker

As soluções práticas de volume e redes estão totalmente estruturadas na pasta [exemplo-volume](./exemplo-volume).

---

## 1. Exercícios de Fixação — Parte 1: Volumes e Persistência

### A. Criação de contêiner com volume e teste de remoção
Para criar um contêiner utilizando um volume nomeado, podemos rodar o comando:

```bash
docker run -d --name meu-postgres -v dados_banco:/var/lib/postgresql/data -e POSTGRES_PASSWORD=senha123 postgres:16-alpine
```

* `-v dados_banco:/var/lib/postgresql/data`: Cria um volume nomeado chamado `dados_banco` apontando para o diretório de dados do Postgres.

Para verificar a persistência:
1. Conecte no banco e insira um dado.
2. Remova o contêiner:
   ```bash
   docker rm -f meu-postgres
   ```
3. Suba um novo contêiner utilizando o mesmo volume:
   ```bash
   docker run -d --name meu-postgres-novo -v dados_banco:/var/lib/postgresql/data -e POSTGRES_PASSWORD=senha123 postgres:16-alpine
   ```
4. Ao conectar no novo banco, os dados criados anteriormente continuam lá intactos, demonstrando que o ciclo de vida dos dados é independente do contêiner.

### B. Por que volumes são essenciais em ambientes de produção?
1. **Evitam perda de dados (Data Loss)**: Contêineres são efêmeros e descartáveis. Sem volumes, toda vez que uma aplicação fosse atualizada (removendo o contêiner antigo e inserindo um novo), todos os dados do banco de dados seriam apagados.
2. **Desempenho**: Gravar dados diretamente no sistema de arquivos do contêiner (através do driver de armazenamento de camadas do Docker) é mais lento devido ao processo de cópia em gravação (*copy-on-write*). Volumes escrevem diretamente no disco do host, garantindo maior I/O.
3. **Compartilhamento de dados**: Permite que múltiplos contêineres acessem e leiam/escrevam no mesmo conjunto de arquivos simultaneamente.

---

## 2. Exercícios de Fixação — Parte 2: Redes no Docker

### A. Criação de rede personalizada e conexão de contêineres
1. Criamos a rede personalizada:
   ```bash
   docker network create minha-rede
   ```
2. Executamos os contêineres na rede criada:
   ```bash
   docker run -d --name db --network minha-rede mongo:latest
   docker run -d --name app --network minha-rede Alpine/git sleep 3600
   ```

### B. Verificação de conectividade
Para verificar a conectividade do contêiner `app` com o contêiner `db`, executamos um comando de `ping` a partir de dentro do `app` usando o próprio nome do contêiner `db` como hostname (graças ao DNS embutido no Docker):

```bash
docker exec -it app ping db
```

### C. Qual a função das redes Docker?
A função das redes Docker é gerenciar e isolar a comunicação entre contêineres e o mundo externo. Elas criam redes virtuais onde os contêineres conectados podem conversar de forma segura por meio de um DNS interno (permitindo usar o nome do contêiner em vez de seu endereço IP dinâmico) sem expor portas desnecessárias ao sistema hospedeiro.

### D. Principais tipos de redes Docker (conceitual):
* **bridge**: É o driver padrão. Cria uma rede de ponte virtual dentro do host. Contêineres conectados a esta rede podem se comunicar, mas são isolados de contêineres que não pertencem a ela. Geralmente usada para aplicações rodando em um único host físico.
* **host**: Remove o isolamento de rede entre o contêiner e o host Docker. O contêiner compartilha diretamente a pilha de rede da máquina hospedeira (se a aplicação escuta na porta 80, ela estará exposta diretamente na porta 80 física do host, sem mapeamento).
* **overlay**: Cria uma rede distribuída através de múltiplos hosts físicos que estejam rodando Docker Daemon. É ideal para comunicação segura em arquiteturas clusterizadas como Docker Swarm e Kubernetes, unindo contêineres em servidores diferentes como se estivessem na mesma rede local.
