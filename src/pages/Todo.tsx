import { useEffect, useState } from "react";
import PageTitle from "@/components/PageTitle";
import TodoForm from "@/components/TodoForm";
import TodoItem from "@/components/TodoItem";
import { Todo, TodoFilter } from "@/types/todo";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export default function TodoPage() {
  const [todos, setTodos] = useLocalStorage<Todo[]>("portfolio-todos", []);
  const [filter, setFilter] = useState<TodoFilter>("all");

  useEffect(() => {
    document.title = "Todo | Rayyan Balami";
  }, []);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
              updatedAt: new Date(),
            }
          : todo
      )
    );
  };

  const updateTodo = (id: string, text: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              text,
              updatedAt: new Date(),
            }
          : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.length - activeCount;

  return (
    <article className="max-w-4xl mx-auto">
      <PageTitle title="Todo Manager" />
      
      <div className="mb-8">
        <p className="text-lg text-gray-700 mb-4">
          A simple todo manager that saves your tasks locally in your browser. 
          Your todos will persist even after closing the browser or refreshing the page.
        </p>
      </div>

      <TodoForm onAddTodo={addTodo} />

      {/* Filter buttons */}
      <div className="flex flex-wrap gap-4 mb-6">
        <button
          onClick={() => setFilter("all")}
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
        >
          All ({todos.length})
        </button>
        <button
          onClick={() => setFilter("active")}
          className={`filter-btn ${filter === "active" ? "active" : ""}`}
        >
          Active ({activeCount})
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={`filter-btn ${filter === "completed" ? "active" : ""}`}
        >
          Completed ({completedCount})
        </button>
        {completedCount > 0 && (
          <button
            onClick={clearCompleted}
            className="filter-btn text-red-600 hover:text-red-800"
          >
            Clear Completed
          </button>
        )}
      </div>

      {/* Todo list */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {filteredTodos.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <p className="text-lg mb-2">
              {filter === "all"
                ? "No todos yet. Add your first task above!"
                : filter === "active"
                ? "No active todos. Great job!"
                : "No completed todos yet."}
            </p>
            <p className="text-sm">
              {filter === "all" && "Start by adding a todo using the form above."}
              {filter === "active" && "All your todos are completed or you haven't added any yet."}
              {filter === "completed" && "Complete some todos to see them here."}
            </p>
          </div>
        ) : (
          filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onUpdate={updateTodo}
              onDelete={deleteTodo}
            />
          ))
        )}
      </div>

      {/* Stats and info */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium text-lg mb-2">📊 Stats</h3>
            <p className="text-gray-700">
              Total: {todos.length} | Active: {activeCount} | Completed: {completedCount}
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium text-lg mb-2">💾 Storage</h3>
            <p className="text-gray-700">
              Your todos are saved locally in your browser. They will persist across sessions.
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium text-lg mb-2">🎯 Tips</h3>
            <ul className="text-gray-700 text-sm space-y-1">
              <li>• Double-click a todo to edit it</li>
              <li>• Press Enter to save edits</li>
              <li>• Click the circle to mark complete</li>
              <li>• Use filters to organize your view</li>
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}