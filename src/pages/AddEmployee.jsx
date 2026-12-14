import React from "react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  CircleCheck,
  Info,
  Plus,
  RotateCcw,
  UserRoundPlus,
} from "lucide-react";
import { addEmployee } from "../features/employees/employeeThunks";
import { clearAddStatus } from "../features/employees/employeeSlice";

const initial = {
  firstName: "",
  lastName: "",
  email: "",
  age: "",
  gender: "",
  phone: "",
  department: "",
};
function validate(values) {
  const errors = {};
  if (!values.firstName.trim()) errors.firstName = "First name is required.";
  if (!values.lastName.trim()) errors.lastName = "Last name is required.";
  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Enter a valid email address.";
  if (values.age === "") errors.age = "Age is required.";
  else if (
    !Number.isInteger(Number(values.age)) ||
    Number(values.age) < 18 ||
    Number(values.age) > 100
  )
    errors.age = "Enter a whole number between 18 and 100.";
  if (!values.gender) errors.gender = "Choose a gender.";
  if (!values.phone.trim()) errors.phone = "Phone number is required.";
  else if (!/^[+\d][\d\s().-]{6,19}$/.test(values.phone.trim()))
    errors.phone = "Enter a valid phone number.";
  if (!values.department) errors.department = "Choose a department.";
  return errors;
}
export default function AddEmployee() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { addStatus, addError } = useSelector((state) => state.employees);
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState("");
  const busy = addStatus === "loading";
  useEffect(() => {
    dispatch(clearAddStatus());
  }, [dispatch]);
  useEffect(() => {
    if (addStatus === "succeeded") {
      setToast("Employee added to your directory.");
      const timer = setTimeout(() => setToast(""), 4500);
      return () => clearTimeout(timer);
    }
  }, [addStatus]);
  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    if (addStatus === "failed") dispatch(clearAddStatus());
  };
  const reset = () => {
    if (
      Object.values(values).some(Boolean) &&
      !window.confirm("Clear all entered details?")
    )
      return;
    setValues(initial);
    setErrors({});
    dispatch(clearAddStatus());
  };
  const submit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    const result = await dispatch(
      addEmployee({
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        age: Number(values.age),
        gender: values.gender.toLowerCase(),
        phone: values.phone.trim(),
        company: { department: values.department },
      }),
    );
    if (addEmployee.fulfilled.match(result)) {
      setValues(initial);
      setErrors({});
      setToast("Employee added to your directory.");
      window.setTimeout(() => navigate("/employees"), 1100);
    }
  };
  const inputField = (name, label, placeholder, type = "text", extra = {}) => (
    <label className={`form-field ${errors[name] ? "has-error" : ""}`}>
      <span className="field-label">
        {label}
        <b>*</b>
      </span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={values[name]}
        onChange={update}
        aria-invalid={Boolean(errors[name])}
        {...extra}
      />
      {errors[name] && <span className="field-error">{errors[name]}</span>}
    </label>
  );
  return (
    <div className="add-page">
      <div className="page-heading add-heading">
        <div>
          <Link to="/employees" className="back-link">
            <ArrowLeft size={14} /> Back to directory
          </Link>
          <div className="eyebrow">
            PEOPLE DIRECTORY <span>·</span> NEW PROFILE
          </div>
          <h1>
            Make room for <em>greatness.</em>
          </h1>
          <p className="page-subtitle">
            Every great team is one good person away.
          </p>
        </div>
        <div className="add-illustration">
          <div className="illustration-circle">
            <UserRoundPlus size={30} />
          </div>
          <span className="illustration-plus">✳</span>
          <span className="illustration-dot" />
        </div>
      </div>
      <div className="form-layout">
        <div className="form-main">
          <div className="form-card">
            <div className="form-card-heading">
              <div className="form-heading-icon">
                <UserRoundPlus size={18} />
              </div>
              <div>
                <h2>Employee details</h2>
                <p>Fill in the essentials to get started.</p>
              </div>
              <span className="required-note">
                <b>*</b> Required
              </span>
            </div>
            <form onSubmit={submit} noValidate>
              <div className="form-grid">
                {inputField("firstName", "First name", "e.g. Jordan")}
                {inputField("lastName", "Last name", "e.g. Lee")}
                {inputField(
                  "email",
                  "Work email",
                  "jordan@company.com",
                  "email",
                  { autoComplete: "email" },
                )}
                {inputField("age", "Age", "e.g. 28", "number", {
                  min: 18,
                  max: 100,
                })}
                <label
                  className={`form-field ${errors.gender ? "has-error" : ""}`}
                >
                  <span className="field-label">
                    Gender<b>*</b>
                  </span>
                  <div className="select-wrap">
                    <select
                      name="gender"
                      value={values.gender}
                      onChange={update}
                      aria-invalid={Boolean(errors.gender)}
                    >
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                    <ChevronDown size={15} />
                  </div>
                  {errors.gender && (
                    <span className="field-error">{errors.gender}</span>
                  )}
                </label>
                {inputField(
                  "phone",
                  "Phone number",
                  "+1 (555) 000-0000",
                  "tel",
                  { autoComplete: "tel" },
                )}
                <label
                  className={`form-field full-field ${errors.department ? "has-error" : ""}`}
                >
                  <span className="field-label">
                    Department<b>*</b>
                  </span>
                  <div className="select-wrap">
                    <select
                      name="department"
                      value={values.department}
                      onChange={update}
                      aria-invalid={Boolean(errors.department)}
                    >
                      <option value="">Select a department</option>
                      {[
                        "Engineering",
                        "Human Resources",
                        "Marketing",
                        "Finance",
                        "Sales",
                        "Operations",
                        "Product",
                        "Design",
                        "Customer Support",
                        "Legal",
                      ].map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                    <ChevronDown size={15} />
                  </div>
                  {errors.department && (
                    <span className="field-error">{errors.department}</span>
                  )}
                </label>
              </div>
              {addError && <div className="form-api-error">{addError}</div>}
              <div className="form-actions">
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={reset}
                  disabled={busy}
                >
                  <RotateCcw size={14} /> Reset
                </button>
                <button
                  type="submit"
                  className="button button-primary submit-button"
                  disabled={busy}
                >
                  {busy ? (
                    <>
                      <span className="button-spinner" /> Adding employee…
                    </>
                  ) : (
                    <>
                      <Plus size={16} /> Add employee
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
          <div className="privacy-note">
            <Info size={15} />
            <span>
              Your information is handled with care. Only your workspace admins
              can view employee details.
            </span>
          </div>
        </div>
        <aside className="form-aside">
          <div className="aside-card">
            <div className="aside-check">
              <CircleCheck size={19} />
            </div>
            <h3>A little more connected.</h3>
            <p>
              Adding a teammate brings your directory up to date. Their profile
              is ready to show up in your team's list.
            </p>
            <div className="aside-divider" />
            <div className="aside-steps">
              <span>
                <i className="step-done">
                  <Check size={10} />
                </i>{" "}
                Add the essentials
              </span>
              <span>
                <i className="step-pending">2</i> See them in your directory
              </span>
            </div>
          </div>
          <div className="aside-quote">
            <span>“</span>
            <p>Good things happen when good people find each other.</p>
            <small>— A little team wisdom</small>
          </div>
        </aside>
      </div>
      {toast && (
        <div className="toast">
          <CircleCheck size={17} /> {toast}
        </div>
      )}
    </div>
  );
}
