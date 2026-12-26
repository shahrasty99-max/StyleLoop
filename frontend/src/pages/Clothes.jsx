import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import ClothesCard from "../components/clothes/ClothesCard";
import ClothesForm from "../components/clothes/ClothesForm";
import { useDebounce } from "../hooks/useDebounce";
import { useAuth } from "../hooks/useAuth";
import {
  createCloth,
  deleteCloth,
  getClothes,
  updateCloth,
} from "../api/clothes";
export default function Clothes() {
  const { isAdmin } = useAuth();
  const [clothes, setClothes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const debouncedSearch = useDebounce(search);
  useEffect(() => {
    let ignore = false;
    getClothes(debouncedSearch.trim())
      .then((data) => {
        if (ignore) return;
        setClothes(data);
        setError("");
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [debouncedSearch]);
  function openForm(cloth = {}) {
    setNotice("");
    setEditing(cloth);
  }
  async function handleCreate(data) {
    const created = await createCloth(data);
    setClothes([...clothes, created]);
    setEditing(null);
    setNotice("Clothing item added");
  }
  async function handleUpdate(data) {
    const updated = await updateCloth(editing.dress_id, data);
    setClothes(
      clothes.map((c) => (c.dress_id === updated.dress_id ? updated : c))
    );
    setEditing(null);
    setNotice("Clothing item updated");
  }
  async function handleDelete(cloth) {
    setNotice("");
    try {
      await deleteCloth(cloth.dress_id);
      setClothes(clothes.filter((c) => c.dress_id !== cloth.dress_id));
      setNotice("Clothing item deleted");
    } catch (err) {
      setError(err.message);
    }
  }
  const isEditingExisting = editing && editing.dress_id;
  return (
    <Container className="py-8 sm:py-12">
      <div
        className="flex flex-col gap-4 sm:flex-row sm:items-end
sm:justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Clothes
          </h1>
          <p className="mt-1 text-slate-600">{clothes.length} shown</p>
        </div>
        {isAdmin && (
          <Button className="w-full sm:w-auto" onClick={() => openForm()}>
            Add clothing
          </Button>
        )}
      </div>
      <div className="mt-6 flex flex-col gap-4">
        <Alert type="success">{notice}</Alert>
        <Alert>{error}</Alert>
        {editing && (
          <ClothesForm
            key={editing.dress_id ?? "new"}
            initial={isEditingExisting ? editing : null}
            title={isEditingExisting ? "Edit clothing" : "Add clothing"}
            submitLabel={isEditingExisting ? "Save changes" : "Add clothing"}
            onSubmit={isEditingExisting ? handleUpdate : handleCreate}
            onCancel={() => setEditing(null)}
          />
        )}
        <Input
          id="search"
          type="search"
          label="Search by title"
          placeholder="Type a title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="mt-6">
        {loading && <p className="text-slate-600">Loading clothes...</p>}
        {!loading && clothes.length === 0 && (
          <p className="text-slate-600">No clothes found.</p>
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clothes.map((cloth) => (
            <ClothesCard
              key={cloth.dress_id}
              cloth={cloth}
              canManage={isAdmin}
              onEdit={openForm}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </Container>
  );
}