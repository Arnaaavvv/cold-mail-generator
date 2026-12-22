import React, { Children, useEffect } from "react";
const AuthContext = React.createContext();

export const AuthProvider = ({ Children }) => {
    const [user, setUser] = React.useState(null);
    const [loading, setLoading] = React.useState(true);

    useEffect(() => {
        const userInfo = localStorage.getItem("user");

        if (userInfo) {
            try {
                setUser(JSON.parse(userInfo));
            } catch (error) {
                localStorage.removeItem("userInfo");
            }
        }
        setLoading(false);

    }, []);

    const login = (userData) => {
        localStorage.setItem("userInfo", JSON.stringify(userData));
        localStorage.setItem("token", userData.token);
        setUser(userData);
    }

    const logout = () => {
        localStorage.removeItem("userInfo");
        localStorage.removeItem("token");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {Children}
        </AuthContext.Provider>
    );
}