const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PLAYERS = [
  'Яна', 'Серёжа', 'Настя', 'Надя', 'Лёша',
  'Оля', 'Вася', 'Миша', 'Арина', 'Денис'
];

const QUESTIONS = [
  { q: 'В какой стране на Новый год принято съедать 12 виноградин под бой курантов?', options: ['Испания', 'Италия', 'Франция', 'Греция'], correct: 0 },
  { q: 'Какой символ по восточному календарю наступает в 2027 году?', options: ['Огненная Лошадь', 'Огненная Коза (Овца)', 'Деревянная Змея', 'Земляная Обезьяна'], correct: 1 },
  { q: 'В каком году впервые показали фильм «Ирония судьбы, или С лёгким паром!»?', options: ['1973', '1976', '1979', '1981'], correct: 1 },
  { q: 'Из какого фильма фраза: «Какая гадость эта ваша заливная рыба!»?', options: ['Карнавальная ночь', 'Чародеи', 'Ирония судьбы', 'Джентльмены удачи'], correct: 2 },
  { q: 'Где в России находится официальная резиденция Деда Мороза?', options: ['Кострома', 'Великий Устюг', 'Суздаль', 'Архангельск'], correct: 1 },
  { q: 'Сколько раз бьют кремлёвские куранты в новогоднюю ночь?', options: ['10 раз', '12 раз', '24 раза', '60 раз'], correct: 1 },
  { q: 'В какой стране на Новый год выбрасывают старую мебель из окон?', options: ['Италия', 'Германия', 'Бразилия', 'Швеция'], correct: 0 },
  { q: 'Как зовут «коллегу» Деда Мороза в Финляндии?', options: ['Пер-Ноэль', 'Йоулупукки', 'Синтерклаас', 'Баббо Натале'], correct: 1 },
  { q: 'Какой главный ингредиент отличает советский оливье от оригинала с рябчиками?', options: ['Варёная колбаса', 'Зелёный горошек', 'Картофель', 'Свежий огурец'], correct: 0 },
  { q: 'Какой цитрус стал главным новогодним ароматом в России?', options: ['Грейпфрут', 'Мандарин', 'Лайм', 'Помело'], correct: 1 }
];

let state = {
  phase: 'LOBBY',
  round: 0,
  totalRounds: QUESTIONS.length,
  scores: Object.fromEntries(PLAYERS.map(name => [name, 0])),
  takenNames: {},
  activePlayer: null,
  currentQuestion: null,
  hostMessage: 'Подключайтесь с телефонов и выбирайте имена! Нажмите «Начать игру» на ТВ.',
  timer: 0
};

let roundTimeout = null;
let countdownInterval = null;

function broadcastState() {
  io.emit('state', {
    ...state,
    players: PLAYERS,
    occupiedNames: Object.values(state.takenNames),
    currentQuestion: state.currentQuestion ? {
      q: state.currentQuestion.q,
      options: state.currentQuestion.options,
      correct: state.phase === 'RESULT' ? state.currentQuestion.correct : null
    } : null
  });
}

function clearTimers() {
  if (roundTimeout) clearTimeout(roundTimeout);
  if (countdownInterval) clearInterval(countdownInterval);
}

function startNextRound() {
  clearTimers();
  if (state.round >= QUESTIONS.length) {
    state.phase = 'GAME_OVER';
    const sorted = Object.entries(state.scores).sort((a, b) => b[1] - a[1]);
    state.hostMessage = 'Игра окончена! Победитель — ' + sorted[0][0] + ' (' + sorted[0][1] + ' очков)!';
    broadcastState();
    return;
  }
  state.round += 1;
  state.activePlayer = null;
  state.currentQuestion = QUESTIONS[state.round - 1];
  state.phase = 'COUNTDOWN';
  state.timer = 3;
  state.hostMessage = 'Раунд ' + state.round + ' из ' + state.totalRounds + '. Приготовьте пальцы!';
  broadcastState();

  countdownInterval = setInterval(() => {
    state.timer -= 1;
    if (state.timer <= 0) {
      clearInterval(countdownInterval);
      state.phase = 'BUZZ_OPEN';
      state.hostMessage = 'Внимание на экран ТВ! Жмите кнопку первым!';
      broadcastState();
    } else {
      broadcastState();
    }
  }, 1000);
}

const HTML_PAGE = [
  '<!DOCTYPE html>',
  '<html lang="ru">',
  '<head>',
  '  <meta charset="UTF-8" />',
  '  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />',
  '  <title>Новогодняя битва 2027</title>',
  '  <script src="/socket.io/socket.io.js"><\/script>','    * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }',
  '    body { margin: 0; background: linear-gradient(135deg, #0b132b, #1c2541); color: #fff; min-height: 100vh; display: flex; flex-direction: column; }',
  '    .container { max-width: 1100px; margin: 0 auto; padding: 16px; width: 100%; flex: 1; display: flex; flex-direction: column; }',
  '    .ai-host { background: rgba(255,255,255,0.1); border-left: 5px solid #ffd166; padding: 14px 18px; border-radius: 12px; font-size: 1.15rem; margin-bottom: 18px; }',
  '    .ai-badge { font-size: 0.75rem; text-transform: uppercase; color: #ffd166; font-weight: bold; display: block; margin-bottom: 4px; }',
  '    .tv-question { background: #fff; color: #111; padding: 26px; border-radius: 20px; font-size: 1.8rem; font-weight: 800; text-align: center; margin-bottom: 20px; }',
  '    .options-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 20px; }',
  '    .option-card { background: rgba(255,255,255,0.12); padding: 18px; border-radius: 14px; font-size: 1.3rem; font-weight: 600; border: 2px solid rgba(255,255,255,0.2); }',
  '    .option-card.correct { background: #06d6a0; color: #052e22; border-color: #06d6a0; }',
  '    .leaderboard { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 8px; margin-top: auto; }',
  '    .player-score { background: rgba(0,0,0,0.35); padding: 10px 12px; border-radius: 10px; display: flex; justify-content: space-between; font-size: 1rem; }',
  '    .player-score.online { border-left: 4px solid #06d6a0; }',
  '    .player-score.active { background: #ffd166; color: #000; font-weight: bold; }',
  '    .btn { border: none; border-radius: 16px; font-weight: 800; cursor: pointer; color: #fff; }',
  '    .btn:active { transform: scale(0.96); }',
  '    .btn-start { background: #06d6a0; color: #052e22; padding: 18px 32px; font-size: 1.3rem; align-self: center; }',
  '    .name-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }',
  '    .name-btn { background: #3a506b; padding: 16px; font-size: 1.15rem; }',
  '    .name-btn:disabled { opacity: 0.35; }',
  '    .buzzer-btn { width: 100%; flex: 1; min-height: 260px; border-radius: 28px; font-size: 2rem; background: #ef476f; box-shadow: 0 10px 0 #9e1b3b; text-transform: uppercase; }',
  '    .buzzer-btn:disabled { background: #4a5568; box-shadow: none; color: #a0aec0; }',
  '    .phone-opt { background: #118ab2; padding: 18px; font-size: 1.15rem; width: 100%; margin-bottom: 10px; text-align: left; }',
  '    .mode-switch { text-align: right; margin-bottom: 10px; font-size: 0.9rem; }',
  '    .mode-switch a { color: #ffd166; }',
  '  </style>',
  '</head>',
  '<body>',
  '  <div class="container" id="app"></div>',
  '  <script>',
  '    const socket = io();',
  '    const isTV = window.location.pathname.includes("/tv");',
  '    let myName = localStorage.getItem("ny_player_name") || null;',
  '    let currentState = null;',
  '    socket.on("connect", () => { if (!isTV && myName) socket.emit("select_name", myName); });',
  '    socket.on("state", (state) => {',
  '      currentState = state;',
  '      if (!isTV && myName && !state.occupiedNames.includes(myName)) socket.emit("select_name", myName);',
  '      render();',
  '    });',
  '    function selectName(name) {',
  '      myName = name;',
  '      localStorage.setItem("ny_player_name", name);',
  '      socket.emit("select_name", name);',
  '    }',
  '    function render() {',
  '      if (!currentState) return;',
  '      const app = document.getElementById("app");',
  '      if (isTV) {',
  '        let centerHtml = "";',
  '        if (currentState.phase === "LOBBY" || currentState.phase === "GAME_OVER") {',
  '          centerHtml = `<button class="btn btn-start" onclick="socket.emit(\'start_game\')">🎄 Начать игру (${currentState.occupiedNames.length}/10 в игре)</button>`;',
  '        } else if (currentState.phase === "COUNTDOWN") {','          centerHtml = `<div class="tv-question">Раунд ${currentState.round}: старт через ${currentState.timer}...</div>`;',
  '        } else if (currentState.currentQuestion) {',
  '          const letters = ["A", "B", "C", "D"];',
  '          const optsHtml = currentState.currentQuestion.options.map((opt, idx) => {',
  '            const isCorrect = currentState.phase === "RESULT" && idx === currentState.currentQuestion.correct;',
  '            return `<div class="option-card ${isCorrect ? "correct" : ""}">${letters[idx]}. ${opt}</div>`;',
  '          }).join("");',
  '          centerHtml = `<div class="tv-question"><div style="font-size:1rem;color:#666;margin-bottom:8px;">Раунд ${currentState.round} из ${currentState.totalRounds} ${currentState.phase === "ANSWERING" ? "• Осталось " + currentState.timer + " сек." : ""}</div>${currentState.currentQuestion.q}</div><div class="options-grid">${optsHtml}</div>`;',
  '        }',
  '        const scoresHtml = currentState.players.map(p => {',
  '          const online = currentState.occupiedNames.includes(p);',
  '          const active = currentState.activePlayer === p;',
  '          return `<div class="player-score ${online ? "online" : ""} ${active ? "active" : ""}"><span>${p}</span><strong>${currentState.scores[p]}</strong></div>`;',
  '        }).join("");',
  '        app.innerHTML = `<div class="mode-switch"><a href="/">Режим телефона</a> • <a href="#" onclick="socket.emit(\'reset_game\')">Сброс</a></div><div class="ai-host"><span class="ai-badge">🤖 ИИ-Ведущий</span>${currentState.hostMessage}</div>${centerHtml}<div class="leaderboard">${scoresHtml}</div>`;',
  '        return;',
  '      }',
  '      if (!myName || !currentState.occupiedNames.includes(myName)) {',
  '        const buttons = currentState.players.map(name => {',
  '          const taken = currentState.occupiedNames.includes(name);',
  '  <style>',
