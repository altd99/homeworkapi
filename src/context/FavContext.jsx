import { createContext, useState } from "react";

export const FavContext = createContext();

export function FavProvider({ children }) {
    
    
    const [fav, setFav] = useState([]);
    
    function addFav(user) {
        
        
        if (fav.some(u => u.id === user.id)) {

            return;
        }
        
        setFav([...fav, user]);
    }
    
    
    function removeFav(id) {
        
        setFav(fav.filter(u => u.id !== id));
    
    }
    
    return (<FavContext.Provider value={{ fav, addFav, removeFav }}>{children}</FavContext.Provider>
        
    );
}