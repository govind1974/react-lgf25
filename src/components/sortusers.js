import { useState } from "react";

let SortUsers = ()=>{
    const userJson = [{"userId":1001, "userName":"ramana", "location":"Hyderbad"},
                      {"userId":1005, "userName":"balaji", "location":"Chennai"},
                      {"userId":1003, "userName":"hemanth", "location":"Pune"},
                      {"userId":1002, "userName":"sriram", "location":"Noida"}
    ];

    const [users, setUsers] = useState(userJson);
    
    let sortUsers = (event)=>{
           let sortedUsers = [...users];
           let opt = event.target.value;
           console.log(opt);
           switch(opt){
            case "userName":
                console.log("user anme sort")
                sortedUsers.sort((u1,u2)=>u1.userName.localeCompare(u2.userName));
               
                break;
            case "userId":
                sortedUsers.sort((u1,u2)=>u1.userId - u2.userId);
                
                break;
            case "location":
                sortedUsers.sort((u1,u2)=>u1.location.localeCompare(u2.location));
               
           }
            setUsers(sortedUsers);
    } 

    
    return(
        <section className="col-sm-10 col-md-3 p-2 m-1 section-ht">
            <div className="bg-dark text-white"><h3>User List</h3></div>
            <div>Sorty By <input type="radio" name="sortBy" value="userName" onClick={sortUsers}/>userName
                          <input type="radio" name="sortBy" value="userId" onClick={sortUsers}/>userId
                          <input type="radio" name="sortBy" value="location" onClick={sortUsers}/>location
            </div>
            <table className="table table-striped table-bordered table-hovered">
                <thead>
                    <tr><td>User ID</td>
                        <td>User Name</td>
                        <td>Location</td></tr>
                </thead>
                <tbody>
                    {users.map(u=>{return(
                        <tr><td>{u.userId}</td>
                            <td>{u.userName}</td>
                            <td>{u.location}</td></tr>
                    )})}
                </tbody>
            </table>
        </section>
    );
}

export default SortUsers;