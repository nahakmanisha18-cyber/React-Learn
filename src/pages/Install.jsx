// pages/Install.jsx
import { Link } from "react-router-dom";

function Install() {
    return (
        <section className="page">
            <h1>Install React</h1>

            <h2>Using Vite</h2>
            <pre>npm create vite@latest my-app</pre>
            <pre>cd my-app</pre>
            <pre>npm install</pre>
            <pre>npm run dev</pre>

            <h2>Using Create React App</h2>
            <pre>npx create-react-app my-app</pre>
            <pre>cd my-app</pre>
            <pre>npm start</pre>

            <Link to="/">
                <button className="btn primary">Back Home</button>
            </Link>
        </section>
    );
}

export default Install;