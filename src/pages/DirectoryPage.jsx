import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import TaskList from "../components/TaskList/TaskList";
import TaskCard from "../components/TaskCard/TaskCard";
import { Grid } from "@mui/material";

export default function DirectoryPage({ openDeleteModal, view, setView }) {
  const { list: tasks } = useSelector((s) => s.tasks);
  const { name } = useParams();
  const directoryTasks = tasks.filter(
    (t) => t.directory.toLowerCase() === name
  );
  return (
    <TaskList
      title={`Directory: ${name}`}
      taskLength={directoryTasks.length}
      setView={setView}
      view={view}
    >
      {directoryTasks.length === 0 && (
        <p style={{ marginTop: "20px", color: "#777" }}>
          No tasks in this directory
        </p>
      )}

      {directoryTasks.map((task, i) => (
        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={task.id}>
          <TaskCard
            task={task}
            key={task.id}
            openDeleteModal={openDeleteModal}
            index={i}
            view={view}
          />
        </Grid>
      ))}
    </TaskList>
  );
}
