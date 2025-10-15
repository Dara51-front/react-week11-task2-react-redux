import { combineReducers } from "redux";
import {
  globalReducer,
  todoComponentReducer,
  toAddTodoComponentReducer,
} from "./reducers";

export const appReducer = combineReducers({
  globalState: globalReducer,
  todoComponentState: todoComponentReducer,
  toAddTodoStates: toAddTodoComponentReducer,
});
