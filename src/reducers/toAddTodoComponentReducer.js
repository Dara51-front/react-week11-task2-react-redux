export const initialToAddTodoComponentState = {
  newTodoText: "",
  isFull: true,
};

export const toAddTodoComponentReducer = (
  state = initialToAddTodoComponentState,
  { type, payload }
) => {
  switch (type) {
    case "SET_NEW_TODO_TEXT": {
      return { ...state, newTodoText: payload };
    }

    case "SET_IS_FULL": {
      return {
        ...state,
        isFull: payload,
      };
    }
    default:
      return state;
  }
};
