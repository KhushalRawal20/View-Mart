import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../context/AuthContext";
import { emailRegex } from "../../utils/validation";
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import styles from "./Profile.module.css";
import SaveIcon from "@mui/icons-material/Save";

const EditProfile = () => {
  const navigate = useNavigate();
  const { user, updateProfile } = useAuth();
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstname: user?.firstname || "",
      lastname: user?.lastname || "",
      email: user?.email || "",
      mobile: user?.mobile || "",
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
        mobile: user.mobile,
      });
    }
  }, [user, reset]);

  const onSubmit = (data) => {
    try {
      updateProfile(data);
      setSuccess(true);
      setError("");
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
        <h1 className={styles.title}>Edit Profile</h1>

        {error && <div className={styles.error}>{error}</div>}
        {success && (
          <div className={styles.success}>Profile updated successfully!</div>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.formGrid}>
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

            <div className={`form-group ${styles.fullWidth}`}>
              <label className="form-label">Email Address</label>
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

            <div className={`form-group ${styles.fullWidth}`}>
              <label className="form-label">Mobile Number</label>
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

            <div className={styles.fullWidth}>
              <button
                type="submit"
                className={`btn btn-primary ${styles.submitBtn}`}
              >
                <SaveIcon className={styles.btnIcon} />
                <span>Update Profile</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
