import { useState, cloneElement } from "react";
import { useDispatch } from "react-redux";
import DeleteConfirmModal from "../components/DeleteConfirmModal/DeleteConfirmModal";
import { deleteTask } from "../sotre/slices/taskSlicee";
import { useOutletContext } from "react-router-dom";

export default function TaskPageLayout({ children }) {
  const [DeleteModal, setDeleteModal] = useState(false);
  const [selectTaskId, setSelectTaskId] = useState(null);
  const { search, filter, view, setFilter, setView } = useOutletContext();
  const dispatch = useDispatch();

  const openDeleteModal = (TaskId) => {
    setSelectTaskId(TaskId);
    setDeleteModal(true);
  };

  return (
    <>
      {cloneElement(children, { openDeleteModal, setView, view })}

      <DeleteConfirmModal
        open={DeleteModal}
        onClose={() => setDeleteModal(false)}
        onConfirm={() => {
          dispatch(deleteTask(selectTaskId));
          setDeleteModal(false);
        }}
      />
    </>
  );
}
