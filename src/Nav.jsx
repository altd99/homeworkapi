import { Link } from "react-router-dom";
import { useContext } from "react";
import { FavContext } from "./context/FavContext";

export default function Nav() {
    
    const { fav } = useContext(FavContext);

    return (

    <div className="nav">
        
        <Link to="/">Users</Link>

        <Link to="/favorites">Favorites ({fav.length})</Link>

    </div>


  );
}