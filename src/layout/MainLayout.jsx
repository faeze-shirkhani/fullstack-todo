import Navbar from "../components/Navbar/Navbar";
import Sidebar from "../components/Sidebar/Sidebar";
import { Outlet } from "react-router-dom";
import { useState } from "react";
import { Box, Drawer, Toolbar, AppBar, IconButton } from "@mui/material";

export default function MainLayout() {
  const drawerWidth = 260;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [view, setView] = useState("GridView");

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar for mobile*/}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
          BackdropProps: {
            sx: { backgroundColor: "rgba(0,0,0,0.2)" },
          },
        }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        <Sidebar />
      </Drawer>

      {/* Sidebar for descktop*/}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
        open
      >
        <Sidebar />
      </Drawer>

      {/* Right side = navbar + content */}
      <Box
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px)` },
          mr: { md: "100px ", sm: "50px",sx: "0" },
          px: "24px",
        }}
      >
        <Navbar
          handleDrawerToggle={handleDrawerToggle}
          drawerWidth={drawerWidth}
          setSearch={setSearch}
          search={search}
         
        />

        <Box
          sx={{
            ml: { md: `${drawerWidth}px`, xs: 0 },
            width: { md: `calc(100% - ${drawerWidth}px)`, xs: "100%" },
          }}
        >
          <Outlet
            context={{
              search,
              setSearch,
              filter,
              setFilter,
              view,
              setView,
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}
