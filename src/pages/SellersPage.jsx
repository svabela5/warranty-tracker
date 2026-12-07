import { useState } from "react";
import { useSellers } from "../hooks/useSellers";
import { useAssets } from "../hooks/useAssets";
import Modal from "../components/Modal";

const emptySeller = { name: "", website: "" };

export default function SellersPage() {
  const { sellers, addSeller, updateSeller, deleteSeller } = useSellers();
  const [form, setForm] = useState(emptySeller);
  const { assets } = useAssets();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      return;
    }
    if (editingId) {
      updateSeller(form);
    } else {
      addSeller(form);
    }
    setForm(emptySeller);
    setShowForm(false);
  }

  function openForm() {
    setEditingId(null);
    setForm(emptySeller);
    setShowForm(true);
  }

  function openEdit(seller) {
    setEditingId(seller.id);
    setForm(seller);
    setShowForm(true);
  }

  function handleDelete(seller) {
    if (assets.some((a) => a.sellerId === seller.id)) {
      alert("This seller has assets and can't be deleted.");
      return;
    }

    if (!confirm(`Delete ${seller.name}?`)) {
      return;
    }

    deleteSeller(seller.id);
  }

  return (
    <div>
      <h2>Sellers</h2>
      <button onClick={openForm}>Add seller</button>

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title={editingId ? "Edit seller" : "New seller"}
      >
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
          />
          <input
            name="website"
            value={form.website}
            onChange={handleChange}
            placeholder="Website"
          />
          <div>
            <button type="button" onClick={() => setShowForm(false)}>
              Cancel
            </button>
            <button>Save</button>
          </div>
        </form>
      </Modal>
      {sellers.length === 0 && <p>No sellers yet.</p>}

      {sellers.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Website</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sellers.map((seller) => (
              <tr key={seller.id}>
                <td>{seller.name}</td>
                <td>{seller.website}</td>
                <td>
                  <button onClick={() => openEdit(seller)}>Edit</button>
                  <button onClick={() => handleDelete(seller)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
