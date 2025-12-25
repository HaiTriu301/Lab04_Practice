import useLocalStorage from "../hooks/useLocalStorage";

export default function LocalStorageDemo() {
    const [username, setUsername] = useLocalStorage("username", "");

    return (
        <div>
            <h2>Exercise 7.2 – useLocalStorage</h2>

            <input
                type="text"
                placeholder="Enter your name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            <p>Hello: {username}</p>
        </div>
    );
}
