import { useState,useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Container, Snackbar } from '@mui/material';
import Navbar from './components/Navbar';
import ExplorePage from './pages/ExplorePage';
import TrackerPage from './pages/TrackerPage';
import ApplicationModal from './components/ApplicationModal';
import { fetchApplications, addApplication, updateApplication } from './store/trackerSlice';

function App() {
  const dispatch = useDispatch();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    dispatch(fetchApplications());
  }, [dispatch]);

  function handleOpenAdd() {
    setEditingItem(null);
    setModalOpen(true);
  }

  function handleOpenEdit(item) {
    setEditingItem(item);
    setModalOpen(true);
  }

  function handleSaveApplication(values, editingId) {
    if (editingId) {
      dispatch(updateApplication({ id: editingId, changes: values }));
      setToastMessage(`Updated "${values.role}".`);
    } else {
      dispatch(addApplication(values));
      setToastMessage(`Added "${values.role}" to ${values.status}.`);
    }
    setModalOpen(false);
  }

  return (
    <BrowserRouter>
      <Navbar onOpenAdd={handleOpenAdd} />
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Routes>
          <Route path="/" element={<ExplorePage onNotify={setToastMessage} />} />
          <Route path="/tracker" element={<TrackerPage onOpenAdd={handleOpenAdd} onOpenEdit={handleOpenEdit} />} />
        </Routes>
      </Container>

      <ApplicationModal
        open={modalOpen}
        editingItem={editingItem}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveApplication}
      />

      <Snackbar
        open={Boolean(toastMessage)}
        autoHideDuration={3000}
        onClose={() => setToastMessage('')}
        message={toastMessage}
      />
    </BrowserRouter>
  );
}

export default App