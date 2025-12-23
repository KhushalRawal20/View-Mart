import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../context/AuthContext";
import {
  passwordRegex,
  passwordValidationMessage,
} from "../../utils/validation";
import styles from "./Profile.module.css";
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import SaveIcon from "@mui/icons-material/Save";

const ChangePassword = () => {
  const navigate = useNavigate();
  const { changePassword } = useAuth();
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    next: false,
    confirm: false,
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const toggleVisibility = (field) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const onSubmit = (data) => {
    try {
      changePassword(data.currentPassword, data.newPassword);
      setSuccess(true);
      setError("");
      reset();
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className={styles.profileContainer}>
      <button className={styles.backBtn} onClick={() => navigate(-1)}>
        <ArrowBackIcon className={styles.btnIcon} />
        <span>Back</span>
      </button>
      <div className={`card ${styles.profileCard}`}>
        <h1 className={styles.title}>Change Password</h1>

        {error && <div className={styles.error}>{error}</div>}
        {success && (
          <div className={styles.success}>Password changed successfully!</div>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label className="form-label">Current Password</label>
            <div className={styles.passwordWrapper}>
              <input
                type={showPasswords.current ? "text" : "password"}
                className="form-input"
                {...register("currentPassword", { required: "Required" })}
              />
              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => toggleVisibility("current")}
              >
                {showPasswords.current ? <VisibilityOff /> : <Visibility />}
              </button>
            </div>
            {errors.currentPassword && (
              <span className="form-error">
                {errors.currentPassword.message}
              </span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">New Password</label>
            <div className={styles.passwordWrapper}>
              <input
                type={showPasswords.next ? "text" : "password"}
                className="form-input"
                {...register("newPassword", {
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
                onClick={() => toggleVisibility("next")}
              >
                {showPasswords.next ? <VisibilityOff /> : <Visibility />}
              </button>
            </div>
            {errors.newPassword && (
              <span className="form-error">{errors.newPassword.message}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Confirm New Password</label>
            <div className={styles.passwordWrapper}>
              <input
                type={showPasswords.confirm ? "text" : "password"}
                className="form-input"
                {...register("confirmPassword", {
                  required: "Required",
                  validate: (val) =>
                    watch("newPassword") === val || "Match failed",
                })}
              />
              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => toggleVisibility("confirm")}
              >
                {showPasswords.confirm ? <VisibilityOff /> : <Visibility />}
              </button>
            </div>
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
            <SaveIcon className={styles.btnIcon} />
            <span>Change Password</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
