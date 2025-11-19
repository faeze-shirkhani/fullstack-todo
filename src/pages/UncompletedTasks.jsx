import TaskList from "../components/TaskList/TaskList";
import { useSelector } from "react-redux";
import TaskCard from "../components/TaskCard/TaskCard";
import { Grid } from "@mui/material";

export default function UncompletedTasks({ openDeleteModal, view, setView }) {
  const { list: tasks } = useSelector((s) => s.tasks);
  const uncompletedTask = tasks.filter((t) => t.isCompleted === false);
  return (
    <TaskList taskLength={uncompletedTask.length} setView={setView} view={view}>
      {uncompletedTask.map((task, i) => (
        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={task.id}>
          <TaskCard
            task={task}
            key={task.id}
            openDeleteModal={openDeleteModal}
            index={i}
            view={view}
          ></TaskCard>
        </Grid>
      ))}
    </TaskList>
  );
}
