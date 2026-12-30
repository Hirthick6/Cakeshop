"use client";

import { useState, useEffect, useCallback } from "react";
import type { Cake } from "@/lib/types";
import { OCCASIONS, DESIGNS, FLAVOURS, SHAPES } from "@/lib/categories";
import { Plus, Pencil, Trash2, LogOut, Save, X } from "lucide-react";

const emptyCake = {
  name: "",
  price: "",
  description: "",
  image_url: "",
  occasion: "Birthday",
  design: "Round Cakes",
  flavour: "Vanilla",
  shape: "Round",
  featured: false,
  available: true,
  gallery_images: "",
};

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [cakes, setCakes] = useState<Cake[]>([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<Cake | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState(emptyCake);
  const [error, setError] = useState("");

  const fetchCakes = useCallback(async () => {
    const res = await fetch("/api/cakes");
    const data = await res.json();
    setCakes(data);
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const saved = sessionStorage.getItem("admin-token");
      if (saved) {
        setToken(saved);
        fetchCakes();
      }
    });
    return () => cancelAnimationFrame(id);
  }, [fetchCakes]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      const data = await res.json();
      setToken(data.token);
      sessionStorage.setItem("admin-token", data.token);
      fetchCakes();
    } else {
      setError("Invalid password");
    }
    setLoading(false);
  };

  const logout = () => {
    setToken(null);
    sessionStorage.removeItem("admin-token");
  };

  const headers = () => ({
    "Content-Type": "application/json",
    "x-admin-token": token || "",
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const gallery = form.gallery_images
      ? form.gallery_images.split("\n").filter(Boolean)
      : form.image_url
        ? [form.image_url]
        : [];

    await fetch("/api/cakes", {
      method: "POST",
      headers: headers(),
      body: JSON.stringify({ ...form, gallery_images: gallery }),
    });
    setCreating(false);
    setForm(emptyCake);
    fetchCakes();
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    await fetch(`/api/cakes/${editing.id}`, {
      method: "PUT",
      headers: headers(),
      body: JSON.stringify(editing),
    });
    setEditing(null);
    fetchCakes();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this cake?")) return;
    await fetch(`/api/cakes/${id}`, { method: "DELETE", headers: headers() });
    fetchCakes();
  };

  if (!token) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <form onSubmit={login} className="w-full max-w-sm bg-white rounded-2xl border border-border p-8 shadow-lg">
          <h1 className="font-serif text-2xl font-bold text-center mb-6">Admin Login</h1>
          {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            className="w-full px-4 py-3 rounded-xl border border-border mb-4 focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-colors"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl font-bold">Cake Admin</h1>
        <div className="flex gap-3">
          <button
            onClick={() => { setCreating(true); setEditing(null); }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark"
          >
            <Plus className="w-4 h-4" /> Add Cake
          </button>
          <button onClick={logout} className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm hover:bg-cream">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>

      {(creating || editing) && (
        <form
          onSubmit={editing ? handleUpdate : handleCreate}
          className="bg-white rounded-2xl border border-border p-6 mb-8 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-lg">{editing ? "Edit Cake" : "New Cake"}</h2>
            <button type="button" onClick={() => { setCreating(false); setEditing(null); }}>
              <X className="w-5 h-5 text-muted" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              placeholder="Name"
              required
              value={editing ? editing.name : form.name}
              onChange={(e) =>
                editing
                  ? setEditing({ ...editing, name: e.target.value })
                  : setForm({ ...form, name: e.target.value })
              }
              className="px-4 py-2.5 rounded-xl border border-border"
            />
            <input
              placeholder="Price (e.g. ₹1,200)"
              value={editing ? editing.price : form.price}
              onChange={(e) =>
                editing
                  ? setEditing({ ...editing, price: e.target.value })
                  : setForm({ ...form, price: e.target.value })
              }
              className="px-4 py-2.5 rounded-xl border border-border"
            />
            <input
              placeholder="Image URL"
              value={editing ? editing.image_url : form.image_url}
              onChange={(e) =>
                editing
                  ? setEditing({ ...editing, image_url: e.target.value })
                  : setForm({ ...form, image_url: e.target.value })
              }
              className="md:col-span-2 px-4 py-2.5 rounded-xl border border-border"
            />
            <select
              value={editing ? editing.occasion : form.occasion}
              onChange={(e) =>
                editing
                  ? setEditing({ ...editing, occasion: e.target.value })
                  : setForm({ ...form, occasion: e.target.value })
              }
              className="px-4 py-2.5 rounded-xl border border-border"
            >
              {OCCASIONS.map((o) => (
                <option key={o.slug} value={o.name}>{o.name}</option>
              ))}
            </select>
            <select
              value={editing ? editing.design : form.design}
              onChange={(e) =>
                editing
                  ? setEditing({ ...editing, design: e.target.value })
                  : setForm({ ...form, design: e.target.value })
              }
              className="px-4 py-2.5 rounded-xl border border-border"
            >
              {DESIGNS.map((d) => (
                <option key={d.slug} value={d.name}>{d.name}</option>
              ))}
            </select>
            <select
              value={editing ? editing.flavour : form.flavour}
              onChange={(e) =>
                editing
                  ? setEditing({ ...editing, flavour: e.target.value })
                  : setForm({ ...form, flavour: e.target.value })
              }
              className="px-4 py-2.5 rounded-xl border border-border"
            >
              {FLAVOURS.map((f) => (
                <option key={f.slug} value={f.name}>{f.name}</option>
              ))}
            </select>
            <select
              value={editing ? editing.shape : form.shape}
              onChange={(e) =>
                editing
                  ? setEditing({ ...editing, shape: e.target.value })
                  : setForm({ ...form, shape: e.target.value })
              }
              className="px-4 py-2.5 rounded-xl border border-border"
            >
              {SHAPES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <textarea
            placeholder="Description"
            rows={3}
            value={editing ? editing.description : form.description}
            onChange={(e) =>
              editing
                ? setEditing({ ...editing, description: e.target.value })
                : setForm({ ...form, description: e.target.value })
            }
            className="w-full px-4 py-2.5 rounded-xl border border-border resize-none"
          />

          {!editing && (
            <textarea
              placeholder="Gallery image URLs (one per line)"
              rows={2}
              value={form.gallery_images}
              onChange={(e) => setForm({ ...form, gallery_images: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-border resize-none"
            />
          )}

          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing ? editing.featured : form.featured}
                onChange={(e) =>
                  editing
                    ? setEditing({ ...editing, featured: e.target.checked })
                    : setForm({ ...form, featured: e.target.checked })
                }
              />
              Featured
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing ? editing.available : form.available}
                onChange={(e) =>
                  editing
                    ? setEditing({ ...editing, available: e.target.checked })
                    : setForm({ ...form, available: e.target.checked })
                }
              />
              Available
            </label>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark"
          >
            <Save className="w-4 h-4" />
            {editing ? "Update Cake" : "Create Cake"}
          </button>
        </form>
      )}

      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-cream">
              <tr>
                <th className="text-left p-4 font-semibold">Name</th>
                <th className="text-left p-4 font-semibold">Price</th>
                <th className="text-left p-4 font-semibold hidden md:table-cell">Occasion</th>
                <th className="text-left p-4 font-semibold hidden lg:table-cell">Design</th>
                <th className="text-right p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cakes.map((cake) => (
                <tr key={cake.id} className="border-t border-border hover:bg-cream/50">
                  <td className="p-4 font-medium">{cake.name}</td>
                  <td className="p-4 text-primary">{cake.price}</td>
                  <td className="p-4 hidden md:table-cell text-muted">{cake.occasion}</td>
                  <td className="p-4 hidden lg:table-cell text-muted">{cake.design}</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => { setEditing(cake); setCreating(false); }}
                      className="p-2 hover:bg-lavender rounded-lg inline-block"
                    >
                      <Pencil className="w-4 h-4 text-primary" />
                    </button>
                    <button
                      onClick={() => handleDelete(cake.id)}
                      className="p-2 hover:bg-red-50 rounded-lg inline-block ml-1"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="p-4 text-sm text-muted border-t border-border">
          {cakes.length} cakes total
        </p>
      </div>
    </div>
  );
}
