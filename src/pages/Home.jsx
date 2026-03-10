import { useContext, useState, useMemo } from "react";
import { UsersContext } from "../context/UsersContext";
import UserCard from "../components/UserCard";

export default function Home() {
    
    const { users, search, setSearch } = useContext(UsersContext);
    
    const [age, setAge] = useState("");
    
    const filtUsers = useMemo(() => {
        
        if (!age) return users;
        
        return users.filter(u => u.age <= age);
    
    }, [users, age]);
    
    
    return (
    
    <div className="page">
        
        <input placeholder="Search user" value={search} onChange={e => setSearch(e.target.value)}/>
        
        <input placeholder="Max age" value={age} onChange={e => setAge(e.target.value)}/>
        
        <div className="users">
            {filtUsers.length === 0 ? (<p>Пользователи не найдены</p>) : (
                filtUsers.map(user => (<UserCard key={user.id} user={user} />))
            )}
        </div>

    </div>
  );
}