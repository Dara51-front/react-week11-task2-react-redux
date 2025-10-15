import { TodoList } from "./components/TodoList/TodoLits.jsx";
import { ToAddTodo } from "./components/ToAddTodo/ToAddTodo.jsx";
import { ControlPanel } from "./components/ControlPanel/ControlPanel.jsx";

export default function App() {
  return (
    <>
      <ControlPanel />
      <ToAddTodo />
      <TodoList />
    </>
  );
}
