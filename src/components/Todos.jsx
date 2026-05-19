import React, { useState } from "react";
import { connect } from "react-redux";
import { addTodos } from "../redux/reducer";
import { GoPlus } from "react-icons/go";

const mapStateToProps = (state) => {
  return {
    todos: state,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    addTodo: (obj) => dispatch(addTodos(obj)),
  };
};

const Todos = (props) => {
  const [todo, setTodo] = useState("");

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const add = () => {
    if (todo.trim() === "") {
      alert("Input is Empty");
    } else {
      props.addTodo({
        id: Date.now(),
        item: todo,
        completed: false,
      });
      setTodo("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      add();
    }
  };

  return (
    <div className="addTodos">
      <input
        type="text"
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="todo-input"
        value={todo}
        placeholder="Введите задачу"
      />
      <button className="add-btn" onClick={add}>
        <GoPlus />
      </button>
    </div>
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(Todos);
