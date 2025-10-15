import React, { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../context/Authcontext/Authcontext";

const Login = () => {

    const {signInUser} = use(AuthContext)
    


    const handleLoginBTN = (event) => {
        event.preventDefault()

        const email = event.target.email.value
        const password = event.target.password.value

        signInUser(email, password)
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
        <h1 className="text-5xl font-bold">Log In now!</h1>
        <form onSubmit={handleLoginBTN}>
          <fieldset className="fieldset">
            {/* Email */}
            <label className="label">Email</label>
            <input type="email" name="email" className="input" placeholder="Email" />
            {/* Password */}
            <label className="label">Password</label>
            <input type="password" name="password" className="input" placeholder="Password" />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Log In</button>
          </fieldset>
        </form>
        <p>
          New to Our Website? Please{" "}
          <Link
            className="text-blue-700 hover:text-blue-400 underline text-lg ml-2"
            to="/register"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
