import { useState } from "react";
import { useSellers } from "../hooks/useSellers";
import { useAssets } from "../hooks/useAssets";
import { modals } from "@mantine/modals";
import { notifications } from "@mantine/notifications";
import {
  Table,
  Button,
  Group,
  Title,
  Text,
  Modal,
  TextInput,
  Stack,
} from "@mantine/core";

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
    notifications.show({
      message: editingId ? "Saved changes" : "Added",
      color: "green",
    });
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
      notifications.show({
        title: "Can't delete",
        message: `${seller.name} has assets linked to it.`,
        color: "red",
      });
      return;
    }

    modals.openConfirmModal({
      title: "Delete seller",
      children: (
        <Text size="sm">
          Are you sure you want to delete <b>{seller.name}</b>?
        </Text>
      ),
      labels: { confirm: "Delete", cancel: "Cancel" },
      confirmProps: { color: "red" },
      centered: true,
      onConfirm: () => {
        deleteSeller(seller.id);
        notifications.show({
          message: `${seller.name} deleted`,
          color: "green",
        });
      },
    });
  }

  return (
    <div>
      <Group justify="space-between" mb="md">
        <Title order={2}>Sellers</Title>
        <Button onClick={openForm}>Add seller</Button>
      </Group>

      <Modal
        opened={showForm}
        onClose={() => setShowForm(false)}
        title={editingId ? "Edit seller" : "New seller"}
        centered
      >
        <form onSubmit={handleSubmit}>
          <Stack>
            <TextInput
              label="Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <TextInput
              label="Website"
              name="website"
              value={form.website}
              onChange={handleChange}
              placeholder="Optional"
            />
            <Group justify="flex-end">
              <Button variant="default" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
              <Button type="submit">Save</Button>
            </Group>
          </Stack>
        </form>
      </Modal>

      {sellers.length === 0 && <Text c="dimmed">No sellers yet.</Text>}

      {sellers.length > 0 && (
        <Table striped highlightOnHover withTableBorder>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Name</Table.Th>
              <Table.Th>Website</Table.Th>
              <Table.Th>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {sellers.map((seller) => (
              <Table.Tr key={seller.id}>
                <Table.Td>{seller.name}</Table.Td>
                <Table.Td>{seller.website}</Table.Td>
                <Table.Td>
                  <Group gap="xs">
                    <Button
                      size="xs"
                      variant="light"
                      onClick={() => openEdit(seller)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="xs"
                      variant="light"
                      color="red"
                      onClick={() => handleDelete(seller)}
                      disabled={assets.some((a) => a.sellerId === seller.id)}
                    >
                      Delete
                    </Button>
                  </Group>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      )}
    </div>
  );
}
