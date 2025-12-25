import { useReducer } from "react";

// 1️⃣ initial state
const initialState = { count: 0 };

// 2️⃣ reducer function
function reducer(state, action) {
    switch (action.type) {
        case "increment":
            return { count: state.count + 1 };

        case "decrement":
            return { count: state.count - 1 };

        case "reset":
            return initialState;

        default:
            return state;
    }
}

export default function CounterReducer() {
    // 3️⃣ useReducer
    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <div>
            <h2>Exercise 8 – useReducer</h2>
            <h3>Count: {state.count}</h3>

            <button onClick={() => dispatch({ type: "increment" })}>
                +
            </button>

            <button onClick={() => dispatch({ type: "decrement" })}>
                -
            </button>

            <button onClick={() => dispatch({ type: "reset" })}>
                Reset
            </button>
        </div>
    );
}
