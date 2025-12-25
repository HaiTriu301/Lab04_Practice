import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div>
            <h1>Home Page</h1>

            <Link to="/about">Go to About</Link>

            <p>
                <Link to="/users/123">Go to User 123</Link>
            </p>
        </div>
    );
}
