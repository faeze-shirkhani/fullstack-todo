import {
  Drawer,
  Toolbar,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Box,
  colors,
  Collapse,
  Typography,
  Button,
  IconButton,
} from "@mui/material";
import { NavLink } from "react-router-dom";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  openAddDirectory,
  openEditDirectory,
  deleteDirectory,
} from "../../sotre/slices/directoriesSlice";
import CreateDirectoryModal from "../ModalDirectories/CreateDirectoryModal";
import DeleteConfirmModal from "../DeleteConfirmModal/DeleteConfirmModal";
import AddTaskForm from "../AddTaskForm/AddTaskForm";
import { deleteTasksByDirectory } from "../../sotre/slices/taskSlicee";

const NavLinkFunk = ({ href, children }) => {
  return (
    <NavLink to={href} style={{ textDecoration: "none" }}>
      {({ isActive }) => (
        <ListItemButton
          selected={isActive}
          sx={{
            color: isActive ? "red" : "black",
            "&:hover": {
              color: "red",
              backgroundColor: "#f0f0f0",
            },
          }}
        >
          <ListItemText
            primary={children}
            primaryTypographyProps={{ sx: { fontSize: "0.8rem" } }}
          />
        </ListItemButton>
      )}
    </NavLink>
  );
};

const links = [
  { href: "/", text: "All Tasks" },
  { href: "/important", text: "Important Tasks" },
  { href: "/completed", text: "Completed Tasks" },
  { href: "/uncompleted", text: "Uncompleted Tasks" },
];

export default function Sidebar() {
  const dispatch = useDispatch();
  const {
    list: directories,
    modalOpen,
    modalMode,
    editingId,
  } = useSelector((state) => state.directories);
  const [open, setOpen] = useState(true);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [selectedDirId, setselectedDirId] = useState(null);
  const [TaskFromModalOpen, setTaskFromModalOpen] = useState(false);

  const handleDeleteDirectory = (dirName) => {
    dispatch(deleteDirectory(dirName));
    dispatch(deleteTasksByDirectory(dirName));
    setOpenDeleteModal(false);
  };

  return (
    <Box>
      <List>
        <Box
          component={"div"}
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Title */}
          <Typography variant="h6" sx={{ margin: "25px 0" }}>
            TO-DO LIST
          </Typography>

          {/* Add Task Button */}
          <Button
            variant="contained"
            sx={{
              mb: 3,
              textTransform: "none",
              background: "#8d2bca",
              width: "80%",
              textAlign: "center",
            }}
            onClick={() => setTaskFromModalOpen(true)}
          >
            Add new task
          </Button>
        </Box>
        {links.map((link) => (
          <NavLinkFunk href={link.href} key={link.href}>
            {link.text}
          </NavLinkFunk>
        ))}

        {/* dirctionary file */}
        <ListItemButton onClick={() => setOpen(!open)}>
          {open ? (
            <ExpandLess sx={{ fontSize: "1rem", marginRight: "5px" }} />
          ) : (
            <ExpandMore sx={{ fontSize: "1rem", marginRight: "5px" }} />
          )}
          <ListItemText
            primary="Directories"
            primaryTypographyProps={{ sx: { fontSize: "0.8rem" } }}
          />
        </ListItemButton>

        <Collapse in={open} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {directories.map((dir) => (
              <ListItem
                key={dir.id}
                disablePadding
                sx={{
                  display: "flex",
                  alignItems: "center",
                  pl: 4,
                  pr: 1,
                  "&:hover": { backgroundColor: "#eee", color: "red" },
                  "&:hover .dir-icons": { opacity: 1, visibility: "visible" },
                }}
              >
                <NavLinkFunk href={`/directory/${dir.name.toLowerCase()}`}>
                  {dir.name}
                </NavLinkFunk>

                {/* icons on the right */}
                {!dir.isMain && (
                  <Box
                    className={"dir-icons"}
                    sx={{
                      ml: "auto",
                      display: "flex",
                      gap: 0.5,
                      visibility: "hidden",
                      transition: "0.2s",
                    }}
                  >
                    <IconButton
                      size="small"
                      onClick={() => dispatch(openEditDirectory(dir.id))}
                    >
                      <EditRoundedIcon fontSize="small" />
                    </IconButton>

                    <IconButton
                      onClick={() => {
                        setOpenDeleteModal(true);
                        setselectedDirId(dir.name);
                      }}
                    >
                      <DeleteRoundedIcon fontSize="small" />
                    </IconButton>
                  </Box>
                )}
              </ListItem>
            ))}
            <Button
              size="small"
              variant="outlined"
              startIcon={<AddRoundedIcon />}
              sx={{
                textTransform: "none",
                borderRadius: 2,
                ml: 5,
                mt: 1,
                color: "#606060",
                border: "dashed #c2c2c2",
              }}
              onClick={() => dispatch(openAddDirectory())}
            >
              New
            </Button>
          </List>
        </Collapse>
        <CreateDirectoryModal
          open={modalOpen}
          mode={modalMode}
          editingId={editingId}
        />
        <DeleteConfirmModal
          open={openDeleteModal}
          onClose={() => setOpenDeleteModal(false)}
          message={"This directory will be deleted permanently."}
          onConfirm={() => {
            handleDeleteDirectory(selectedDirId);
          }}
        />
      </List>
      <AddTaskForm
        open={TaskFromModalOpen}
        handleCLose={() => setTaskFromModalOpen(false)}
        onConfrim={() => setTaskFromModalOpen(false)}
      ></AddTaskForm>
    </Box>
  );
}
