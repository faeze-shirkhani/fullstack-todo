import TaskList from "../components/TaskList/TaskList";
import { useSelector } from "react-redux";
import TaskCard from "../components/TaskCard/TaskCard";
import { useOutletContext } from "react-router-dom";
import { Grid } from "@mui/material";

export default function AllTasks({ openDeleteModal }) {
  const { list: tasks } = useSelector((s) => s.tasks);
  const { search, filter, view, setFilter, setView } = useOutletContext();

  let filtered = tasks
    // --- SEARCH FILTER ONLY ---
    .filter((task) => task.title.toLowerCase().includes(search.toLowerCase()))
    // --- SORT ---
    .sort((a, b) => {
      if (filter === "time") return a.createdAt - b.createdAt;
      if (filter === "earlier")
        return new Date(a.deadline) - new Date(b.deadline);
      if (filter === "later")
        return new Date(b.deadline) - new Date(a.deadline);
      if (filter === "completed") return b.isCompleted - a.isCompleted;
      if (filter === "uncompleted") return a.isCompleted - b.isCompleted;

      return 0;
    });
  return (
    <>
      <TaskList
        filter={filter}
        setFilter={setFilter}
        view={view}
        setView={setView}
        taskLength={tasks.length}
      >
        {filtered.map((task, i) => (
          <Grid size={{ xs: 12, sm: 6, md: 4}} key={task.id}>
            <TaskCard
              task={task}
              key={task.id}
              view={view}
              openDeleteModal={openDeleteModal}
              index={i}
            ></TaskCard>
          </Grid>
        ))}
      </TaskList>
    </>
  );
}
