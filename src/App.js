import React from 'react';
import './App.css';
import RenderComponent from './RenderComponent';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      input: '',
      todos: [
        { id: 1, name: 'First task' },
        { id: 2, name: 'Second task' },
        { id: 3, name: 'Third task' },
      ],
      nextId: 4,
    };

    this.addTodo = this.addTodo.bind(this);
    this.onChangeHandler = this.onChangeHandler.bind(this);
    this.onEnterHandler = this.onEnterHandler.bind(this);
    this.deleteTodo = this.deleteTodo.bind(this);
    this.clearTodos = this.clearTodos.bind(this);
  }

  componentDidMount() {
    try {
      const savedTodos = JSON.parse(localStorage.getItem('todos'));
      const savedNextId = JSON.parse(localStorage.getItem('nextId'));
      if (Array.isArray(savedTodos)) {
        this.setState({ todos: savedTodos });
      }
      if (typeof savedNextId === 'number' && !Number.isNaN(savedNextId)) {
        this.setState({ nextId: savedNextId });
      }
    } catch (e) {
      // ignore corrupt storage
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (
      prevState.todos !== this.state.todos ||
      prevState.nextId !== this.state.nextId
    ) {
      try {
        localStorage.setItem('todos', JSON.stringify(this.state.todos));
        localStorage.setItem('nextId', JSON.stringify(this.state.nextId));
      } catch (e) {
        // ignore storage errors
      }
    }
  }

  addTodo() {
    const trimmed = this.state.input.trim();
    if (trimmed === '') return;
    const newTodo = { id: this.state.nextId, name: trimmed };
    this.setState((prev) => ({
      todos: [...prev.todos, newTodo],
      input: '',
      nextId: prev.nextId + 1,
    }));
  }

  onChangeHandler(e) {
    this.setState({ input: e.target.value });
  }

  onEnterHandler(e) {
    if (e.key === 'Enter') {
      this.addTodo();
    }
  }

  deleteTodo(id) {
    this.setState((prev) => ({ todos: prev.todos.filter((t) => t.id !== id) }));
  }

  clearTodos() {
    this.setState({ todos: [], input: '', nextId: 1 }, () => {
      try {
        localStorage.removeItem('todos');
        localStorage.removeItem('nextId');
      } catch (e) {
        // ignore storage errors
      }
    });
  }

  render() {
    const { input, todos } = this.state;
    return (
      <div className='App'>
        <header className='App-header'>
          <input
            placeholder='Enter todo name'
            onKeyDown={this.onEnterHandler}
            onChange={this.onChangeHandler}
            value={input}
          />
          <h2>{todos.length}</h2>
          <RenderComponent todos={todos} onDelete={this.deleteTodo} />
          <div>
            <button onClick={this.addTodo}>Add TO DO</button>
            <button onClick={this.clearTodos} style={{ marginLeft: 8 }}>
              Clear Todo List
            </button>
          </div>
        </header>
      </div>
    );
  }
}

export default App;
