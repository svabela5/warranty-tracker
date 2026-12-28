import { Card, Group, Text, Badge, Button, SimpleGrid } from "@mantine/core";
import { formatDate } from "../utils/dates";
import { getWarrantyEnd, getWarrantyStatus } from "../utils/warranty";

function Field({ label, value }) {
  return (
    <div>
      <Text size="xs" c="dimmed">
        {label}
      </Text>
      <Text size="sm">{value || "-"}</Text>
    </div>
  );
}

export default function AssetCard({ asset, sellerName, onEdit, onDelete }) {
  const end = getWarrantyEnd(asset);
  const status = getWarrantyStatus(end);

  return (
    <Card withBorder radius="md" padding="sm">
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <div>
          <Text fw={600}>{asset.name}</Text>
          <Text size="sm" c="dimmed">
            {sellerName}
          </Text>
        </div>
        <Badge color={status.color} variant="light">
          {status.label}
        </Badge>
      </Group>

      <SimpleGrid cols={2} spacing="xs" mt="sm">
        <Field label="Purchased" value={formatDate(asset.purchaseDate)} />
        <Field label="Warranty until" value={end ? formatDate(end) : null} />
        <Field
          label="Price"
          value={asset.price != null ? `€${Number(asset.price).toFixed(2)}` : null}
        />
        <Field label="Serial no." value={asset.serialNumber} />
      </SimpleGrid>

      <Group gap="xs" mt="sm" justify="flex-end">
        <Button size="xs" variant="light" onClick={onEdit}>
          Edit
        </Button>
        <Button size="xs" variant="light" color="red" onClick={onDelete}>
          Delete
        </Button>
      </Group>
    </Card>
  );
}