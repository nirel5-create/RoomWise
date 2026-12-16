import { Route, Routes } from 'react-router'
import BookingPage from './pages/BookingPage'
import RoomsPage from './pages/RoomsPage'
import RoomFormPage from './pages/RoomFormPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<BookingPage />} />
      <Route path="/rooms" element={<RoomsPage />} />
      <Route path="/rooms/new" element={<RoomFormPage />} />
      <Route path="/rooms/:id/edit" element={<RoomFormPage />} />
    </Routes>

  )
}

export default App
