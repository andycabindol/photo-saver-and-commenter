import { Routes, Route } from 'react-router-dom';
import Gallery from './pages/Gallery';
import PhotoDetail from './pages/PhotoDetail';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Gallery />} />
      <Route path="/photo/:id" element={<PhotoDetail />} />
    </Routes>
  );
}
