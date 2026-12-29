import { Route, Routes } from 'react-router';
import Login from './pages/auth/login';

export default function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<Login />} />
            </Routes>
        </>
    );
}
