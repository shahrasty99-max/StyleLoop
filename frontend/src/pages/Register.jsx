import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { validateRegister } from "../utils/Validators";
import { useAuth } from "../hooks/useAuth";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const newErrors = validateRegister(form);
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
        await register(form);
        navigate("/login");
      } catch (error) {
        setServerError(error.message);
      }
    }
  }

  return (
    <section className="grid min-h-screen bg-white font-sans text-brand-600 md:grid-cols-2">
      {/* left side: big logo */}
      <div className="hidden items-center justify-center bg-brand-100 md:flex">
        <Link to="/" className="font-display text-6xl text-brand-600">
          StyleLoop<span className="text-gold">.</span>
        </Link>
      </div>

      {/* right side: form */}
      <div className="flex items-center bg-white px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-md">
          <Link to="/" className="text-sm underline">
            &larr; Back to home
          </Link>
          <p className="mt-8 text-xs uppercase tracking-[0.3em] text-slate-500">
            Your StyleLoop
          </p>
          <h1 className="mt-2 font-display text-5xl text-brand-600">
            Create an account
          </h1>
          <p className="mt-3 text-slate-600">
            Join a community that keeps good clothes in circulation.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-4">
            <Alert>{serverError}</Alert>
            <Input
              label="Full name"
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              error={errors.name}
            />
            <Input
              label="Email address"
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
            />
            <PasswordInput
              label="Password"
              id="password"
              name="password"
              placeholder="At least 8 characters"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
            />
            <PasswordInput
              label="Confirm password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Repeat your password"
              value={form.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
            />

            <div>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  name="agreeTerms"
                  type="checkbox"
                  checked={form.agreeTerms}
                  onChange={handleChange}
                  className="h-4 w-4 accent-brand-600"
                />
                <span>
                  I agree to the{" "}
                  <Link to="/terms" className="font-semibold underline">
                    Terms and Conditions
                  </Link>
                </span>
              </label>
              {errors.agreeTerms && (
                <p className="mt-1 text-sm text-red-600">{errors.agreeTerms}</p>
              )}
            </div>

            <Button type="submit" className="w-full">
              Register
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-brand-600 underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}