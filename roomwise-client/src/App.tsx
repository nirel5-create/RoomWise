import { Route, Routes } from 'react-router'
import BookingPage from './pages/BookingPage'
import RoomsPage from './pages/RoomsPage'
import RoomFormPage from './pages/RoomFormPage'
import GroupsPage from './pages/GroupsPage'
import GroupFormPage from './pages/GroupFormPage'
import BookingsPage from './pages/BookingsPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<BookingPage />} />
      <Route path="/rooms" element={<RoomsPage />} />
      <Route path="/rooms/new" element={<RoomFormPage />} />
      <Route path="/rooms/:id/edit" element={<RoomFormPage />} />
      <Route path="/groups" element={<GroupsPage />} />
      <Route path="/groups/new" element={<GroupFormPage />} />
      <Route path="/groups/:id/edit" element={<GroupFormPage />} />
      <Route path="/bookings" element={<BookingsPage />} />
    </Routes>

  )
}

export default App
