# Atividades de Fixação — Módulo 08 e 09: Gerenciamento e Publicação de Imagens

---

## 1. Gerenciamento de Imagens Localmente

### A. Criando uma imagem a partir de um Dockerfile
Para criar uma imagem a partir de um Dockerfile no diretório atual e nomeá-la (tagueá-la) como `minha-app:1.0.0`, executamos:

```bash
docker build -t minha-app:1.0.0 .
```

### B. Listando imagens no ambiente local
Para verificar a lista de todas as imagens que estão salvas localmente no computador, rodamos:

```bash
docker images
```
*Este comando exibe informações como nome do repositório, tag, ID da imagem, data de criação e tamanho em disco.*

### C. Removendo imagens não utilizadas
Para remover uma imagem específica (desde que ela não esteja sendo utilizada por nenhum contêiner ativo ou parado), rodamos:

```bash
docker rmi minha-app:1.0.0
```

Se quisermos fazer uma limpeza completa de imagens órfãs e não utilizadas (dangling images), podemos usar:

```bash
docker image prune
```

---

## 2. Perguntas Teóricas: Parte 1

### Como o cache de camadas do Docker acelera a construção de imagens?
O Docker constrói imagens com base em um sistema de arquivos em camadas (*Union File System*). Cada instrução no `Dockerfile` (ex: `RUN`, `COPY`, `ADD`) gera uma nova camada imutável.
* Durante o processo de build (`docker build`), o Docker verifica se a instrução e os arquivos envolvidos são idênticos aos de um build anterior.
* Se nada mudou, o Docker simplesmente reutiliza a camada correspondente diretamente do **cache**, pulando a reexecução do comando (como o download de pacotes ou compilação de código).
* Por isso, é uma boa prática estruturar o `Dockerfile` colocando comandos que mudam com pouca frequência (ex: instalação de dependências como `npm install` ou `pip install`) antes de comandos que mudam frequentemente (ex: cópia do código-fonte da aplicação).

---

## 3. Publicando Imagens no Docker Hub

### A. Processo de Publicação
1. **Autenticação**: Faça login na sua conta do Docker Hub pelo terminal:
   ```bash
   docker login
   ```
   *Insira seu usuário e senha/token de acesso do Docker Hub.*

2. **Tagueamento**: Crie uma tag apontando para o seu repositório pessoal no Docker Hub. O formato deve ser `usuario_dockerhub/nome_imagem:tag`:
   ```bash
   docker tag minha-app:1.0.0 seuusuario/minha-app:1.0.0
   ```

3. **Publicação (Push)**: Envie a imagem para o Docker Hub:
   ```bash
   docker push seuusuario/minha-app:1.0.0
   ```

### B. Baixando e executando imagem de outro usuário
Para fazer o download e rodar uma imagem pública enviada por outro desenvolvedor, basta executar o comando apontando para o repositório dele:

```bash
docker run -d -p 80:80 usuario_externo/nome_imagem:tag
```

---

## 4. Pergunta Teórica: Parte 2

### Qual a importância do versionamento de imagens Docker?
O versionamento de imagens (utilizando tags como `1.0.0`, `1.1.0-alpine`, `v2-stable` em vez de apenas usar `latest`) é crucial em ambientes profissionais pelos seguintes motivos:
1. **Reprodutibilidade**: Garante que o ambiente de produção execute exatamente o mesmo código homologado em testes. Se usarmos sempre a tag genérica `latest`, uma nova versão pode ser publicada no Docker Hub e baixada em produção silenciosamente, quebrando o sistema devido a incompatibilidades.
2. **Rollback Rápido**: Se um deploy apresentar bugs, é possível reverter instantaneamente para a versão estável anterior apenas alterando a tag da imagem para a versão anterior (ex: de `1.2.0` para `1.1.9`).
3. **Histórico de Deployments**: Permite rastrear exatamente quais alterações de código estão presentes em cada imagem distribuída no registro.
