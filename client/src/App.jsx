import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import EditApplication from "./pages/EditApplication";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import AddApplication from "./pages/AddApplication";
import "./App.css";
function App() {
    return (
        <BrowserRouter>

            <nav>
                <Link to="/">Dashboard</Link>
                {" | "}
                <Link to="/applications">Applications</Link>
                {" | "}
<Link to="/applications/new">Add Application</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/applications" element={<Applications />} />
                <Route path="/applications/new" element={<AddApplication />} />
                <Route path="/applications/edit/:id" element={<EditApplication />} />
            </Routes>

        </BrowserRouter>
    );
}

export default App;