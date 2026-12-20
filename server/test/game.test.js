import test from 'node:test';
import assert from 'node:assert/strict';
import { GameStore } from '../src/game.js';

test('cria partida com jogadores, rodadas e duração configuráveis', () => {
  const store = new GameStore();
  const room = store.createRoom('host', 'Admin', { maxPlayers: 2, maxRounds: 3, roundSeconds: 45 });
  assert.equal(room.maxPlayers, 2);
  assert.equal(room.maxRounds, 3);
  assert.equal(room.roundSeconds, 45);
  assert.equal(store.publicState(room).maxPlayers, 2);
});

test('permite comprar duas ações e devolve recibo com total gasto', () => {
  const store = new GameStore();
  const room = store.createRoom('host', 'Admin', { maxPlayers: 2 });
  const player = store.join(room.code, 'p1', 'Ana');
  store.join(room.code, 'p2', 'Beto');
  store.start(room);
  const receipt = store.trade(room, player.id, 'aurora', 'buy', 2);
  assert.equal(receipt.quantity, 2);
  assert.equal(receipt.total, 20000);
  assert.equal(player.portfolio.aurora, 2);
  assert.equal(player.cash, 80000);
});

test('finaliza conforme o número de rodadas escolhido e não restaura partida finalizada', () => {
  const store = new GameStore();
  const room = store.createRoom('host', 'Admin', { maxPlayers: 2, maxRounds: 2, roundSeconds: 10 });
  store.join(room.code, 'p1', 'Ana');
  store.join(room.code, 'p2', 'Beto');
  store.start(room);
  store.advance(room);
  assert.equal(room.status, 'playing');
  store.advance(room);
  assert.equal(room.status, 'finished');
  assert.equal(room.round, 2);
  const restored = new GameStore();
  restored.restore([room]);
  assert.equal(restored.get(room.code), undefined);
});
