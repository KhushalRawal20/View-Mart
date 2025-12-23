import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { encryptPassword } from "../../utils/security";
import {
  passwordRegex,
  passwordValidationMessage,
  emailRegex,
} from "../../utils/validation";
import styles from "./Signup.module.css";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

const Signup = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    try {
      const encrypted = encryptPassword(data.password);
      const userData = {
        firstname: data.firstname,
        lastname: data.lastname,
        email: data.email,
        mobile: data.mobile,
        password: encrypted,
      };

      signup(userData);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className={styles.signupContainer}>
      <div className={`card ${styles.signupCard}`}>
        <h1 className={styles.title}>Signup</h1>

        {error && <div className={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label className="form-label">First Name</label>
            <input
              type="text"
              className="form-input"
              {...register("firstname", { required: "Required" })}
            />
            {errors.firstname && (
              <span className="form-error">{errors.firstname.message}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Last Name</label>
            <input
              type="text"
              className="form-input"
              {...register("lastname", { required: "Required" })}
            />
            {errors.lastname && (
              <span className="form-error">{errors.lastname.message}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              {...register("email", {
                required: "Required",
                pattern: { value: emailRegex, message: "Invalid email" },
              })}
            />
            {errors.email && (
              <span className="form-error">{errors.email.message}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Mobile</label>
            <input
              type="text"
              className="form-input"
              {...register("mobile", {
                required: "Required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "10 digits required",
                },
              })}
            />
            {errors.mobile && (
              <span className="form-error">{errors.mobile.message}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div className={styles.passwordWrapper}>
              <input
                type={showPassword ? "text" : "password"}
                className="form-input"
                {...register("password", {
                  required: "Required",
                  pattern: {
                    value: passwordRegex,
                    message: passwordValidationMessage,
                  },
                })}
              />
              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </button>
            </div>
            {errors.password && (
              <span className="form-error">{errors.password.message}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input
              type="password"
              className="form-input"
              {...register("confirmPassword", {
                required: "Required",
                validate: (val) => watch("password") === val || "Match failed",
              })}
            />
            {errors.confirmPassword && (
              <span className="form-error">
                {errors.confirmPassword.message}
              </span>
            )}
          </div>

          <button
            type="submit"
            className={`btn btn-primary ${styles.submitBtn}`}
          >
            <PersonAddIcon className={styles.btnIcon} />
            <span>Signup</span>
          </button>

          <p className={styles.loginLink}>
            Have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
