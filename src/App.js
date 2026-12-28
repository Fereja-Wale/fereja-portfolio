
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { Home } from './components/Home';
import { Dashboard } from './components/Dashboard';
import { AllCertificates } from './components/Certificate';

function App() {
    return (
        <Router>
            <Routes>

                {/* Homepage */}
                <Route path="/" element={<Home />} />

                {/* Dashboard */}
                <Route path="/dashboard" element={<Dashboard />} />

                {/* All Certificates */}
                <Route
                    path="/certificates"
                    element={<AllCertificates />}
                />

            </Routes>
        </Router>
    );
}

export default App;
