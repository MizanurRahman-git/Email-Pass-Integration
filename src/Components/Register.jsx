import React, { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../context/Authcontext/Authcontext";

const Register = () => {

    const {createUser} = use(AuthContext)

    const handleRegisterBTN = event =>{
        event.preventDefault()

        // const name = event.target.name.value
        const email = event.target.email.value
        const password = event.target.password.value

        createUser(email, password)
        .then(result => {
            console.log(result)
        })
        .catch(error => {
            console.log(error)
        })
    }

  return (
    <div className="card bg-base-100 mx-auto mt-20 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-5xl font-bold">Registration now!</h1>
        <form onSubmit={handleRegisterBTN}>
          <fieldset className="fieldset">
            {/* Name */}
            <label className="label">Name</label>
            <input type="text" name="name" className="input" placeholder="Enter Your Name" />
            {/* Email */}
            <label className="label">Email</label>
            <input type="email" name="email" className="input" placeholder="Email" />
            {/* Password */}
            <label className="label">Password</label>
            <input type="password" name="password" className="input" placeholder="Password" />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Registration</button>
          </fieldset>
        </form>
        <p>Already Have an Account? Please  <Link className="text-blue-700 hover:text-blue-400 underline text-lg ml-2" to="/login">LogIn</Link></p>
      </div>
    </div>
  );
};

export default Register;
