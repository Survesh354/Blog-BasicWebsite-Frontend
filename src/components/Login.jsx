import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';
import auth from '../config/firebase';

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // 🔐 Redirect if already logged in
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                navigate('/home');
            }
        });

        return () => unsubscribe();
    }, [navigate]);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            await signInWithEmailAndPassword(auth, email, password);
            navigate('/home');
        } catch (error) {

            if (
                error.code === "auth/user-not-found" ||
                error.code === "auth/invalid-credential"
            ) {
                alert("Email is not registered");
            } 
            else if (error.code === "auth/wrong-password") {
                alert("Incorrect password");
            } 
            else {
                alert("Login failed. Try again.");
            }
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <form 
                onSubmit={handleLogin} 
                className="p-10 bg-white rounded-lg shadow-md" 
                style={{ width: "75%" }}
            >
                <h2 className="text-2xl font-bold mb-5 text-gray-800">Login</h2>

                <div className="mb-4">
                    <label className="block text-gray-700">Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="mt-1 p-2 w-full border rounded"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700">Password:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="mt-1 p-2 w-full border rounded"
                    />
                </div>

                <p 
                    className='text-blue-600 cursor-pointer my-2' 
                    onClick={() => navigate("/signup")}
                >
                    New user? Register here
                </p>

                <button 
                    type="submit" 
                    className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-200 ease-in-out"
                >
                    Login
                </button>
            </form>
        </div>
    );
}

export default Login;