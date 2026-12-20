# Mystery Market v1.5

Jogo multiplayer de mercado de ações fictício, com painel do administrador e acesso dos participantes pelo celular.

## Recursos desta versão

- O administrador escolhe de 2 a 12 jogadores, de 1 a 30 rodadas e de 10 a 300 segundos por rodada ao criar a sala.
- A partida só começa quando todos os lugares configurados estiverem ocupados por jogadores conectados.
- O administrador pode encerrar a sala para todos. O servidor remove a sala da memória e do MySQL, e todos os participantes voltam à tela inicial para criar/entrar em uma nova partida.
- Partidas finalizadas não são restauradas após reinicialização do backend.
- A compra/venda retorna uma confirmação individual com quantidade e valor total.
- O campo de quantidade de ações usa teclado numérico no celular e aceita de 1 a 20 ações.

## Publicação

### Frontend na Vercel

- Root Directory: `client`
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variable: `VITE_SERVER_URL=https://SEU-BACKEND.onrender.com`

### Backend no Render

- Root Directory: `server`
- Build Command: `npm install`
- Start Command: `npm start`
- `CLIENT_ORIGIN=https://SEU-FRONTEND.vercel.app`
- `MYSQL_URL` é opcional; sem ela, o estado fica apenas na memória e é perdido quando o serviço reinicia.

Depois de atualizar o repositório GitHub, faça um novo deploy do backend no Render e aguarde a publicação do frontend na Vercel.
