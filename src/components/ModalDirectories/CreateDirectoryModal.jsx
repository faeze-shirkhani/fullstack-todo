import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  IconButton,
  FormLabel,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch , useSelector} from "react-redux";
import {
  addDirectory,
  editDirectory,
  closeDirectoryModal,
} from "../../sotre/slices/directoriesSlice";

export default function CreateDirectoryModal({ open, mode, editingId }) {
  const dispatch = useDispatch();
  const [directoryName, setDirectoryName] = useState("");
  const directory = useSelector((state) =>
    state.directories.list.find((d) => d.id === editingId)
  );

  const handleCreate = () => {
    if (mode === "add") {
      dispatch(addDirectory({ name: directoryName }));
    }
    if (mode === "edit") {
      dispatch(editDirectory({ id: editingId, newName: directoryName }));
    }
    setDirectoryName("");
    dispatch(closeDirectoryModal());
  };

  const isEdit = mode === "edit";
  const modalConfig = {
    title: isEdit ? "Edit directory name" : "Create new directory",
    placeholder: isEdit ? directory?.name : "Enter directory name",
    buttonText: isEdit ? "Edit" : "Create",
  };
  return (
    <div>
      <Dialog open={open} onClose={()=> dispatch(closeDirectoryModal())} fullWidth maxWidth="xs">
        <DialogTitle>
          {modalConfig.title}
          <IconButton
            aria-label="close"
            onClick={()=> dispatch(closeDirectoryModal())}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          <FormLabel>Title</FormLabel>
          <TextField
            autoFocus
            margin="dense"
            type="text"
            fullWidth
            variant="outlined"
            placeholder={modalConfig.placeholder}
            value={directoryName}
            size="small"
            sx={{
              "& .MuiOutlinedInput-root": {
                padding: "2px 8px",

                "&.Mui-focused fieldset": {
                  borderColor: "#8d2bca",
                },
              },
            }}
            onChange={(e) => setDirectoryName(e.target.value)}
          />
        </DialogContent>

        <DialogActions sx={{ justifyContent: "flex-start" }}>
          <Button
            variant="contained"
            onClick={handleCreate}
            sx={{ textTransform: "none", background: "#8d2bca" }}
          >
            {modalConfig.buttonText}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
