import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('elite-schedule-user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Mock login - in real app, verify against DB
        // For this local app, we'll just check if a user exists in "database" (localStorage)
        const users = JSON.parse(localStorage.getItem('elite-schedule-users') || '[]');
        const foundUser = users.find(u => u.email === email && u.password === password);

        if (foundUser) {
            const { password, ...userWithoutPass } = foundUser;
            setUser(userWithoutPass);
            localStorage.setItem('elite-schedule-user', JSON.stringify(userWithoutPass));
            return true;
        }
        return false;
    };

    const signup = (name, email, password) => {
        const users = JSON.parse(localStorage.getItem('elite-schedule-users') || '[]');

        if (users.find(u => u.email === email)) {
            return { success: false, message: 'Email already exists' };
        }

        const newUser = { id: Date.now().toString(), name, email, password };
        users.push(newUser);
        localStorage.setItem('elite-schedule-users', JSON.stringify(users));

        // Auto login
        const { password: _, ...userWithoutPass } = newUser;
        setUser(userWithoutPass);
        localStorage.setItem('elite-schedule-user', JSON.stringify(userWithoutPass));
        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('elite-schedule-user');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
