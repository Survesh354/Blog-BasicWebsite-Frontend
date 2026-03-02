import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import auth from "../config/firebase";

function ProtectedRoute({ children, adminOnly }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    if (loading) return <div>Loading...</div>;

    if (!user) return <Navigate to="/login" />;

    if (adminOnly && user.uid !== "SJwe8Sb6zwQDWn0tE6HFNW2Sc682") {
        return <Navigate to="/home" />;
    }

    return children;
}

export default ProtectedRoute;