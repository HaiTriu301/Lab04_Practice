import { Link, Outlet } from "react-router-dom";

function App() {
    return (
        <div>
            <nav style={{ marginBottom: 20 }}>
                <Link to="/basic">Exercise 1–4</Link> |{" "}
                <Link to="/router">Exercise 5 (Router)</Link> |{" "}
                <Link to="/context">Exercise 6 (Context)</Link>
            </nav>

            <Outlet />
        </div>
    );
}

export default App;
