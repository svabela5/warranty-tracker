import { useState } from "react";
import { useSellers } from "../hooks/useSellers";

const emptySeller = { name: "", website: "" };

export default function SellersPage() {
  const { sellers, addSeller, deleteSeller } = useSellers();
  const [form, setForm] = useState(emptySeller);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      return;
    }
    addSeller(form);
    setForm(emptySeller);
  }

  return (
    <div>
      <h2>Sellers</h2>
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
        <button>Add seller</button>
      </form>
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
                  <button onClick={() => deleteSeller(seller.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
