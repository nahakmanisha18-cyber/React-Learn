function Docs() {
    return (
        <div className="page">
            <h1>📘 React Complete Guide</h1>

            <p>
                React is a powerful JavaScript library used to build modern, fast, and
                interactive user interfaces. It makes building single-page applications (SPA)
                very easy.
            </p>

            <h2>🚀 What is React?</h2>
            <p>
                React is a component-based JavaScript library.
                Each UI is divided into small reusable components.
            </p>

            <ul>
                <li>Reusable Components</li>
                <li>Virtual DOM</li>
                <li>Fast Rendering</li>
                <li>One-Way Data Binding</li>
                <li>Strong Community Support</li>
            </ul>

            <h2>📜 History of React</h2>
            <p>
                React was developed by <strong>Jordan Walke</strong>.
                It was first released by Facebook in 2013.
            </p>

            <ul>
                <li>2011 - Internal Facebook Project</li>
                <li>2013 - Open Source Release</li>
                <li>2015 - React Native Launch</li>
                <li>Present - One of the most popular frontend libraries</li>
            </ul>

            <h2>⭐ Key Features of React</h2>
            <ul>
                <li>Component-Based Architecture</li>
                <li>JSX Syntax</li>
                <li>Virtual DOM</li>
                <li>Hooks Support</li>
                <li>Unidirectional Data Flow</li>
                <li>High Performance</li>
                <li>SEO Friendly</li>
            </ul>

            <h2>🎯 Why Learn React?</h2>
            <ul>
                <li>High Industry Demand</li>
                <li>Good Salary Packages</li>
                <li>Easy to Learn</li>
                <li>Huge Ecosystem</li>
                <li>Used by Top Companies</li>
            </ul>

            <h2>🏢 Companies Using React</h2>
            <ul>
                <li>Facebook</li>
                <li>Instagram</li>
                <li>Netflix</li>
                <li>WhatsApp</li>
                <li>Airbnb</li>
                <li>Uber</li>
            </ul>

            <h2>💼 React Interview Questions</h2>

            <div className="qa-box">
                <h3>1. What is React?</h3>
                <p>
                    React is a JavaScript library used to build reusable UI components.
                </p>
            </div>

            <div className="qa-box">
                <h3>2. What is JSX?</h3>
                <p>
                    JSX stands for JavaScript XML. It allows writing HTML inside JavaScript.
                </p>
            </div>

            <div className="qa-box">
                <h3>3. What is Virtual DOM?</h3>
                <p>
                    The Virtual DOM is a lightweight copy of the real DOM that improves performance.
                </p>
            </div>

            <div className="qa-box">
                <h3>4. Difference Between State and Props?</h3>
                <p>
                    Props pass data from parent to child, while State manages internal component data.
                </p>
            </div>

            <div className="qa-box">
                <h3>5. What are Hooks?</h3>
                <p>
                    Hooks are functions that allow functional components to use state and lifecycle features.
                </p>
            </div>

            <div className="qa-box">
                <h3>6. What is useState?</h3>
                <p>
                    useState is a Hook that allows adding state in functional components.
                </p>
            </div>

            <div className="qa-box">
                <h3>7. What is useEffect?</h3>
                <p>
                    It is used to handle side effects like API calls, timers, and DOM updates.
                </p>
            </div>

            <div className="qa-box">
                <h3>8. What is Routing in React?</h3>
                <p>
                    React Router is used to create and navigate between multiple pages.
                </p>
            </div>

            <div className="qa-box">
                <h3>9. What are Controlled Components?</h3>
                <p>
                    Form elements controlled by React state are called Controlled Components.
                </p>
            </div>

            <div className="qa-box">
                <h3>10. Why are Keys Important?</h3>
                <p>
                    Keys help React identify elements efficiently when rendering lists.
                </p>
            </div>

            <div className="qa-box">
                <h3>11. What is Fragment?</h3>
                <p>
                    Fragments allow grouping multiple elements without adding extra DOM nodes.
                </p>
            </div>

            <div className="qa-box">
                <h3>12. What is Context API?</h3>
                <p>
                    Context API is used for global state management without prop drilling.
                </p>
            </div>

            <h2>🔥 Popular React Hooks</h2>
            <ul>
                <li>useState</li>
                <li>useEffect</li>
                <li>useContext</li>
                <li>useRef</li>
                <li>useMemo</li>
                <li>useCallback</li>
                <li>useReducer</li>
            </ul>

            <h2>📚 React Ecosystem</h2>
            <ul>
                <li>React Router</li>
                <li>Redux Toolkit</li>
                <li>Axios</li>
                <li>React Query</li>
                <li>Next.js</li>
            </ul>

            <h2>🎉 Final Thoughts</h2>
            <p>
                React is one of the most popular frontend libraries today.
                If you want to build a career in web development,
                learning React is a great choice.
            </p>
        </div>
    );
}

export default Docs;