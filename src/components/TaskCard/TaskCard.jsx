import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Grid,
  IconButton,
  Typography,
} from "@mui/material";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import GradeIcon from "@mui/icons-material/Grade";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";
import DeleteConfirmModal from "../DeleteConfirmModal/DeleteConfirmModal";
import { useState } from "react";
import {
  addTask,
  toggleCompleted,
  togglmportant,
} from "../../sotre/slices/taskSlicee";
import { useDispatch } from "react-redux";
import AddTaskForm from "../AddTaskForm/AddTaskForm";

export default function TaskCard({ task, openDeleteModal, index, view }) {
  const [TaskFromModalOpen, setTaskFromModalOpen] = useState(false);
  const [selectedTask, setselectedTask] = useState(null);
  const dispatch = useDispatch();

  return (
    <Grid sx={{ position: "relative" }}>
      <Box
        sx={{
          position: "absolute",
          top: -20,
          right: 16,
          bgcolor: "#ffb6b6",
          px: 1.5,
          py: 0.5,
          borderRadius: 1,
          fontSize: 12,
          fontWeight: "bold",
        }}
      >
        {task.directory}
      </Box>
      <Card
        sx={{
          width: "100%",
          backgroundColor: index === 0 ? "#8d2bca" : "white",
          position: "relative",
          minHeight: 180,
          height: view === "GridView" ? 250 : 100,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          mt: view === "GridView" ? "3px" : "17px",
        }}
      >
        <CardContent sx={{ color: index === 0 ? "white" : "black" }}>
          <Typography variant="h6" sx={{ fontSize: "1rem" }} gutterBottom>
            {task.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {task.description}
          </Typography>
        </CardContent>
        <CardContent sx={{ color: index === 0 ? "white" : "black" }}>
          <Typography variant="caption" display="block" gutterBottom>
            📅 {task.deadline}
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              pt: 1,
              mt: 2,
              borderTop: view === "GridView" && "1px dashed #ccc", // optional like your screenshot
            }}
          >
            <Button
              size="small"
              sx={{
                borderRadius: 5,
                textTransform: "none",
                backgroundColor: task.isCompleted ? "#85f900" : "#f8f466",
                color: task.isCompleted ? "#009800" : "#ff8f00",
                width: {
                  xs: "120px",
                  sm: "120px",
                  md: "80px",
                  lg: "90px",
                },

                fontSize: {
                  xs: "0.75rem",
                  md: "0.6rem",
                  lg: "0.7rem"
                },

                py: { xs: 0.7, md: 0.4 },
              }}
              onClick={() => dispatch(toggleCompleted(task.id))}
            >
              {task.isCompleted ? "completed" : "uncompleted"}
            </Button>

            <Box sx={{ display: "flex", gap: 1 }}>
              {task.isImportant ? (
                <GradeIcon
                  sx={{
                    fontSize: 20,
                    color: "red",
                  }}
                  onClick={() => dispatch(togglmportant(task.id))}
                />
              ) : (
                <StarBorderIcon
                  sx={{
                    fontSize: 20,
                    color: index === 0 ? "white" : "gray",
                  }}
                  onClick={() => dispatch(togglmportant(task.id))}
                />
              )}

              <DeleteRoundedIcon
                sx={{ fontSize: 20 }}
                onClick={() => openDeleteModal(task.id)}
              />
              <MoreVertRoundedIcon
                sx={{ fontSize: 20 }}
                onClick={() => {
                  setTaskFromModalOpen(true);
                  setselectedTask(task);
                }}
              />
            </Box>
          </Box>
        </CardContent>
      </Card>
      <AddTaskForm
        open={TaskFromModalOpen}
        handleCLose={() => setTaskFromModalOpen(false)}
        onConfrim={() => setTaskFromModalOpen(false)}
        text="Edit task"
        type="edit"
        task={selectedTask}
      ></AddTaskForm>
    </Grid>
  );
}
