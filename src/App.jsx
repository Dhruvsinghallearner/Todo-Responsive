import { useState } from "react";
import "./App.css";
import AllTodos from "./components/allTodos";
import InputTodo from "./components/Inputtodo";
import TodoHeading from "./components/todoHeading";

function App() {
  const [initialValue, setInitialValue] = useState("");
  const [todos, setTods] = useState([]);

  const handleAdd = () => {
    if (initialValue.trim() === "") {
      return alert("Please enter valid information");
    }
    setTods([...todos, { text: initialValue.trim(), completed: false }]);
    setInitialValue("");
  };

  const handleOnChange = (value) => {
    setInitialValue(value);
  };

  const handleDelete = (index) => {
    setTods(todos.filter((_, i) => i !== index));
    console.log("item deleted");
  };

  const handleEdit = (index, newValue) => {
    setTods((prev) =>
      prev.map((todo, i) => (i === index ? { text: newValue } : todo))
    );
  };

  const toggleComplete = (index) => {
    setTods((prev) =>
      prev.map((todo, i) =>
        i === index ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <>
      <div className="place-items-center">
        <div>
          <TodoHeading />
        </div>

        <div className="border-2 border-blue-300 bg-blue-300 w-90 mt-8 place-items-center rounded-md ">
          <div>
            <InputTodo
              handleAdd={handleAdd}
              initialValue={initialValue}
              handleOnChange={handleOnChange}
            />
          </div>

          <div>
            <AllTodos
              todos={todos}
              handleDelete={handleDelete}
              handleEdit={handleEdit}
              toggleComplete={toggleComplete}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
