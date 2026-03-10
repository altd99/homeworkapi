import { useContext } from "react";
import { FavContext } from "../context/FavContext";
import UserCard from "../components/UserCard";

export default function Favorites() {
    
    const { fav } = useContext(FavContext);
    
    if (fav.length === 0) {
        
        return <p className="page">No favorites</p>;
    }
    
    return (
    
    <div className="users">
        
        {fav.map(user => (<UserCard key={user.id} user={user} />))}
    </div>
  );
}