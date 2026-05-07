import { useState } from "react";

const Login = () => {
  const [username, setUsername] = useState();
  const [password, setPassword] = useState();
  const [status, setStatus] = useState();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username == "admin" && password == "1234") {
      setStatus("Login Success");
    } else {
      setStatus("Login Failed");
    }
  };

  return (
    <>
      <h1>Login</h1>
      <h1>{status == "Login Success" ? `Hello ${username}` : ""}</h1>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <button onClick={handleSubmit}>Submit</button>

      <h1>{status}</h1>
    </>
  );
};

export default Login;
