import { Card, Group, Text, Button } from "@mantine/core";

export default function SellerCard({ seller, canDelete, onEdit, onDelete }) {
  return (
    <Card withBorder radius="md" padding="sm">
      <Group justify="space-between" wrap="nowrap">
        <div style={{ minWidth: 0 }}>
          <Text fw={600} truncate>
            {seller.name}
          </Text>
          {seller.website && (
            <Text size="sm" c="dimmed" truncate>
              {seller.website}
            </Text>
          )}
        </div>
        <Group gap="xs" wrap="nowrap">
          <Button size="xs" variant="light" onClick={onEdit}>
            Edit
          </Button>
          <Button
            size="xs"
            variant="light"
            color="red"
            onClick={onDelete}
            disabled={!canDelete}
          >
            Delete
          </Button>
        </Group>
      </Group>
    </Card>
  );
}