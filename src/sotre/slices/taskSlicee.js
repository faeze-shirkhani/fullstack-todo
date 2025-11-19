import { createSlice, nanoid } from "@reduxjs/toolkit";

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    list: [
      {
        id: 1,
        title: "task1",
        description: "something",
        deadline: "1404/8/22",
        directory: "Main",
        isCompleted: false,
        isImportant: false,
      },
      {
        id: 2,
        title: "task2",
        description: "something...",
        deadline: "1404/8/23",
        directory: "Main",
        isCompleted: false,
        isImportant: true,
      },
    ],
  },
  reducers: {
    addTask: (state, action) => {
      const { title, description, deadline, directory, completed, important } =
        action.payload;
      state.list.push({
        id: nanoid(),
        title,
        description,
        deadline,
        directory,
        isCompleted: completed,
        isImportant: important,
        createdAt: Date.now()
      });
    },

    toggleCompleted: (state, action) => {
      const id = action.payload;
      const task = state.list.find((t) => t.id === id);

      if (task) {
        task.isCompleted = !task.isCompleted;
      }
    },
    togglmportant: (state, action) => {
      const id = action.payload;
      const task = state.list.find((t) => t.id === id);

      if (task) {
        task.isImportant = !task.isImportant;
      }
    },
    deleteTask: (state, action) => {
      const id = action.payload;
      const task = state.list.find((t) => t.id === id);

      if (task) {
        state.list = state.list.filter((t) => t.id !== task.id);
      }
    },
    deleteTasksByDirectory: (state, action) => {
      const directory = action.payload;
      state.list = state.list.filter((task) => task.directory !== directory);
    },
    updateTask: (state, action) => {
      const data = action.payload;
      state.list = state.list.map((task) =>
        task.id === data.id ? { ...task, ...data } : task
      );
    },
  },
});

export default taskSlice.reducer;
export const {
  addTask,
  toggleCompleted,
  togglmportant,
  deleteTask,
  updateTask,
  deleteTasksByDirectory
} = taskSlice.actions;
