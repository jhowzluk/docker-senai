# Atividades de Fixação — Módulo 03: Gerenciamento de Contêineres

## 1. Parando um Contêiner

Para parar um contêiner que está rodando ativamente, utilizamos o comando:

```bash
docker stop <container_id_ou_nome>
```

### Explicação do comportamento:
O comando envia primeiramente um sinal `SIGTERM` (solicitação de parada graciosa) para o processo principal (PID 1) rodando dentro do contêiner. Isso dá tempo para a aplicação finalizar conexões ativas e salvar estados pendentes. Se o contêiner não parar após um período de tolerância padrão (geralmente 10 segundos), o Docker envia um sinal `SIGKILL` para encerrá-lo abruptamente.

---

## 2. Removendo um Contêiner

Para apagar permanentemente um contêiner que já foi parado, liberando os recursos em disco, utilizamos:

```bash
docker rm <container_id_ou_nome>
```

*Nota: Se o contêiner ainda estiver em execução e quisermos forçar a sua remoção sem pará-lo primeiro, podemos adicionar a flag `-f` (force), executando `docker rm -f <container_id>`.*

---

## 3. Perguntas Teóricas

### A. O que significa dizer que um contêiner é efêmero?
Dizer que um contêiner é **efêmero** significa que ele foi projetado para ser temporário, descartável e de curta duração. Um contêiner pode ser parado, destruído e recriado do zero a qualquer momento, sem que isso cause impactos no funcionamento geral do sistema. O estado ou quaisquer dados salvos dentro do sistema de arquivos interno de um contêiner (na sua camada de escrita temporária) são completamente perdidos quando ele é removido.

### B. Quais as vantagens desse conceito no desenvolvimento e deploy de aplicações?
1. **Consistência absoluta**: Garante que o ambiente esteja sempre "limpo". Não há o risco de uma execução anterior deixar resíduos (arquivos temporários, logs acumulados, configurações órfãs) que alterem o comportamento da aplicação em execuções futuras.
2. **Facilidade de Escalonamento (Scaling)**: Se a aplicação precisa aguentar mais carga, basta subir novas réplicas idênticas a partir da mesma imagem de forma instantânea.
3. **Atualizações Simplificadas (Blue-Green/Rolling Deployments)**: Para atualizar um sistema para uma versão mais nova, não atualizamos o contêiner existente. Em vez disso, destruímos o contêiner antigo e subimos um novo a partir da imagem atualizada.
4. **Resiliência e Auto-recuperação**: Se um contêiner apresentar falhas ou travar, os orquestradores (como Kubernetes ou Docker Swarm) podem simplesmente eliminá-lo e criar outro idêntico para substituí-lo em segundos.
