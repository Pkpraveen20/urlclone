import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { ClientForm } from './components/ClientForm';
import { FunctionalAreaForm } from './components/FunctionalAreaForm';
import { RoleForm } from './components/RoleForm';
import { PermissionForm } from './components/PermissionForm';
import 'react-toastify/dist/ReactToastify.css';

export default function App() {
  return (
    <Router>
      <ToastContainer position="top-center" />
      <div className="p-4 space-x-4">
        <Link to="/">Clients</Link>
        <Link to="/functional">Functional Areas</Link>
        <Link to="/roles">Roles</Link>
        <Link to="/permissions">Permissions</Link>
      </div>
      <Routes>
        <Route path="/" element={<ClientForm />} />
        <Route path="/functional" element={<FunctionalAreaForm />} />
        <Route path="/roles" element={<RoleForm />} />
        <Route path="/permissions" element={<PermissionForm />} />
      </Routes>
    </Router>
  );
}
