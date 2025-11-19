import { Modal, Box, Typography, Button, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
export default function DeleteConfirmModal({
  open,
  onClose,
  onConfirm,
  title = "Are you sure?",
  message = "This task will be deleted permanently.",
}) {


  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          backgroundColor: "white",
          width: 400,
          p: 3,
          borderRadius: 2,
          boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        {/* Header */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
          <Typography variant="h6" fontWeight={600}>
            {title}
          </Typography>

          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Message */}
        <Typography sx={{ color: "#6b6b6b", mb: 3 }}>{message}</Typography>

        {/* Buttons */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 2,
          }}
        >
          <Button onClick={onClose} sx={{ textTransform: "none" }}>
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={onConfirm}
            sx={{
              textTransform: "none",
              backgroundColor: "#8d2bca",
              borderRadius: "8px",
              "&:hover": {
                backgroundColor: "#7a1fb5",
              },
            }}
          >
            Confirm
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}
