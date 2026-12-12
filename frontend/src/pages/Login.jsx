import { useState } from "react";
import { Link } from "react-router-dom";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { validateLogin } from "../utils/Validators";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const { login } = useAuth();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const newErrors = validateLogin(form);
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
        await login(form);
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
            Welcome back
          </h1>
          <p className="mt-3 text-slate-600">Enter your details to continue.</p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-4">
            <Alert>{serverError}</Alert>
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
            <a href="#" className="text-right text-sm underline">
              Forgot password?
            </a>
            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            New to StyleLoop?{" "}
            <Link to="/register" className="font-semibold text-brand-600 underline">
              Register
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}