# Atividades de Fixação — Módulo 01: Introdução ao Docker

## 1. Verificação do Funcionamento do Docker

Para verificar se o Docker está instalado e funcionando corretamente no ambiente, executamos o comando:

```bash
docker run hello-world
```

### Explicação do comportamento:
Quando este comando é executado, o Docker daemon realiza as seguintes etapas:
1. Procura pela imagem `hello-world` localmente.
2. Como a imagem não é encontrada localmente (na primeira execução), o Docker faz o download (pull) dela diretamente do repositório público **Docker Hub**.
3. Cria e inicia um novo contêiner a partir desta imagem.
4. O contêiner executa uma aplicação simples que imprime uma mensagem explicativa no terminal e, em seguida, é finalizado automaticamente.

---

## 2. Perguntas Teóricas

### A. O que é um contêiner?
Um **contêiner** é uma unidade padrão de software que empacota o código de uma aplicação junto com todas as suas dependências (bibliotecas, arquivos de configuração, runtime, etc.) necessárias para que ela seja executada de maneira rápida e confiável em qualquer ambiente de computação. Os contêineres compartilham o kernel do sistema operacional do host, garantindo isolamento de processos sem a sobrecarga de um sistema operacional completo.

### B. Qual a principal diferença entre contêineres e máquinas virtuais (VMs)?
A principal diferença reside no **nível de virtualização** e compartilhamento de recursos:
* **Máquinas Virtuais (VMs)**: Virtualizam o hardware físico. Cada VM inclui uma cópia completa de um sistema operacional (SO convidado), drivers virtuais e a aplicação. Elas são gerenciadas por um *hypervisor* (como Hyper-V, VirtualBox, VMware).
* **Contêineres**: Virtualizam o sistema operacional (especificamente o kernel). Todos os contêineres rodando em uma máquina compartilham o mesmo kernel do SO hospedeiro. Eles isolam apenas o espaço de usuário (user space).

### C. Por que contêineres são mais leves que VMs?
Os contêineres são significativamente mais leves pelas seguintes razões:
1. **Compartilhamento de Kernel**: Não necessitam carregar ou executar um sistema operacional completo separado para cada aplicação.
2. **Menor consumo de memória e CPU**: Uma VM precisa reservar uma quantidade fixa de memória e processamento para seu SO convidado. Os contêineres consomem recursos sob demanda, iniciando em poucos segundos (ou frações de segundo), enquanto uma VM pode demorar minutos para dar boot.
3. **Tamanho em disco**: Imagens de contêineres costumam ter poucos megabytes (usando distribuições minimalistas como o Alpine Linux), enquanto discos virtuais de VMs ocupam dezenas de gigabytes.
