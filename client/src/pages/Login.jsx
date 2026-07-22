import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email:"",
    password:""
  });

  const [error,setError] = useState("");



  const handleChange = (e)=>{

    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    });

  };



  const handleSubmit = async(e)=>{

    e.preventDefault();

    try{

      const res = await API.post(
        "/auth/login",
        formData
      );


      localStorage.setItem(
        "token",
        res.data.token
      );


      localStorage.setItem(
        "admin",
        JSON.stringify(res.data.admin)
      );


      navigate("/");


    }
    catch(error){

      setError(
        error.response?.data?.message ||
        "Login Failed"
      );

    }

  };



  return (

    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight:"100vh",
        background:"#f5f7fa"
      }}
    >


      <div
        className="card shadow-lg p-4"
        style={{
          width:"400px",
          borderRadius:"20px"
        }}
      >


        <div className="text-center mb-4">

          <h2 className="text-primary fw-bold">
            LIC Agent Portal
          </h2>

          <p className="text-muted">
            Secure Login
          </p>

        </div>



        {
          error &&
          <div className="alert alert-danger">
            {error}
          </div>
        }



        <form onSubmit={handleSubmit}>


          <div className="mb-3">

            <label className="form-label">
              Email
            </label>


            <input
              type="email"
              className="form-control"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

          </div>




          <div className="mb-3">

            <label className="form-label">
              Password
            </label>


            <input
              type="password"
              className="form-control"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />

          </div>



          <button
            className="btn btn-primary w-100"
          >
            Login
          </button>


        </form>


      </div>


    </div>

  );

}


export default Login;