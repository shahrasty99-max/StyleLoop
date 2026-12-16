import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../hooks/useAuth";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

export default function Dashboard() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [clothes, setClothes] = useState([]);
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("all");
  const [category, setCategory] = useState("all");
  const [error, setError] = useState("");

  useEffect(() => {
    api("/clothes?limit=100")
    .then((result) => {
  console.log("API result:", result);
 setClothes(Array.isArray(result) ? result : []);
})
      .catch((err) => setError(err.message));
  }, []);

  if (loading) {
    return <p className="p-10 text-center">Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  const categories = [...new Set(clothes.map((item) => item.category))];

  const filtered = clothes.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (gender === "all" || item.gender === gender) &&
      (category === "all" || item.category === category)
  );

  return (
    <div className="bg-brand-50 py-10">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-widest text-brand-600">
              Your StyleLoop
            </p>
            <h1 className="text-4xl font-bold">Welcome, {user.name}</h1>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <input
            type="search"
            placeholder="Search clothes"
            aria-label="Search clothes"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="min-h-11 flex-1 rounded-lg border border-slate-300 bg-white px-4"
          />
          <select
            aria-label="Gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="min-h-11 rounded-lg border border-slate-300 bg-white px-4"
          >
            <option value="all">Men and women</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
          </select>
          <select
            aria-label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="min-h-11 rounded-lg border border-slate-300 bg-white px-4"
          >
            <option value="all">All categories</option>
            {categories.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        {error && <p className="mt-6 text-red-600">{error}</p>}
        {!error && filtered.length === 0 && (
          <p className="mt-6 text-slate-600">No clothes found.</p>
        )}

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <Card key={item.dress_id}>
              <div className="flex h-48 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                {item.category}
              </div>
              <h2 className="mt-4 text-lg font-semibold">{item.title}</h2>
              <p className="text-sm text-slate-500">
                Size {item.size} · {item.item_condition}
              </p>
              <p className="mt-3 font-semibold text-brand-700">
                Rent: Rs. {Number(item.rent_price)}/day
              </p>
              <p className="text-slate-700">
                Buy: Rs. {Number(item.buy_price)}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}