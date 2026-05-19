import Todos from "./components/Todos";
import DisplayTodos from "./components/DisplayTodos";

function App() {
  return (
    <main className="app">
      <section className="todo-wrapper">
        <h1>ToDo App</h1>
        <Todos />
        <DisplayTodos />
      </section>
    </main>
  );
}

export default App;
