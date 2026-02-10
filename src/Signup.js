function Signup() {

  function demo(e) {
    e.preventDefault();
    alert("Form submitted");
  }

  return (
    <div className="container signup">
      <h1>Sign</h1>

      <form onSubmit={demo}>
        <label>Full Name</label><br/>
        <input type="text" id="fullname" /><br />

        <label>Gender</label>
        <input type="radio" name="gender" value="Male" /> Male
        <input type="radio" name="gender" value="Female" /> Female
        <input type="radio" name="gender" value="Other" /> Other
        <br />

        <label>Email</label>
        <input type="email" id="email" /><br />

        <label>Phone</label>
        <input type="tel" id="phone" /><br />

        <label>Password</label>
        <input type="password" id="password" /><br />

        <label>Confirm Password</label>
        <input type="password" id="confirmPassword" /><br /><br />

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

export default Signup;
