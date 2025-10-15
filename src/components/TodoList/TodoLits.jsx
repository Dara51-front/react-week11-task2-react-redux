import { Todo } from "../Todo/Todo";
import styles from "../../App.module.css";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { refreshTodos } from "../../actions";
import {
  selectIsFoundTodo,
  selectIsSearchActive,
  selectTodoList,
  selectFoundedTodoList,
  selectIsSortingEnabled,
} from "../../selectors";

export const TodoList = () => {
  const isFoundTodo = useSelector(selectIsFoundTodo);
  const isSearchActive = useSelector(selectIsSearchActive);
  const todoList = useSelector(selectTodoList);
  const foundedTodoList = useSelector(selectFoundedTodoList);
  const isSortingEnabled = useSelector(selectIsSortingEnabled);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(refreshTodos());
  }, []);

  const getTodoList = () => {
    const list = isSearchActive ? foundedTodoList : todoList;

    if (isSortingEnabled) {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    } else {
      return list;
    }
  };

  return (
    <>
      {isFoundTodo ? (
        <div className={styles.listTodos}>
          {getTodoList().map(({ id, completed, title }) => (
            <Todo key={id} id={id} completed={completed} title={title} />
          ))}
        </div>
      ) : (
        <div className={styles.notFoundDiv}>{"Ничего не найдено:("}</div>
      )}
    </>
  );
};
