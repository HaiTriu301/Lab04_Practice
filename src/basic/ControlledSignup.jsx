import { useState } from "react";

export default function ControlledSignup() {
    // 1️⃣ Single state object
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    // 2️⃣ Handle change cho tất cả input
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };

    // 3️⃣ Handle submit
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Email:</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Password:</label>
                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                />
            </div>

            <button type="submit">Sign Up</button>
        </form>
    );
}
