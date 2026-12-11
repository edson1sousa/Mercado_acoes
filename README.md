# Mystery Market — MVP 1.3

Jogo multiplayer de mercado fictício. Um computador cria e administra a sala; quatro participantes entram pelo navegador do celular usando código ou QR Code.

## Novidades da versão 1.3
- **Partida rápida de 5 minutos:** 10 rodadas de 30 segundos cada. O servidor encerra automaticamente após a décima rodada, calcula o patrimônio e exibe a classificação final.

## Recursos da versão 1.2
- **Reconexão de jogadores e administrador:** tokens de sessão são guardados no navegador. Se a conexão cair ou a página for recarregada, o participante recupera a mesma carteira, saldo, pistas e lugar na partida. O lugar não é removido quando o socket desconecta.
- **Persistência MySQL opcional:** salas, jogadores, carteiras, cotações, pistas, eventos e resultados são salvos como estado JSON na tabela `game_rooms`. O servidor cria a tabela automaticamente e restaura as partidas ao iniciar.
- **Tela de resultados finais:** ao concluir a rodada 10, o sistema calcula patrimônio (dinheiro + valor das ações), ordena a classificação e mostra o campeão no painel do computador e nos celulares.

## Recursos
- Criação de sala, código de acesso e QR Code.
- Até quatro jogadores por partida.
- Painel público com cotações, ranking, feed e histórico de rodadas.
- Terminal individual com saldo, carteira e compra/venda.
- Sete empresas fictícias com regras matemáticas secretas e revelação progressiva.
- Pistas privadas e eventos aleatórios.
- Partida de 5 minutos: 10 rodadas de 30 segundos, com cronômetro controlado pelo servidor e avanço automático.

## Requisitos
- Node.js 20 ou superior
- npm
- MySQL 8+ (opcional, mas recomendado para manter dados após reiniciar o servidor)

## Instalação
Na pasta `mystery-market`:

```bash
npm run install:all
npm run dev
```

Acesse no computador: `http://localhost:5173`.

## Habilitar MySQL
1. Crie o banco de dados:

```sql
CREATE DATABASE mystery_market CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Copie `server/.env.example` para `server/.env`.
3. Ajuste `MYSQL_URL` com usuário, senha, host e banco corretos. Exemplo:

```env
MYSQL_URL=mysql://root:senha@localhost:3306/mystery_market
```

4. Reinicie o servidor. A tabela `game_rooms` será criada automaticamente.

Sem `MYSQL_URL`, o jogo funciona normalmente, mas os dados ficam somente na memória e se perdem ao reiniciar o servidor.

## Jogar com celulares na mesma rede Wi-Fi
1. Descubra o IP local do computador que executa o projeto.
2. Crie `client/.env` com `VITE_SERVER_URL=http://IP-DO-COMPUTADOR:3001`.
3. No celular, abra `http://IP-DO-COMPUTADOR:5173`.
4. Libere as portas 5173 e 3001 no firewall.
5. O administrador cria a sala e os jogadores escaneiam o QR Code ou digitam o código.

Para partidas pela internet, publique frontend e backend com HTTPS/WSS e configure `CLIENT_ORIGIN` e `VITE_SERVER_URL` para os domínios publicados.

## Regras do MVP
- Duração total: 5 minutos, divididos em 10 rodadas de 30 segundos cada.
- Cada jogador começa com 100.000 créditos fictícios.
- Cada ação começa em 10.000 créditos.
- Negociações de 1 a 20 ações por operação.
- Pistas custam 5.000 créditos.
- Eventos podem alterar uma cotação em 5%.
- Patrimônio final = saldo em dinheiro + quantidade de ações × preço final de cada ação.

## Segurança e limitações
- O token de reconexão funciona como uma credencial privada; não compartilhe o armazenamento ou o token do navegador.
- Esta versão não possui autenticação por senha nem criptografia de tokens no cliente. Para hospedagem pública, recomenda-se adicionar autenticação, HTTPS, rate limiting e políticas de backup.
- O banco guarda cada sala como JSON. Para alto volume, recomenda-se normalizar jogadores, negociações e histórico em tabelas próprias.
- QR Code utiliza serviço externo de geração de imagem.
