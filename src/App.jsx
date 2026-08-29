import './App.css';
import Login from './pages/Login';
import Register from './pages/Register';
import Todo from './pages/Todo';
import { Routes, Route } from 'react-router';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<Todo />} />
    </Routes>
  );
}

export default App;
