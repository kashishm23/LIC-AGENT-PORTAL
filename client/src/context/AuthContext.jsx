import { createContext, useContext, useState } from "react";


const AuthContext = createContext();



export const AuthProvider = ({children}) => {


    const [user,setUser] = useState(
        JSON.parse(localStorage.getItem("admin")) || null
    );


    const login = (data)=>{

        localStorage.setItem(
            "token",
            data.token
        );

        localStorage.setItem(
            "admin",
            JSON.stringify(data.admin)
        );


        setUser(data.admin);

    };



    const logout = ()=>{

        localStorage.removeItem("token");

        localStorage.removeItem("admin");

        setUser(null);

    };



    return (

        <AuthContext.Provider
            value={{
                user,
                login,
                logout
            }}
        >

            {children}

        </AuthContext.Provider>

    );

};



export const useAuth = ()=>{

    return useContext(AuthContext);

};