import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const initialState = {
  name: "",
  email: "",
  password: "",
};

const AuthPage = ({ mode }) => {
  const isSignup = mode === "signup";
  const [formData, setFormData] = useState(initialState);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      if (isSignup) {
        await signup(formData);
      } else {
        await login({ email: formData.email, password: formData.password });
      }
      navigate("/dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to continue right now.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
      <div className="rounded-[2rem] bg-gradient-to-br from-brand-900 to-brand-600 p-10 text-white shadow-soft">
        <p className="text-sm uppercase tracking-[0.24em] text-blue-100">Secure Booking Access</p>
        <h1 className="mt-4 text-4xl font-semibold">{isSignup ? "Create your account" : "Welcome back"}</h1>
        <p className="mt-4 max-w-lg text-blue-100">
          Access booking history, manage live reservations, and complete ticket payments from one protected account.
        </p>
      </div>

      <div className="self-center rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
        <h2 className="text-2xl font-semibold text-slate-900">{isSignup ? "Sign up" : "Login"}</h2>
        <p className="mt-2 text-sm text-slate-500">
          {isSignup ? "Set up your Railway Reservation profile." : "Continue to your travel dashboard."}
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          {isSignup && (
            <label className="block text-sm font-medium text-slate-700">
              Full Name
              <input
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-brand-400"
                name="name"
                onChange={handleChange}
                required
                value={formData.name}
              />
            </label>
          )}

          <label className="block text-sm font-medium text-slate-700">
            Email
            <input
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-brand-400"
              name="email"
              onChange={handleChange}
              required
              type="email"
              value={formData.email}
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Password
            <div className="mt-2 flex rounded-2xl border border-slate-200 bg-slate-50 focus-within:border-brand-400">
              <input
                className="w-full rounded-l-2xl bg-transparent px-4 py-3 outline-none"
                name="password"
                onChange={handleChange}
                required
                type={showPassword ? "text" : "password"}
                value={formData.password}
              />
              <button
                className="px-4 text-sm font-medium text-slate-500"
                onClick={() => setShowPassword((current) => !current)}
                type="button"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </label>

          {error && <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-600">{error}</p>}

          <button
            className="w-full rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-70"
            disabled={submitting}
            type="submit"
          >
            {submitting ? "Please wait..." : isSignup ? "Create account" : "Login"}
          </button>
        </form>

        <p className="mt-6 text-sm text-slate-500">
          {isSignup ? "Already have an account?" : "Need a new account?"}{" "}
          <Link className="font-semibold text-brand-600" to={isSignup ? "/login" : "/signup"}>
            {isSignup ? "Login here" : "Sign up here"}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
