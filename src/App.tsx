import { Routes, Route } from 'react-router-dom';
import Home from './views/Home.tsx';
import Results from './views/Results.tsx';
import Profile from './views/Profile.tsx';
import Register from './views/Register.tsx';
import Login from './views/Login.tsx';
import Dashboard from './views/Dashboard.tsx';
import Terms from './views/Terms.tsx';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-xl overflow-hidden flex flex-col">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/results/:category" element={<Results />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/terms" element={<Terms />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
