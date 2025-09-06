import { useEffect, useState } from "react";

function Gallery() {
    var [users, setUsers] = useState([]);
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => setUsers(data))
    }, [])
    return (
        <>
            <ul>
                {
                    users.map((user) => (
                        <li key={user.id}>{user.id}{user.name}</li>
                    ))

                }
            </ul>
        </>
    )

}
export default Gallery;