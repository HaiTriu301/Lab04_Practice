import { ThemeProvider, ThemeContext } from "./ThemeContext";
import Toolbar from "./Toolbar";
import { useContext } from "react";

function DashboardContent() {
    const { theme } = useContext(ThemeContext);

    const styles = {
        backgroundColor: theme === "light" ? "#ffffff" : "#222222",
        color: theme === "light" ? "#000000" : "#ffffff",
        minHeight: "100vh",
        padding: "20px",
    };

    return (
        <div style={styles}>
            <h2>Exercise 6.2 – Context API</h2>
            <Toolbar />
        </div>
    );
}

export default function Dashboard() {
    return (
        <ThemeProvider>
            <DashboardContent />
        </ThemeProvider>
    );
}
