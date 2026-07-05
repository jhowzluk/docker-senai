# Exemplo: Volume + Rede Docker

Demonstra persistência de dados com volume nomeado e comunicação entre serviços por uma rede interna.

## Serviços

- **banco** (Postgres): grava os dados no volume `dados_pg`.
- **adminer**: interface web para acessar o banco (http://localhost:8081).

Os dois serviços conversam pela rede `rede_interna`, sem expor o banco para fora do ambiente virtual.

## Testando a persistência

Para subir o ambiente, execute:

```bash
docker compose up -d
```

1. Acesse o Adminer (http://localhost:8081).
2. Conecte no banco:
   - **Sistema**: PostgreSQL
   - **Servidor**: `banco` (nome do serviço Docker)
   - **Usuário**: `postgres`
   - **Senha**: `senha123`
   - **Base de dados**: `persistencia`
3. Crie uma tabela ou insira alguns dados.
4. Pare e remova o ambiente com:
   ```bash
   docker compose down
   ```
5. Suba novamente:
   ```bash
   docker compose up -d
   ```

Ao reconectar via Adminer, você verá que a tabela e os dados inseridos continuam existindo, pois o volume `dados_pg` persiste os dados no computador hospedeiro mesmo após a destruição dos contêineres.
