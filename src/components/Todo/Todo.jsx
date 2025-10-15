import { useEffect, useState } from "react";
import styles from "../../App.module.css";
import { useDispatch, useSelector } from "react-redux";
import {
  SET_EDIT_NOW,
  SET_IS_LOADING,
  SET_TODOLIST,
  renderTodos,
  saveNewTitle,
  toDeleteTodo,
} from "../../actions";

import {
  selectEditNow,
  selectIsLoading,
  selectError,
  selectTodoList,
} from "../../selectors";

export const Todo = ({ id, completed, title }) => {
  const editNow = useSelector(selectEditNow);
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);
  const [titleTodo, setTitleTodo] = useState(title);
  const todoList = useSelector(selectTodoList);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(SET_IS_LOADING(true));
    dispatch(renderTodos(id));
  }, [id]);

  if (error) {
    return <div className={styles.message}> {error.message}</div>;
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const onChangeTodoClick = () => {
    dispatch(SET_EDIT_NOW((prev) => !prev));
  };

  const onChangeContent = (event) => {
    setTitleTodo(event.target.value);
  };

  const onSaveNewContentClick = () => {
    dispatch(SET_IS_LOADING(true));
    dispatch(saveNewTitle(id, titleTodo, completed));
  };

  const onCheckTodoChange = (id) => {
    const changedTodoList = todoList.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    dispatch(SET_TODOLIST(changedTodoList));
    const updatedTodo = changedTodoList.find((todo) => todo.id === id);
    fetch("http://localhost:3000/todos/" + id, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json;charset=utf-8",
      },
      body: JSON.stringify(updatedTodo),
    }).then((response) => {
      if (!response.ok) {
        throw new Error(response.statusText);
      }
      return response.json();
    });
  };

  return (
    <div className={styles.message} key={id}>
      <label className={styles.checkboxLabel}>
        <input
          className={styles.checkbox}
          type="checkbox"
          name={`checkTodo-${id}`}
          defaultChecked={completed}
          onChange={() => onCheckTodoChange(id)}
        />
        <span className={styles.currentcheckbox} type="checkbox"></span>
      </label>
      <textarea
        className={styles.editTask}
        value={titleTodo}
        onChange={onChangeContent}
        readOnly={!editNow}
      />

      <div className={styles.changeButtons}>
        <button
          className={styles.changeContentButton}
          onClick={() => {
            editNow ? onSaveNewContentClick() : onChangeTodoClick();
          }}
        >
          {editNow ? `✔` : `✎`}
        </button>
        <button
          className={styles.deleteButton}
          onClick={() => dispatch(toDeleteTodo(id, todoList))}
        >
          ✖
        </button>
      </div>
    </div>
  );
};
