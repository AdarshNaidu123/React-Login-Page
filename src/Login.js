function Login() {

  function demo1() {
    alert("Go to Signup");
  }

  return (
    <div>
      <div className="container login">
        <h1>Login</h1>

        <form>
          <label htmlFor="Email">Login ID:</label><br />
          <input
            type="email"
            id="Email"
            name="Email"
            placeholder="Enter Your Mail ID"
            required
          /><br />

          <label htmlFor="Password">Password:</label><br />
          <input
            type="password"
            id="Password"
            name="Password"
            placeholder="Enter Your Password"
            required
          /><br />

          <button type="submit">Login</button><br />
        </form>
      </div>

      <div className="signup-link">
        <p>Don't have an account? <a href="#" onClick={demo1}>Sign Up</a></p>
      </div>
    </div>
  );
}

export default Login;
