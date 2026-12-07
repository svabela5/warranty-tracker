import { useState } from "react";
import { Link } from "react-router";
import { useAssets } from "../hooks/useAssets";
import { useSellers } from "../hooks/useSellers";
import { todayISO, parseDate, formatDate } from "../utils/dates";
import Modal from "../components/Modal";

function makeEmptyAsset() {
  return {
    name: "",
    sellerId: "",
    purchaseDate: todayISO(),
    warrantyMonths: "",
    price: "",
    serialNumber: "",
  };
}

function getWarrantyEnd(asset) {
  if (!asset.warrantyMonths) return null;
  const end = parseDate(asset.purchaseDate);
  end.setMonth(end.getMonth() + Number(asset.warrantyMonths));
  return end;
}

function getWarrantyStatus(end) {
  if (!end) return "No warranty";
  const daysLeft = Math.ceil((end - new Date()) / (1000 * 60 * 60 * 24));
  if (daysLeft < 0) return "Expired";
  return `${daysLeft} days left`;
}

export default function AssetsPage() {
  const { assets, addAsset, updateAsset, deleteAsset } = useAssets();
  const { sellers } = useSellers();
  const [form, setForm] = useState(makeEmptyAsset());
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function openForm() {
    setEditingId(null);
    setForm(makeEmptyAsset());
    setShowForm(true);
  }

  function openEdit(asset) {
    setEditingId(asset.id);
    setForm(asset);
    setShowForm(true);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.sellerId || !form.purchaseDate) {
      alert("Name, seller and purchase date are required.");
      return;
    }
    if (editingId) {
      updateAsset(form);
    } else {
      addAsset(form);
    }
    setForm(makeEmptyAsset());
    setShowForm(false);
  }

  function handleDelete(asset) {
    if (!confirm(`Delete ${asset.name}?`)) {
      return;
    }
    deleteAsset(asset.id);
  }

  function getSellerName(sellerId) {
    return sellers.find((s) => s.id === sellerId)?.name ?? "Unknown seller";
  }

  if (sellers.length === 0) {
    return (
      <div>
        <h2>Assets</h2>
        <p>
          Add a seller first on the <Link to="/sellers">Sellers page</Link>.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2>Assets</h2>

      <button onClick={openForm}>Add asset</button>

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title={editingId ? "Edit Asset" : "new Asset"}
      >
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Item name"
          />
          <select name="sellerId" value={form.sellerId} onChange={handleChange}>
            <option value="">Select seller…</option>
            {sellers.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <input
            type="date"
            name="purchaseDate"
            value={form.purchaseDate}
            onChange={handleChange}
          />
          <input
            type="number"
            min="0"
            name="warrantyMonths"
            value={form.warrantyMonths}
            onChange={handleChange}
            placeholder="Warranty (months)"
          />
          <input
            type="number"
            min="0"
            step="0.01"
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="Price (€)"
          />
          <input
            name="serialNumber"
            value={form.serialNumber}
            onChange={handleChange}
            placeholder="Serial no. (optional)"
          />

          <div>
            <button type="button" onClick={() => setShowForm(false)}>
              Cancel
            </button>
            <button>Save</button>
          </div>
        </form>
      </Modal>

      {assets.length === 0 && <p>No assets yet.</p>}

      {assets.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Seller</th>
              <th>Purchased</th>
              <th>Warranty until</th>
              <th>Status</th>
              <th>Price</th>
              <th>Serial no.</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {assets.map((asset) => {
              const end = getWarrantyEnd(asset);
              return (
                <tr key={asset.id}>
                  <td>{asset.name}</td>
                  <td>{getSellerName(asset.sellerId)}</td>
                  <td>{formatDate(asset.purchaseDate)}</td>
                  <td>{formatDate(end)}</td>
                  <td>{getWarrantyStatus(end)}</td>
                  <td>{asset.price && `€${asset.price}`}</td>
                  <td>{asset.serialNumber}</td>
                  <td>
                    <button onClick={() => openEdit(asset)}>Edit</button>
                    <button onClick={() => handleDelete(asset)}>Delete</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
