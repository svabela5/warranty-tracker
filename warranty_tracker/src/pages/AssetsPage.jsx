import { useState } from "react";
import { Link } from "react-router";
import {
  Table,
  Button,
  Group,
  Title,
  Text,
  Badge,
  Modal,
  TextInput,
  Select,
  NumberInput,
  Stack,
  Loader,
} from "@mantine/core";
import { DatePickerInput } from "@mantine/dates";
import { modals } from "@mantine/modals";
import { notifications } from "@mantine/notifications";
import { useAssets } from "../hooks/useAssets";
import { useSellers } from "../hooks/useSellers";
import { todayISO, formatDate } from "../utils/dates";
import { getWarrantyEnd, getWarrantyStatus } from "../utils/warranty";
import AssetCard from "../components/AssetCard";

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

export default function AssetsPage() {
  const {
    assets,
    loading: assetsLoading,
    error: assetsError,
    addAsset,
    updateAsset,
    deleteAsset,
  } = useAssets();
  const {
    sellers,
    loading: sellersLoading,
    error: sellersError,
  } = useSellers();

  const [form, setForm] = useState(makeEmptyAsset);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  function setField(name, value) {
    setForm({ ...form, [name]: value });
  }

  function handleChange(e) {
    setField(e.target.name, e.target.value);
  }

  function openForm() {
    setEditingId(null);
    setForm(makeEmptyAsset());
    setShowForm(true);
  }

  function openEdit(asset) {
    setEditingId(asset.id);
    setForm({
      ...asset,
      warrantyMonths: asset.warrantyMonths ?? "",
      price: asset.price ?? "",
      serialNumber: asset.serialNumber ?? "",
    });
    setShowForm(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.sellerId || !form.purchaseDate) {
      notifications.show({
        title: "Missing details",
        message: "Name, seller and purchase date are required.",
        color: "red",
      });
      return;
    }
    try {
      if (editingId) {
        await updateAsset(form);
      } else {
        await addAsset(form);
      }
      setShowForm(false);
      notifications.show({ message: "Saved", color: "green" });
    } catch (err) {
      notifications.show({
        title: "Couldn't save",
        message: err.message,
        color: "red",
      });
    }
  }

  function handleDelete(asset) {
    modals.openConfirmModal({
      title: "Delete asset",
      children: (
        <Text size="sm">
          Are you sure you want to delete <b>{asset.name}</b>?
        </Text>
      ),
      labels: { confirm: "Delete", cancel: "Cancel" },
      confirmProps: { color: "red" },
      centered: true,
      onConfirm: async () => {
        try {
          await deleteAsset(asset.id);
          notifications.show({
            message: `${asset.name} deleted`,
            color: "green",
          });
        } catch (err) {
          notifications.show({
            title: "Couldn't delete",
            message: err.message,
            color: "red",
          });
        }
      },
    });
  }

  function getSellerName(sellerId) {
    return sellers.find((s) => s.id === sellerId)?.name ?? "Unknown seller";
  }

  if (assetsLoading || sellersLoading) return <Loader />;

  if (assetsError || sellersError) {
    return (
      <Text c="red">Couldn't load data: {assetsError || sellersError}</Text>
    );
  }

  if (sellers.length === 0) {
    return (
      <div>
        <Title order={2} mb="md">
          Assets
        </Title>
        <Text>
          Add a seller first on the <Link to="/sellers">Sellers page</Link>.
        </Text>
      </div>
    );
  }

  return (
    <div>
      <Group justify="space-between" mb="md">
        <Title order={2}>Assets</Title>
        <Button onClick={openForm}>Add asset</Button>
      </Group>

      <Modal
        opened={showForm}
        onClose={() => setShowForm(false)}
        title={editingId ? "Edit asset" : "New asset"}
        centered
      >
        <form onSubmit={handleSubmit}>
          <Stack>
            <TextInput
              label="Item name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <Select
              label="Seller"
              placeholder="Select seller"
              data={sellers.map((s) => ({ value: s.id, label: s.name }))}
              value={form.sellerId || null}
              onChange={(value) => setField("sellerId", value ?? "")}
              searchable
              required
            />
            <DatePickerInput
              label="Purchase date"
              valueFormat="DD/MM/YYYY"
              value={form.purchaseDate || null}
              onChange={(value) => setField("purchaseDate", value ?? "")}
              required
            />
            <NumberInput
              label="Warranty (months)"
              min={0}
              allowDecimal={false}
              value={form.warrantyMonths}
              onChange={(value) => setField("warrantyMonths", value)}
            />
            <NumberInput
              label="Price"
              prefix="€"
              min={0}
              decimalScale={2}
              value={form.price}
              onChange={(value) => setField("price", value)}
            />
            <TextInput
              label="Serial no."
              name="serialNumber"
              value={form.serialNumber}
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

      {assets.length === 0 && <Text c="dimmed">No assets yet.</Text>}

      {assets.length > 0 && (
        <>
          <Stack hiddenFrom="sm">
            {assets.map((asset) => (
              <AssetCard
                key={asset.id}
                asset={asset}
                sellerName={getSellerName(asset.sellerId)}
                onEdit={() => openEdit(asset)}
                onDelete={() => handleDelete(asset)}
              />
            ))}
          </Stack>

          <Table.ScrollContainer minWidth={800} visibleFrom="sm">
            <Table striped highlightOnHover withTableBorder>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Name</Table.Th>
                  <Table.Th>Seller</Table.Th>
                  <Table.Th>Purchased</Table.Th>
                  <Table.Th>Warranty until</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th>Price</Table.Th>
                  <Table.Th>Serial no.</Table.Th>
                  <Table.Th>Actions</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {assets.map((asset) => {
                  const end = getWarrantyEnd(asset);
                  const status = getWarrantyStatus(end);
                  return (
                    <Table.Tr key={asset.id}>
                      <Table.Td>{asset.name}</Table.Td>
                      <Table.Td>{getSellerName(asset.sellerId)}</Table.Td>
                      <Table.Td>{formatDate(asset.purchaseDate)}</Table.Td>
                      <Table.Td>{formatDate(end)}</Table.Td>
                      <Table.Td>
                        <Badge color={status.color} variant="light">
                          {status.label}
                        </Badge>
                      </Table.Td>
                      <Table.Td>
                        {asset.price != null
                          ? `€${Number(asset.price).toFixed(2)}`
                          : ""}
                      </Table.Td>
                      <Table.Td>{asset.serialNumber}</Table.Td>
                      <Table.Td>
                        <Group gap="xs">
                          <Button
                            size="xs"
                            variant="light"
                            onClick={() => openEdit(asset)}
                          >
                            Edit
                          </Button>
                          <Button
                            size="xs"
                            variant="light"
                            color="red"
                            onClick={() => handleDelete(asset)}
                          >
                            Delete
                          </Button>
                        </Group>
                      </Table.Td>
                    </Table.Tr>
                  );
                })}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        </>
      )}
    </div>
  );
}
