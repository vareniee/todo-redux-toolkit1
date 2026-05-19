import React, { useState } from "react";
import { connect } from "react-redux";
import { completeTodos, removeTodos, updateTodos } from "../redux/reducer";
import TodoItem from "./TodoItem";

const mapStateToProps = (state) => {
  return {
    todos: state,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    removeTodo: (id) => dispatch(removeTodos(id)),
    updateTodo: (obj) => dispatch(updateTodos(obj)),
    completeTodo: (id) => dispatch(completeTodos(id)),
  };
};

const DisplayTodos = (props) => {
  const [sort, setSort] = useState("active");

  const filteredTodos = props.todos.filter((item) => {
    if (sort === "active") return item.completed === false;
    if (sort === "completed") return item.completed === true;
    return true;
  });

  return (
    <div className="displaytodos">
      <div className="buttons">
        <button
          className={sort === "active" ? "active-filter" : ""}
          onClick={() => setSort("active")}
        >
          Active
        </button>
        <button
          className={sort === "completed" ? "active-filter" : ""}
          onClick={() => setSort("completed")}
        >
          Completed
        </button>
        <button
          className={sort === "all" ? "active-filter" : ""}
          onClick={() => setSort("all")}
        >
          All
        </button>
      </div>

      <ul>
        {filteredTodos.length > 0 ? (
          filteredTodos.map((item) => (
            <TodoItem
              key={item.id}
              item={item}
              removeTodo={props.removeTodo}
              updateTodo={props.updateTodo}
              completeTodo={props.completeTodo}
            />
          ))
        ) : (
          <p className="empty">Задач пока нет</p>
        )}
      </ul>
    </div>
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(DisplayTodos);
