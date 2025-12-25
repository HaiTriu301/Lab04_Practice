import MouseTracker from "./MouseTracker";
import UncontrolledLogin from "./UncontrolledLogin";
import PostFetcher from "./PostFetcher";
import ControlledSignup from "./ControlledSignup";

export default function BasicPage() {
    return (
        <div>
            {/*Ex 1.3*/}
            <MouseTracker />

            {/*Ex 2.1*/}
            <h1>Uncontrolled Login</h1>
            <UncontrolledLogin />

            {/*Ex 3.2*/}
            <PostFetcher />

            {/*Ex 4.1*/}
            <h1>Controlled Signup</h1>
            <ControlledSignup />
        </div>
    );
}
