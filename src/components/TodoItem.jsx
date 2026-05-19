import React, { useRef } from "react";
import { AiFillEdit } from "react-icons/ai";
import { IoCheckmarkDoneSharp, IoClose } from "react-icons/io5";

const TodoItem = (props) => {
  const { item, updateTodo, removeTodo, completeTodo } = props;
  const inputRef = useRef(null);

  const changeFocus = () => {
    inputRef.current.disabled = false;
    inputRef.current.focus();
  };

  const update = (id, value, e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      updateTodo({ id, item: value });
      inputRef.current.disabled = true;
    }
  };

  return (
    <li className="card">
      <textarea
        ref={inputRef}
        disabled
        defaultValue={item.item}
        onKeyDown={(e) => update(item.id, inputRef.current.value, e)}
      />
      <div className="btns">
        <button onClick={changeFocus} title="Редактировать">
          <AiFillEdit />
        </button>
        {item.completed === false && (
          <button className="done-btn" onClick={() => completeTodo(item.id)} title="Выполнено">
            <IoCheckmarkDoneSharp />
          </button>
        )}
        <button className="delete-btn" onClick={() => removeTodo(item.id)} title="Удалить">
          <IoClose />
        </button>
      </div>
      {item.completed && <span className="completed">done</span>}
    </li>
  );
};

export default TodoItem;
