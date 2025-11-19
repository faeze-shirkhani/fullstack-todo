import { Routes, Route } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import AllTasks from "../pages/AllTasks";
import ImportantTask from "../pages/importantTask";
import CompletedTasks from "../pages/completedTasks";
import UncompletedTasks from "../pages/UncompletedTasks";
import DirectoryPage from "../pages/DirectoryPage";
import TaskPageLayout from "../pages/TaskPageLayout";

export default function RouterApp() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={
            <TaskPageLayout>
              <AllTasks />
            </TaskPageLayout>
          }
        />

        <Route
          path="important"
          element={
            <TaskPageLayout>
              <ImportantTask />
            </TaskPageLayout>
          }
        />

        <Route
          path="completed"
          element={
            <TaskPageLayout>
              <CompletedTasks />
            </TaskPageLayout>
          }
        />

        <Route
          path="uncompleted"
          element={
            <TaskPageLayout>
              <UncompletedTasks />
            </TaskPageLayout>
          }
        />

   

        <Route
          path="/directory/:name"
          element={
            <TaskPageLayout>
              <DirectoryPage />
            </TaskPageLayout>
          }
        />
      </Route>
    </Routes>
  );
}
