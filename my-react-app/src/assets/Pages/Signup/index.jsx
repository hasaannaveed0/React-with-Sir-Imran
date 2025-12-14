import { useState } from "react";

export default function Signup() {
  const [user, setUser] = useState({
    first_name: "",
    last_name: "",
    email: "",
    dob: "",
    gender: "",
    phone_number: "",
    password: "",
    confirm_password: ""
  });

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  return (
    <div className="signup-container">
      <h1>Sign Up</h1>

      <label>First Name: </label>
      <input
        type="text"
        name="first_name"
        value={user.first_name}
        onChange={handleChange}
      />
      <label>Second Name: </label>
      <input
        type="text"
        name="second_name"
        value={user.second_name}
        onChange={handleChange}
       />
       <label>Email: </label>
       <input
        type="text"
        name="email"
        value={user.email}
        onChange={handleChange}
       />
       <label>Date of Birth: </label>
       <input
        type="date"
        name="dob"
        value={user.dob}
        onChange={handleChange}
       />
       <label>Gender: </label>
       <input
        type="radoi"
        name="gender"
        value={user.gender}
        onChange={handleChange}
        />
        <label>Male</label>
       <input
        type="radio"
        name="gender"
        value="male"
        onChange={handleChange}
       />
       <label>Female</label>
       <input
        type="radio"
        name="gender"
        value="female"
        onChange={handleChange}
       />
       <label>other</label>
       <input
        type="radio"
        name="gender"
        value="other"
        onChange={handleChange}
       />
       <label>Phone number: </label>
       <input
        type="text"
        name="phone_number"
        value={user.phone_number}
        onChange={handleChange}
        />
        <label>Password: </label>
       <input
        type="password"
        name="password"
        value={user.password}
        onChange={handleChange}
        />
        <label>Confrim Password: </label>
       <input
        type="password"
        name="confirm_password"
        value={user.confirm_password}
        onChange={handleChange}
        />
        <button type='submit'>Sign Up</button>
        
    </div>
  );
}
