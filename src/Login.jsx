import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Login() {
    var [username, setUsername] = useState("");
    var [password, setPassword] = useState("");
    var navigate = useNavigate();
    function checkLogin(e) {
        e.preventDefault();
        if (password = "12345") {
            alert("Login Sucesss")
            navigate("/navapp")
        }
        else {
            alert("Login Failed")
        }
    }
    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-md-4">
                        <form onSubmit={checkLogin}>
                            <div className="form-group">
                                <label htmlFor="" className="form-Label">Username</label>
                                <input type="text" onChange={(e) => setUsername(e.target.value)}
                                    className="form-control" value={username} name="" id="" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="" className="form-Label">Password</label>
                                <input type="password" onChange={(e) => setPassword(e.target.value)}
                                    className="form-control" value={password} name="" id="" />
                            </div>
                            <div className="form-group">
                                <button className="btn btn-success" type="submit">LoginNow</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Login;