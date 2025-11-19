import { configureStore } from "@reduxjs/toolkit";
import directoriesSlice from "./slices/directoriesSlice";
import taskSlice from "./slices/taskSlicee";


export const store = configureStore({
  reducer: {
    directories: directoriesSlice,
    tasks: taskSlice,
  },
});
