import { createSlice, nanoid } from "@reduxjs/toolkit";

const directoriesSlice = createSlice({
  name: "directories",
  initialState: {
    list: [
      { id: "main", name: "Main", isMain: true },
      { id: "secondary", name: "Secondary", isMain: false },
    ],

    // modal state
    modalOpen: false,
    modalMode: "add", // "add" or "edit"
    editingId: null,
  },

  reducers: {
    // ------------------------
    // MODAL CONTROLS
    // ------------------------

    openAddDirectory(state) {
      state.modalOpen = true;
      state.modalMode = "add";
      state.editingId = null;
    },

    openEditDirectory(state, action) {
      state.modalOpen = true;
      state.modalMode = "edit";
      state.editingId = action.payload; // directory id
    },

    closeDirectoryModal(state) {
      state.modalOpen = false;
      state.modalMode = "add";
      state.editingId = null;
    },

    // ------------------------
    // CRUD
    // ------------------------

    addDirectory: (state, action) =>{
        const {name} = action.payload
        state.list.push({id: nanoid(),name, isMain: false});
      },
 


    editDirectory(state, action) {
      const { id, newName } = action.payload;
      const dir = state.list.find((d) => d.id === id);
      if (dir && !dir.isMain) {
        dir.name = newName;
      }
    },

    deleteDirectory(state, action) {
      const name = action.payload;
      const dir = state.list.find((d) => d.name === name);

      // protect main
      if (dir?.isMain) return;

      state.list = state.list.filter((d) => d.name !== name);
    },
  },
});

export const {
  openAddDirectory,
  openEditDirectory,
  closeDirectoryModal,
  addDirectory,
  editDirectory,
  deleteDirectory,
} = directoriesSlice.actions;

export default directoriesSlice.reducer;
