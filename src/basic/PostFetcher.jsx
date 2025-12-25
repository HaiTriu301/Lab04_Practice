import { useEffect, useState } from "react";

export default function PostFetcher() {
    // 1️⃣ State
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 2️⃣ Fetch data khi component mount
    useEffect(() => {
        const fetchPost = async () => {
            setLoading(true); // good practice

            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/posts/1"
                );

                // ❗ fetch KHÔNG tự throw error khi 404
                if (!response.ok) {
                    throw new Error("Failed to fetch data");
                }

                const result = await response.json();
                setData(result);
                setError(null);
            } catch (err) {
                setError(err);
                setData(null);
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, []); // chạy 1 lần khi mount

    // 3️⃣ Conditional rendering
    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error.message}</div>;
    }

    if (data) {
        return <h1>{data.title}</h1>;
    }

    return null;
}
