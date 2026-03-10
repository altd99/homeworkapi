import { createContext, useState, useEffect } from "react";

export const UsersContext = createContext();

export function UsersProvider({ children }) {
    
    
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        
        let url = "https://dummyjson.com/users";
        
        if (search) {
            
            url = `https://dummyjson.com/users/search?q=${search}`;
        }

    fetch(url).then(res => res.json()).then(data => setUsers(data.users));

}, [search]);


return <UsersContext.Provider value={{ users, search, setSearch }}>{children}</UsersContext.Provider>;


}