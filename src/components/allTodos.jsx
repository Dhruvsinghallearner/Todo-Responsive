import { useState } from "react";

const AllTodos = ({ todos, handleDelete, handleEdit, toggleComplete }) => {
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  const startEditing = (index, currentValue) => {
    setEditIndex(index);
    setEditValue(currentValue);
  };

  const saveEdit = () => {
    if (editValue.trim() === "") {
      alert("Todo cannot be empty");
      return;
    }

    handleEdit(editIndex, editValue.trim());
    setEditIndex(null);
    setEditValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      saveEdit();
    }
  };

  return (
    <>
      {todos.map((todo, index) => (
        <div
          className="w-80 max-w-md mx-auto mt-6 p-4 bg-white rounded-xl shadow-md border border-gray-200 mb-2"
          key={index}
        >
          <div className="flex items-center justify-between gap-1 ">
            <div className="flex items-center gap-3 ">
              <input
                checked={todo.completed}
                onChange={() => toggleComplete(index)}
                type="checkbox"
                className="w-5 h-5 cursor-pointer accent-blue-500"
              />
              {editIndex === index ? (
                <input
                  type="text"
                  className="border border-gray-400 rounded-md focus:outline-none focus:border-yellow-400 w-25"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
              ) : (
                <h3
                  className={`text-lg font-medium ${
                    todo.completed
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                  }`}
                >
                  {todo.text}
                </h3>
              )}
            </div>

            <div className="flex gap-3 ">
              {editIndex === index ? (
                <button
                  className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded-lg transition cursor-pointer"
                  onClick={saveEdit}
                >
                  Save
                </button>
              ) : (
                <button
                  className="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 text-white rounded-lg transition cursor-pointer"
                  onClick={() => startEditing(index, todo.text)}
                >
                  Edit
                </button>
              )}

              <button
                className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg transition cursor-pointer"
                onClick={() => handleDelete(index)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default AllTodos;
