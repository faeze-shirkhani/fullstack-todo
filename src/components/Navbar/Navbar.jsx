import {
  Toolbar,
  AppBar,
  InputBase,
  Box,
  Button,
  Grid,
  Typography,
  IconButton,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import MenuIcon from "@mui/icons-material/Menu";
import AddTaskForm from "../AddTaskForm/AddTaskForm";
import { useState } from "react";

const date = new Date();
const formattedDate = `${date.getFullYear()}, ${date.toLocaleString("en-US", {
  month: "short",
})} ${date.getDate()}`;

export default function Navbar({
  handleDrawerToggle,
  drawerWidth,
  search,
  setSearch,
}) {
  const [TaskFromModalOpen, setTaskFromModalOpen] = useState(false);
  return (
    <AppBar
      sx={{
        ml: { md: `${drawerWidth}px`, xs: 0 },
        width: { md: `calc(100% - ${drawerWidth}px)`, xs: "100%" },
        background: "#e3e3e3",
        height: "65px",
        position: "static",
        boxShadow: "none",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" }, 
          alignItems: { xs: "stretch", sm: "center" }, 
          justifyContent: "space-between",
          px: "0px !important",
          gap: { xs: 1, sm: 0 }, 
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            width: { xs: "100%", sm: 230 },
            height: 40,
            background: "white",
            borderRadius: 1,
            padding: "0 8px",
            mb: { xs: 1, sm: 0 }, 
          }}
        >
          <IconButton
            color="black"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <InputBase
            placeholder="Search…"
            fullWidth
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <SearchIcon sx={{ color: "gray", mr: 1 }} />
        </Box>

        <Typography
          variant="h6"
          sx={{
            fontSize: "14px",
            color: "#606060",
            mb: { xs: 1, sm: 0 }, 
          }}
        >
          {formattedDate}
        </Typography>

        <Button
          variant="contained"
          sx={{
            textTransform: "none",
            background: "#8d2bca",
            width: { xs: "100%", sm: "150px" },
            textAlign: "center",
          }}
          onClick={() => setTaskFromModalOpen(true)}
        >
          Add new task
        </Button>
      </Toolbar>

      <AddTaskForm
        open={TaskFromModalOpen}
        handleCLose={() => setTaskFromModalOpen(false)}
        onConfrim={() => setTaskFromModalOpen(false)}
        type="add"
        task={null}
      ></AddTaskForm>
    </AppBar>
  );
}
