import { useNavigate } from "react-router-dom";

export default function About() {
    const navigate = useNavigate();

    return (
        <div>
            <h1>About Page</h1>

            <button onClick={() => navigate("/")}>
                Go back Home
            </button>
        </div>
    );
}
