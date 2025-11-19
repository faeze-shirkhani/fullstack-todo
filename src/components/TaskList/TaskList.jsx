import {
  Box,
  Typography,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
  FormControl,
  MenuItem,
  Select,
  Grid,
} from "@mui/material";
import ViewHeadlineSharpIcon from "@mui/icons-material/ViewHeadlineSharp";
import GridViewSharpIcon from "@mui/icons-material/GridViewSharp";
import { useState } from "react";
import TaskCard from "../TaskCard/TaskCard";
import { useSelector } from "react-redux";

const sortOptions = [
  { value: "", label: "Sort by" },
  { value: "time", label: "Order added" },
  { value: "earlier", label: "Earlier first" },
  { value: "later", label: "Later first" },
  { value: "completed", label: "Completed first" },
  { value: "unompleted", label: "Uncompleted first" },
];

export default function TaskList({
  children,
  setFilter,
  filter,
  setView,
  view,
  taskLength,
}) {
  const { list: tasks } = useSelector((s) => s.tasks);
  return (
    <Box>
      <Typography variant="h6" sx={{ width: "100%", mt: "30px" }}>
        All Tasks ({taskLength} tasks)
      </Typography>
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
        {/* View Toggle */}
        <Box>
          <IconButton value="list" onClick={() => setView("viewHeadLine")}>
            <ViewHeadlineSharpIcon
              fontSize="small"
              style={
                view === "viewHeadLine"
                  ? { color: "purple" }
                  : { color: "gray" }
              }
            />
          </IconButton>

          <IconButton value="grid" onClick={() => setView("GridView")}>
            <GridViewSharpIcon
              fontSize="small"
              style={
                view === "GridView" ? { color: "purple" } : { color: "gray" }
              }
            />
          </IconButton>
        </Box>

        {/* Sort Select */}
        <FormControl size="small">
          <Select
            value={filter ?? ""}
            onChange={(e) => setFilter(e.target.value)}
            size="small"
            displayEmpty
            sx={{
              width: 140,
              background: "#fff",
              borderRadius: 2,
              color: "#606060",
              "& .MuiSelect-select": {
                fontSize: "14px", 
              },
            }}
            MenuProps={{
              PaperProps: {
                sx: {
                  "& .MuiMenuItem-root": {
                    fontSize: "12px", 
                  },
                },
              },
            }}
          >
            {sortOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
      {view === "GridView" ? (
        <Grid container spacing={2} mt={5}>
          {children}
        </Grid>
      ) : (
        <Grid spacing={2} mt={5}>
          {children}
        </Grid>
      )}
    </Box>
  );
}
