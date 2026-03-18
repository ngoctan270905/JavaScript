import './style.css'

const app = document.querySelector('#app')

app.innerHTML = `
<div id="app-container">
  <header class="blog-header">
    <div class="container">
      <h1 class="blog-logo">MyBlog</h1>
      <nav class="blog-nav">
        <a href="#">Trang chủ</a>
        <a href="#">Bài viết</a>
        <a href="#">Về tôi</a>
        <button class="btn-subscribe">Đăng ký</button>
      </nav>
    </div>
  </header>

  <main class="container">
    <section class="todo-section">
      <header class="todo-header">
        <h2>Todo List</h2>
        <p>Viết task vào, nhấn thêm và click để hoàn thành hoặc xoá.</p>
      </header>

      <form id="todo-form" class="todo-form">
        <input id="todo-input" type="text" placeholder="Tạo task..." autocomplete="off" />
        <button type="submit" class="btn-add">Thêm</button>
      </form>

      <ul id="todo-list" class="todo-list"></ul>
    </section>
  </main>

  <footer class="blog-footer">
    <div class="container">
      <p>&copy; 2026 Personal Blog. Coding with passion.</p>
    </div>
  </footer>
</div>
`

// ---------- Todo List (plain JS practice) ----------

/** @typedef {{ id: number; text: string; done: boolean }} Todo */

const todoForm = document.querySelector('#todo-form')
const todoInput = document.querySelector('#todo-input')
const todoList = document.querySelector('#todo-list')

/** @type {Todo[]} */
let todos = []

function renderTodos() {
  if (!todoList) {
    return
  } 
  todoList.innerHTML = ''

  if (todos.length === 0) {
    const empty = document.createElement('li')
    empty.className = 'todo-empty'
    empty.textContent = 'Chưa có công việc nào. Thêm task mới nhé!'
    todoList.appendChild(empty)
    return
  }

  todos.forEach((todo) => {
    const item = document.createElement('li')
    item.className = 'todo-item'

    const label = document.createElement('label')
    label.className = 'todo-label'

    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.checked = todo.done
    checkbox.addEventListener('change', () => toggleTodo(todo.id))

    const text = document.createElement('span')
    text.textContent = todo.text
    if (todo.done) text.classList.add('done')

    const deleteBtn = document.createElement('button')
    deleteBtn.type = 'button'
    deleteBtn.className = 'todo-delete'
    deleteBtn.textContent = '✕'
    deleteBtn.addEventListener('click', () => removeTodo(todo.id))

    label.append(checkbox, text)
    item.append(label, deleteBtn)
    todoList.appendChild(item)
  })
}

function addTodo(text) {
  todos = [...todos, { id: Date.now(), text, done: false }]
  renderTodos()
}

function toggleTodo(id) {
  todos = todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
  renderTodos()
}

function removeTodo(id) {
  todos = todos.filter((t) => t.id !== id)
  renderTodos()
}

if (todoForm && todoInput) {
  todoForm.addEventListener('submit', (event) => {
    event.preventDefault()
    const value = todoInput.value.trim()
    if (!value) return
    addTodo(value)
    todoInput.value = ''
    todoInput.focus()
  })
}

renderTodos()
