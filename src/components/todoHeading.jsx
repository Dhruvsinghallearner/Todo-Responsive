import { FcTodoList } from "react-icons/fc";
const TodoHeading = () => {
  return (
    <>
      <div className="flex text-5xl font-serif border-0 border-black mt-10 gap-2">
        TODO LIST
        <span className="mt-0.5">
          <FcTodoList />
        </span>
      </div>
    </>
  );
};

export default TodoHeading;
