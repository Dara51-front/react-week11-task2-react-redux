export const initialTodoComponentState = {
  editNow: false,
  isLoading: true,
  todo: null,
  error: null,
};

export const todoComponentReducer = (
  state = initialTodoComponentState,
  { type, payload }
) => {
  switch (type) {
    case "SET_EDIT_NOW": {
      return { ...state, editNow: payload };
    }

    case "SET_IS_LOADING": {
      return {
        ...state,
        isLoading: payload,
      };
    }

    case "SET_TODO": {
      return { ...state, todo: payload };
    }

    // case "SET_TITLE_TODO": {
    //   return { ...state, titleTodo: payload };
    // }

    case "SET_ERROR": {
      return { ...state, error: payload };
    }
    default:
      return state;
  }
};
