import TaskList from '../components/TaskList/TaskList'
import { useSelector } from 'react-redux'
import TaskCard from '../components/TaskCard/TaskCard';
import { Grid } from '@mui/material';

export default function completedTasks({openDeleteModal, view, setView}) {
    const { list: tasks } = useSelector((s) => s.tasks);
    const completedTask = tasks.filter((t)=> t.isCompleted === true)
    return (
      <TaskList
       taskLength={completedTask.length}
       setView={setView}
       view={view}
      >
        {completedTask.map((task, i) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4 }} key={task.id}>
          <TaskCard task={task} key={task.id} openDeleteModal={openDeleteModal} index={i} view={view}></TaskCard>
          </Grid>
        ))}
      </TaskList>
    );
}