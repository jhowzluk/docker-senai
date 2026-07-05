# Atividades de Fixação — Módulo 02: Compreendendo Contêineres e Imagens

## 1. Execução Prática com Ubuntu

Executamos o comando interativo:

```bash
docker run -it ubuntu bash
```

### Explicação do comportamento:
* A flag `-i` (interactive) mantém a entrada padrão (stdin) aberta, permitindo interagir com o contêiner.
* A flag `-t` (tty) aloca um terminal virtual (pseudo-TTY), fornecendo um prompt interativo.
* Ao executar este comando, somos colocados diretamente dentro de uma sessão do terminal (`bash`) de um sistema isolado Ubuntu executando em contêiner. Qualquer comando rodado lá dentro (ex: `apt update`, `ls`, `whoami`) rodará de forma isolada do nosso sistema hospedeiro.

---

## 2. Perguntas Teóricas

### A. O que é uma imagem Docker?
Uma **imagem Docker** é um pacote somente leitura (read-only), estático e imutável, que contém todas as instruções necessárias para criar um contêiner. Ela funciona como um "projeto", "gabarito" ou "snapshot" contendo o sistema de arquivos base, código da aplicação, bibliotecas, variáveis de ambiente e arquivos de configuração. Imagens são organizadas em camadas (layers) reutilizáveis.

### B. O que é um contêiner?
Um **contêiner** é uma instância ativa, em tempo de execução (runtime), de uma imagem Docker. Se a imagem é o "molde" ou "classe", o contêiner é o "objeto" instanciado na memória. Ele possui uma camada de leitura/escrita (writable layer) por cima das camadas somente leitura da imagem, permitindo que a aplicação salve arquivos e altere estados temporariamente enquanto estiver ativa.

### C. Qual a diferença entre eles?
A relação é análoga à de um **programa** e um **processo** em execução:
* **Imagem**: É estática, somente leitura, persistida em disco e imutável. Você pode compartilhar imagens no Docker Hub.
* **Contêiner**: É dinâmico, possui estado ativo, consome memória/CPU, pode ser iniciado, pausado, parado e removido, e possui uma camada temporária de escrita.

---

## 3. Pesquisa e Execução de Banco de Dados (MySQL)

### A. Baixando a imagem
Para fazer o download da imagem oficial do MySQL diretamente do Docker Hub, utilizamos o comando:

```bash
docker pull mysql
```

### B. Executando o contêiner localmente
Para iniciar o MySQL localmente de forma simples (em segundo plano/detached mode), permitindo conexões sem senha inicialmente para fins de teste, executamos:

```bash
docker run --name meu-mysql -e MYSQL_ALLOW_EMPTY_PASSWORD=yes -d mysql
```

* `--name meu-mysql`: Nomeia o contêiner para facilitar o gerenciamento.
* `-e MYSQL_ALLOW_EMPTY_PASSWORD=yes`: Define a variável de ambiente que permite inicializar o banco sem exigir senha para o usuário root.
* `-d`: Executa o contêiner em segundo plano (detached mode).
