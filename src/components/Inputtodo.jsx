const InputTodo = ({ handleAdd, initialValue, handleOnChange }) => {
  const handleAddKey = (e) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  };

  return (
    <>
      <div className="flex gap-3 mt-3">
        <div>
          <input
            type="text"
            placeholder="Enter anything..."
            className="border-2 border-black w-50 h-8 rounded-md mb-2"
            required
            value={initialValue}
            onChange={(e) => handleOnChange(e.target.value)}
          />
        </div>
        <div>
          <button
            className="border-2 border-orange-500  h-8 w-14 rounded-md bg-orange-500 cursor-pointer"
            onClick={() => handleAdd()}
            onKeyDown={handleAddKey}
          >
            Add
          </button>
        </div>
      </div>
    </>
  );
};

export default InputTodo;
