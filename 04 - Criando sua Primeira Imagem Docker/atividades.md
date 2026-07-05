# Atividades de Fixação — Módulo 04: Criando sua Primeira Imagem Docker

## 1. Modificação do Dockerfile para Executar Outro Comando

Para alterar a ação que o contêiner executa por padrão ao inicializar (por exemplo, exibir a versão do Node.js instalada em vez de rodar o arquivo `app.js`), modificamos a instrução `CMD` do Dockerfile de:

```dockerfile
CMD ["node", "app.js"]
```

para:

```dockerfile
CMD ["node", "-v"]
```

Após realizar essa alteração, reconstrói-se a imagem e executa-se o contêiner:

```bash
docker build -t primeira-imagem-versao .
docker run primeira-imagem-versao
```

Isso resultará na impressão direta da versão do Node.js (ex: `v20.18.0`) no terminal e no encerramento imediato do contêiner.

---

## 2. Perguntas Teóricas

### A. Qual a função da instrução `FROM`?
A instrução `FROM` é obrigatoriamente a primeira instrução de um `Dockerfile` válido (exceto se antecedida por variáveis `ARG`). Ela define a **imagem base** sobre a qual construiremos as próximas camadas. Por exemplo, `FROM node:20-alpine` diz ao Docker para iniciar o processo de build a partir da imagem oficial pré-configurada do Node.js versão 20 utilizando a distribuição Linux minimalista Alpine.

### B. Qual a função da instrução `CMD`?
A instrução `CMD` define o **comando padrão** que será executado pelo contêiner assim que ele for iniciado. Diferente de instruções como `RUN` (que rodam durante o processo de construção da imagem/build), o `CMD` só entra em ação no momento em que o contêiner é ativado (runtime). Pode haver apenas uma instrução `CMD` ativa no `Dockerfile`; se mais de uma for especificada, apenas a última será executada.

### C. Por que o Dockerfile é importante para padronização de ambientes?
O `Dockerfile` é essencial para a padronização porque serve como a **infraestrutura como código (IaC)** do ambiente da aplicação. 
* Ele garante que qualquer desenvolvedor da equipe, servidor de staging ou ambiente de produção construa **exatamente a mesma imagem** com as mesmas versões de dependências, bibliotecas de SO e configurações, eliminando o clássico problema do *"na minha máquina funciona"*.
* Funciona como uma documentação viva e auditável do ambiente de execução do sistema.
