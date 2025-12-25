import { useRef } from "react";

export default function UncontrolledLogin() {
    // 1️⃣ Tạo ref
    const usernameRef = useRef(null);

    // 2️⃣ Handle submit
    const handleSubmit = (e) => {
        e.preventDefault(); // ngăn reload trang

        alert("Username: " + usernameRef.current.value);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Username:</label>
                <input
                    type="text"
                    ref={usernameRef}   // 3️⃣ gắn ref vào input
                />
            </div>

            <button type="submit">Login</button>
        </form>
    );
}
