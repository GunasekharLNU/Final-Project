App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './pages/Layout';
import { Dashboard } from './pages/Dashboard';
import { Assets } from './pages/Assets';
import { Production } from './pages/Production';
import { Compliance } from './pages/Compliance';
import { Analytics } from './pages/Analytics';
import { Maintenance } from './pages/Maintenance';
import { StatusView } from './components/maintenance components/StatusView';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Registration } from './pages/Registration';
import { ForgotPassword } from './pages/ForgotPassword';
import { Profile } from './pages/Profile';
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Everything inside this Route will use Layout comp */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          {/* Protected Routes - Accessible by both admin and manager */}
          <Route
            path="dashboard"
            element={
              <ProtectedRoute allowedRoles={['admin', 'manager']}>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="assets"
            element={
              <ProtectedRoute allowedRoles={['admin', 'manager']}>
                <Assets />
              </ProtectedRoute>
            }
          />
          <Route
            path="profile"
            element={
              <ProtectedRoute allowedRoles={['admin', 'manager']}>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Manager Only Routes */}
          <Route
            path="production"
            element={
              <ProtectedRoute allowedRoles={['manager']}>
                <Production />
              </ProtectedRoute>
            }
          />
          <Route
            path="maintenance"
            element={
              <ProtectedRoute allowedRoles={['manager']}>
                <Maintenance />
              </ProtectedRoute>
            }
          />
          <Route
            path="/maintenance/status"
            element={
              <ProtectedRoute allowedRoles={['manager']}>
                <StatusView />
              </ProtectedRoute>
            }
          />

          {/* Admin Only Routes */}
          <Route
            path="compliance"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Compliance />
              </ProtectedRoute>
            }
          />

          {/* <Route path="analytics" element={<Analytics />} /> */}
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/forgot" element={<ForgotPassword />} />
      </Routes>
    </BrowserRouter>
  );
}


export default App;
