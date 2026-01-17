import { createSelector } from "reselect";

const selectTodoState = (state) => state.todo;

export const selectTasks = createSelector(
  [selectTodoState],
  (todo) => todo.tasks  
);
