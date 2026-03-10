import { useContext } from "react";
import { FavContext } from "../context/FavContext";

export default function UserCard({ user }) {
    
    const { addFav, removeFav, fav } = useContext(FavContext);
    
    
    const isFav = fav.some(u => u.id === user.id);
    
    
    return (
    
    
    <div className="user">
        
        <img src={user.image} alt="" />
        <h3>{user.firstName} {user.lastName}</h3>
        <p>Age: {user.age}</p>
        <p>Email: {user.email}</p>

        {isFav ? (
        <button onClick={() => removeFav(user.id)}>Remove</button>) : (
        <button onClick={() => addFav(user)}>Add</button>)}

    </div>
  );
}