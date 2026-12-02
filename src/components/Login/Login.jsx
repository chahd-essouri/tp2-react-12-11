import {useState} from "react";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState({});

    const handleSubmit = (e) => {
        e.preventDefault();
        let newError = {};
        if (!email.trim()) {
            newError.email = "Veillez entrer votre email";
        }
        else if (! /\S+@+\S+/.test(email)) {
            newError.email = "email invalide";
        }

        if (!password.trim()) {
            newError.password = "Veillez entrer votre mot de passe";
        }
        else if (password.length < 8) {
            newError.password = "Le mot de passe doit contenir au moins 8 caractères";
        }
        else if (! /[A-Z]/.test(password)) {
            newError.password = "Le mot de passe doit contenir au moins une lettre majuscule";
        }
        else if (! /[0-9]/.test(password)) {
            newError.password = "Le mot de passe doit contenir au moins un chiffre";
        }
        else if (! /[a-zA-Z0-9]/.test(password)) {
            newError.password = "Le mot de passe doit contenir au moins un caractère spécial";
        }
        
        setError(newError);
        console.log(newError);
        if (Object.keys(newError).length === 0) {
            alert("Connexion valide");
            console.log(email+ " "+password);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}> 
                <label htmlFor="email"> Email </label>
                <input type = "email"
                        id="email"
                        placeholder="Choisir votre email"
                        value={email}
                        onChange={(e)=> setEmail(e.target.value)}
                /> {
                    error.email && (<span> {error.email}</span>)
                }
                <label htmlFor="password"> Password </label>
                <input type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                />
                {
                    error.password && (<span >{error.password}</span>)
                }
                <button type="submit"> se connecter</button>

            </form>
        </div>
    )

}

export default Login;


