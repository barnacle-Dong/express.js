const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static('public'));

const DATA_FILE = 'todos.json';

// JSON 파일 읽기
function readTodos() {
  if (!fs.existsSync(DATA_FILE)) return [];
  const data = fs.readFileSync(DATA_FILE, 'utf8');
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// JSON 파일 저장
function writeTodos(todos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
}

// GET todos
app.get('/api/todos', (req, res) => {
  const todos = readTodos();
  res.json(todos);
});

// POST todo (할 일, 마감 기한 추가)
app.post('/api/todos', (req, res) => {
  const todos = readTodos();
  const todo = {
    id: Date.now(),
    text: req.body.text,
    dueDate: req.body.dueDate,
    completed: false
  };
  todos.push(todo);
  writeTodos(todos);
  res.json({ message: '추가 완료' });
});

// PUT todo (수정 및 완료 체크)
app.put('/api/todos/:id', (req, res) => {
  let todos = readTodos();
  const id = parseInt(req.params.id);
  todos = todos.map(todo => {
    if (todo.id === id) {
      return { ...todo, ...req.body };
    }
    return todo;
  });
  writeTodos(todos);
  res.json({ message: '수정 완료' });
});

// DELETE todo
app.delete('/api/todos/:id', (req, res) => {
  let todos = readTodos();
  const id = parseInt(req.params.id);
  todos = todos.filter(todo => todo.id !== id);
  writeTodos(todos);
  res.json({ message: '삭제 완료' });
});

app.listen(PORT, () => {
  console.log(`서버 실행 중: http://localhost:${PORT}`);
});