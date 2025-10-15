export const initialGlobalState = {
  todoList: [],
  isFoundTodo: true,
  isSearchActive: false,
  foundedTodoList: [],
  isSortingEnabled: false,
  searchPhrase: "",
};

export const globalReducer = (
  state = initialGlobalState,
  { type, payload }
) => {
  switch (type) {
    case "SET_TODOLIST": {
      return { ...state, todoList: payload };
    }

    case "SET_IS_FOUND_TODO": {
      return {
        ...state,
        isFoundTodo: payload,
      };
    }

    case "SET_IS_SEARCH_ACTIVE": {
      return { ...state, isSearchActive: payload };
    }

    case "SET_FOUNDED_TODOLIST": {
      return { ...state, foundedTodoList: payload };
    }

    case "SET_SEARCH_PHRASE": {
      return { ...state, searchPhrase: payload };
    }

    case "SET_IS_SORTING_ENABLED": {
      return { ...state, isSortingEnabled: payload };
    }

    default:
      return state;
  }
};
