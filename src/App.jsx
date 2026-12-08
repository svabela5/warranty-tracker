import { Routes, Route, Navigate, NavLink, useLocation } from "react-router";
import { AppShell, Group, Title, Button, Container } from "@mantine/core";
import SellersPage from "./pages/SellersPage";
import AssetsPage from "./pages/AssetsPage";
import "./App.css";

export default function App() {
  const { pathname } = useLocation();

  return (
    <AppShell header={{ height: 60 }} padding="md">
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Title order={3}>Warranty Tracker</Title>
          <Group gap="xs">
            <Button
              component={NavLink}
              to="/assets"
              variant={pathname === "/assets" ? "filled" : "subtle"}
            >
              Assets
            </Button>
            <Button
              component={NavLink}
              to="/sellers"
              variant={pathname === "/sellers" ? "filled" : "subtle"}
            >
              Sellers
            </Button>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Main>
        <Container size="lg">
          <Routes>
            <Route path="/" element={<Navigate to="/assets" replace />} />
            <Route path="/assets" element={<AssetsPage />} />
            <Route path="/sellers" element={<SellersPage />} />
          </Routes>
        </Container>
      </AppShell.Main>
    </AppShell>
  );
}