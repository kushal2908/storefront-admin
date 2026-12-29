import { Route, Routes } from 'react-router';
import Login from './pages/auth/login';
import AuthLayout from './components/layout/auth-layout';
import AppLayout from './components/layout/app-layout';
import Dashboard from './pages/dashboard';

export default function App() {
    return (
        <>
            <Routes>
                <Route element={<AuthLayout />}>
                    <Route path="/" element={<Login />} />
                </Route>
                <Route element={<AppLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                </Route>
            </Routes>
        </>
    );
}
