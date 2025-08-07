import React from 'react';

function Register() {
  return (
    <div className="page-container">
      <h2>Register</h2>
      <form>
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <select required>
          <option value="">Select Role</option>
          <option value="renter">Renter</option>
          <option value="landlord">Landlord</option>
        </select>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
