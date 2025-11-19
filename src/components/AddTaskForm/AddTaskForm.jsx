import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormLabel,
  TextField,
  MenuItem,
  Select,
  Button,
  Box,
  IconButton,
  Checkbox,
  FormControlLabel,
  Fade,
  FormHelperText,
} from "@mui/material";
import { addTask, updateTask } from "../../sotre/slices/taskSlicee";
import CloseIcon from "@mui/icons-material/Close";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import dayjs from "dayjs";

export default function AddTaskForm({
  open,
  handleCLose,
  text = "Add a Task",
  type = "add",
  task = null,
}) {

  const { list: directory } = useSelector((state) => state.directories);
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      title: "",
      deadline: dayjs(),
      description: "",
      directory: "Main",
      important: false,
      completed: false,
    },
  });

  useEffect(() => {
    if (type === "edit" && task) {
      reset({
        title: task.title,
        description: task.description,
        directory:
          task.directory.charAt(0).toUpperCase() + task.directory.slice(1),
        important: task.important,
        completed: task.completed,
        deadline: task.deadline ? dayjs(task.deadline) : null,
      });
    }
  }, [open]);
  const onSubmit = (data) => {
    const formatted = {
      ...data,
      deadline: data.deadline ? data.deadline.format("YYYY-MM-DD") : null,
    };
    if (type === "add") {
      dispatch(addTask(formatted));
      reset()
    }
    if (type === "edit") {
      dispatch(updateTask({ id: task.id, ...formatted }));
    }
    handleCLose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleCLose}
      fullWidth
      maxWidth="xs"
      TransitionComponent={Fade}
      BackdropProps={{
        sx: {
          backdropFilter: "blur(4px)",
        },
      }}
      PaperProps={{
        sx: {
          borderRadius: "16px",
          p: 2,
          backgroundColor: "#f8f9ff",
          transform: "scale(0.95)",
          animation: open ? "scaleIn 0.25s ease-out" : "none",
          "@keyframes scaleIn": {
            from: { opacity: 0, transform: "scale(0.9)" },
            to: { opacity: 1, transform: "scale(1)" },
          },
        },
      }}
    >
      <IconButton
        onClick={() => {
          handleCLose();
          reset();
        }}
        sx={{ position: "absolute", right: 12, top: 12 }}
      >
        <CloseIcon />
      </IconButton>

      <DialogTitle sx={{ fontWeight: 700, pb: 1 }}>{text}</DialogTitle>

      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            pt: 1,
            "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
              {
                borderColor: "#a26bff",
              },
            "& .MuiInputLabel-root.Mui-focused": {
              color: "#a26bff",
            },
            "& .MuiSelect-icon.Mui-focused": {
              color: "#a26bff",
            },
            "& .MuiOutlinedInput-root.Mui-focused": {
              boxShadow: "0 0 0 2px rgba(162, 107, 255, 0.2)",
            },
            "& .MuiCheckbox-root.Mui-checked": {
              color: "#a26bff",
            },
            "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#d3b6ff",
            },
          }}
        >
          {/* Title */}
          <Box>
            <FormLabel>Title</FormLabel>
            <TextField
              placeholder="e.g, study for the test"
              fullWidth
              size="small"
              {...register("title", {
                required: "Title is required",
                minLength: {
                  value: 3,
                  message: "Title should be more than 3 characters",
                },
              })}
              error={!!errors.title}
              helperText={errors.title?.message}
            />
          </Box>

          {/* Date */}
          <Box>
            <FormLabel>Date</FormLabel>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Controller
                name="deadline"
                control={control}
                rules={{ required: "Deadline is required" }}
                render={({ field, fieldState }) => (
                  <DatePicker
                    {...field}
                    value={field.value || null}
                    onChange={(value) => field.onChange(value)}
                    slotProps={{
                      textField: {
                        size: "small",
                        fullWidth: true,
                        error: !!fieldState.error,
                        helperText: fieldState.error?.message,
                      },
                    }}
                  />
                )}
              />
            </LocalizationProvider>
          </Box>

          {/* Description */}
          <Box>
            <FormLabel>Description (optional)</FormLabel>
            <TextField
              multiline
              minRows={3}
              fullWidth
              placeholder="e.g, study for the test"
              size="small"
              {...register("description")}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                },
              }}
            />
          </Box>

          {/* Select Directory */}
          <Box>
            <FormLabel>Select a directory</FormLabel>
            <Controller
              control={control}
              name="directory"
              rules={{ required: "Please select a directory" }}
              render={({ field, fieldState }) => (
                <>
                  <Select
                    {...field}
                    fullWidth
                    size="small"
                    sx={{ borderRadius: "8px" }}
                    error={!!fieldState.error}
                  >
                    {directory.map((dir) => (
                      <MenuItem value={dir.name}>{dir.name}</MenuItem>
                    ))}
                  </Select>
                  {fieldState.error && (
                    <FormHelperText error>
                      {fieldState.error.message}
                    </FormHelperText>
                  )}
                </>
              )}
            />
          </Box>

          {/* Checkboxes */}
          <Controller
            name="important"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={<Checkbox {...field} checked={field.value} />}
                label="Mark as important"
              />
            )}
          />

          <Controller
            name="completed"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={<Checkbox {...field} checked={field.value} />}
                label="Mark as completed"
              />
            )}
          />
        </DialogContent>

        {/* Submit */}
        <DialogActions sx={{ pt: 1 }}>
          <Button
            variant="contained"
            type="submit"
            fullWidth
            sx={{
              backgroundColor: "#8843ff",
              py: 1.3,
              borderRadius: 2,
              textTransform: "none",
              fontSize: "16px",
              ":hover": { backgroundColor: "#7b3be6" },
            }}
          >
            {text}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
