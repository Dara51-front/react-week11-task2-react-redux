import styles from "./ToAddTodo.module.css";
import { useSelector } from "react-redux";
import {
  selectIsFull,
  selectNewTodoText,
  selectTodoList,
} from "../../selectors";
import { useDispatch } from "react-redux";
import { SET_IS_FULL, SET_NEW_TODO_TEXT, toAddTodo } from "../../actions.js";

export const ToAddTodo = () => {
  const newTodoText = useSelector(selectNewTodoText);
  const isFull = useSelector(selectIsFull);
  const todoList = useSelector(selectTodoList);

  const dispatch = useDispatch();

  const onAddTodoChange = (event) => {
    event.preventDefault();
    dispatch(SET_NEW_TODO_TEXT(event.target.value));
    if (event.target.value) {
      dispatch(SET_IS_FULL(false));
    } else if (!event.target.value || event.target.value === "") {
      dispatch(SET_IS_FULL(true));
    }
  };

  const onTodoAddClick = () => {
    dispatch(toAddTodo(newTodoText, todoList));
  };

  return (
    <>
      <input
        className={styles.newTodoInput}
        type="text"
        value={newTodoText}
        onChange={onAddTodoChange}
        placeholder="Введите новую задачу"
      />
      <button
        className={styles.addButton}
        disabled={isFull}
        onClick={onTodoAddClick}
      >
        <span className={styles.buttonContent}>✖</span>
      </button>
    </>
  );
};
