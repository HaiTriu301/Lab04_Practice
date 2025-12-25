import { useEffect } from "react";

export default function MouseTracker() {

    useEffect(() => {
        // 1️⃣ Callback function cho mousemove
        const handleMouseMove = (e) => {
            console.log("X:", e.clientX, "Y:", e.clientY);
        };

        // 2️⃣ Thêm event listener khi component mount
        window.addEventListener("mousemove", handleMouseMove);

        console.log("MouseTracker mounted");

        // 3️⃣ Cleanup function (chạy khi unmount)
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            console.log("MouseTracker unmounted - cleanup done");
        };
    }, []); // chạy 1 lần duy nhất

    return (
        <div>
            <h2>Mouse Tracker</h2>
            <p>Move your mouse and check the console.</p>
        </div>
    );
}
