// pages/Home.jsx
import { Link } from "react-router-dom";

function Home() {
    return (
        <section className="hero">
            <h1>
                Learn <span>React.js</span> Easily
            </h1>

            <p>
                Master React with tutorials, installation guides,
                interview questions, and real-world projects.
            </p>

            <div className="buttons">
                <Link to="/docs">
                    <button className="btn primary">Read The Docs</button>
                </Link>

                <Link to="/install">
                    <button className="btn secondary">Install React</button>
                </Link>
            </div>
        </section>
    );
}

export default Home;