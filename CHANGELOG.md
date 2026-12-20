# Histórico de alterações

## v1.5.0

- Configuração de 2 a 12 jogadores ao criar uma sala.
- Configuração de 1 a 30 rodadas e de 10 a 300 segundos por rodada.
- Encerramento de sala pelo administrador com aviso em tempo real a todos os participantes e remoção do estado salvo.
- Partidas finalizadas deixam de ser restauradas quando o backend reinicia; registros finalizados antigos são limpos na inicialização do banco.
- Confirmação individual de compra/venda com empresa, quantidade e total financeiro.
- Campo de quantidade de ações otimizado para teclado numérico de celular.
- Testes automatizados do núcleo do jogo (`npm test` dentro de `server`).

## v1.6
- Substituídos os indicadores em barras por gráficos de linhas para mostrar a evolução histórica dos preços das empresas.
