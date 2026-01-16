import { useState } from "react";


let Users = ()=>{
    const userJson = [{"userId":1001, "userName":"ramana", "location":"Hyderbad"},
                      {"userId":1005, "userName":"balaji", "location":"Chennai"},
                      {"userId":1003, "userName":"hemanth", "location":"Pune"},
                      {"userId":1002, "userName":"sriram", "location":"Noida"}
    ];
    const [users, setUsers] = useState(userJson)
    const[filteredUsers, setFilteredUsers] = useState(userJson);
    const[searchTxt, setSearchTxt] = useState('');
    
    let handleSearchTxt = (event)=>{
        setSearchTxt(event.target.value);
    }

    let filterUsers= ()=>{
       setFilteredUsers(users.filter(u=>u.userName.toLowerCase().includes(searchTxt.toLowerCase()) 
                                    || u.location.toLowerCase().includes(searchTxt.toLowerCase())));
    }
    return(
        <section className="col-sm-10 col-md-3 p-2 m-1 section-ht">
            <div className="bg-dark text-white"><h3>User List</h3></div>
            <div><input type="text" onChange={handleSearchTxt}/>
                 <input type="button" value="Search" onClick={filterUsers}/></div>
            <table className="table table-striped table-bordered table-hovered">
                <thead>
                    <tr><td>User ID</td>
                        <td>User Name</td>
                        <td>Location</td></tr>
                </thead>
                <tbody>
                    {filteredUsers.map(u=>{return(
                        <tr><td>{u.userId}</td>
                            <td>{u.userName}</td>
                            <td>{u.location}</td></tr>
                    )})}
                </tbody>
            </table>
        </section>
    );
}

export default Users;