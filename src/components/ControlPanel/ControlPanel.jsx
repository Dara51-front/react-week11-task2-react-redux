import styles from "./controlePanel.module.css";
import { useDispatch, useSelector } from "react-redux";
import {
  selectIsSortingEnabled,
  selectSearchPnrase,
  selectTodoList,
} from "../../selectors";
import {
  SET_SEARCH_PHRASE,
  SET_IS_SEARCH_ACTIVE,
  SET_FOUNDED_TODOLIST,
  SET_IS_FOUND_TODO,
  SET_IS_SORTING_ENABLED,
} from "../../actions";

export const ControlPanel = () => {
  const isSortingEnabled = useSelector(selectIsSortingEnabled);
  const searchPhrase = useSelector(selectSearchPnrase);
  const todoList = useSelector(selectTodoList);
  const dispatch = useDispatch();

  const onSearchPhraseChange = ({ target }) => {
    dispatch(SET_SEARCH_PHRASE(target.value));
  };

  const onSearchClick = () => {
    dispatch(SET_IS_SEARCH_ACTIVE(true));
    const foundTodo = todoList.filter((todo) =>
      todo.title.trim().includes(searchPhrase.trim())
    );

    dispatch(SET_FOUNDED_TODOLIST(foundTodo));
    dispatch(SET_IS_FOUND_TODO(foundTodo.length > 0));
  };

  const onNotSearchClick = () => {
    dispatch(SET_IS_SEARCH_ACTIVE(false));
    dispatch(SET_FOUNDED_TODOLIST(todoList));
    dispatch(SET_IS_FOUND_TODO(true));
    dispatch(SET_SEARCH_PHRASE(""));
  };

  const onSortClick = () => {
    dispatch(SET_IS_SORTING_ENABLED(!isSortingEnabled));
  };

  return (
    <form className={styles.controlPanel}>
      <input
        className={styles.searchInput}
        type="text"
        value={searchPhrase}
        onChange={onSearchPhraseChange}
        placeholder="Введите что-то для поиска"
      />
      <button
        type="button"
        className={styles.searchButton}
        onClick={onSearchClick}
        disabled={!searchPhrase}
      >
        🔍
      </button>
      <button
        type="button"
        className={styles.searchButton}
        onClick={onNotSearchClick}
        disabled={!searchPhrase}
      >
        ✕
      </button>

      <label className={styles.sortingLabel}>
        <input
          className={styles.sortingCheckBox}
          type="checkbox"
          checked={isSortingEnabled}
          onChange={onSortClick}
        />
        <span className={styles.currentSortingCheckBox} type="checkbox"></span>
      </label>
    </form>
  );
};
