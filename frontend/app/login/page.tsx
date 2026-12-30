
import LoginForm from "../components/LoginForm";
import LoginProtect from "../components/LoginProtect";

export default function LoginPage() {
    return (
        <LoginProtect>
            <LoginForm />
        </LoginProtect>
    )
}