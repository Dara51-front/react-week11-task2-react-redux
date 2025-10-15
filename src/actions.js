export const SET_TODOLIST = (tdl) => ({
  type: "SET_TODOLIST",
  payload: tdl,
});

export const SET_IS_FOUND_TODO = (isFound) => ({
  type: "SET_IS_FOUND_TODO",
  payload: isFound,
});

export const SET_IS_SEARCH_ACTIVE = (isSearch) => ({
  type: "SET_IS_SEARCH_ACTIVE",
  payload: isSearch,
});

export const SET_FOUNDED_TODOLIST = (founded) => ({
  type: "SET_FOUNDED_TODOLIST",
  payload: founded,
});

export const SET_SEARCH_PHRASE = (phrase) => ({
  type: "SET_SEARCH_PHRASE",
  payload: phrase,
});

export const SET_IS_SORTING_ENABLED = (isSorting) => ({
  type: "SET_IS_SORTING_ENABLED",
  payload: isSorting,
});

export const SET_NEW_TODO_TEXT = (text) => ({
  type: "SET_NEW_TODO_TEXT",
  payload: text,
});

export const SET_IS_FULL = (full) => ({
  type: "SET_IS_FULL",
  payload: full,
});

export const SET_EDIT_NOW = (edit) => ({
  type: "SET_EDIT_NOW",
  payload: edit,
});

export const SET_IS_LOADING = (loading) => ({
  type: "SET_IS_LOADING",
  payload: loading,
});

export const SET_TODO = (todo) => ({
  type: "SET_TODO",
  payload: todo,
});

export const SET_TITLE_TODO = (title) => ({
  type: "SET_TITLE_TODO",
  payload: title,
});

export const SET_ERROR = (error) => ({
  type: "SET_ERROR",
  payload: error,
});

export const renderTodos = (id) => (dispatch) =>
  fetch(`http://localhost:3000/todos/${id}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(response.statusText);
      }
      return response.json();
    })
    .then((todo) => {
      dispatch({
        type: "SET_TODO",
        payload: todo,
      });
      dispatch({
        type: "SET_IS_LOADING",
        payload: false,
      });
    })
    .catch((error) => {
      dispatch({
        type: "SET_ERROR",
        payload: error,
      });
      dispatch({
        type: "SET_IS_LOADING",
        payload: false,
      });
    });

export const saveNewTitle = (id, titleTodo, completed) => async (dispatch) => {
  try {
    const response = await fetch("http://localhost:3000/todos/" + id, {
      method: "PUT",
      headers: { "Content-Type": "application/json;charset=utf-8" },
      body: JSON.stringify({
        title: titleTodo,
        completed: completed,
      }),
    });

    const data = await response.json();
    dispatch({
      type: "SET_TITLE_TODO",
      payload: data.title,
    });
    dispatch({
      type: "SET_IS_LOADING",
      payload: false,
    });
    dispatch({
      type: "SET_EDIT_NOW",
      payload: false,
    });
  } catch (error) {
    console.log(error);
  }
};

export const refreshTodos = () => (dispatch) =>
  fetch("http://localhost:3000/todos")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Error occurred!");
      }
      return response.json();
    })
    .then((todos) => {
      dispatch({
        type: "SET_TODOLIST",
        payload: todos,
      });
      return todos;
    })
    .catch((e) => {
      console.log("Error: " + e.message);
      console.log(e.response);
    });

export const toAddTodo = (title, todoList) => (dispatch) =>
  fetch("http://localhost:3000/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      title: title,
      completed: false,
    }),
  })
    .then((rawResponse) => rawResponse.json())
    .then((newTodo) => {
      console.log("Новая задача добавлена:", newTodo);
      dispatch({
        type: "SET_TODOLIST",
        payload: [...todoList, newTodo],
      });
    })
    .finally(() => {
      dispatch({
        type: "SET_NEW_TODO_TEXT",
        payload: "",
      });
      dispatch({
        type: "SET_IS_FULL",
        payload: true,
      });
    });

export const toDeleteTodo = (id, todoList) => (dispatch) =>
  fetch(`http://localhost:3000/todos/${id}`, {
    method: "DELETE",
  }).then(() => {
    const todoListAfterDelete = todoList.filter((todo) => todo.id !== id);
    dispatch({
      type: "SET_TODOLIST",
      payload: todoListAfterDelete,
    });
  });
