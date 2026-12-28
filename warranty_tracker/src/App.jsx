import { Routes, Route, Navigate, NavLink, useLocation } from "react-router";
import {
  AppShell,
  Group,
  Title,
  Button,
  Container,
  ActionIcon,
  Burger,
  Stack,
  useMantineColorScheme,
  useComputedColorScheme,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import SellersPage from "./pages/SellersPage";
import AssetsPage from "./pages/AssetsPage";

const navItems = [
  { to: "/assets", label: "Assets" },
  { to: "/sellers", label: "Sellers" },
];

export default function App() {
  const { pathname } = useLocation();
  const [menuOpened, { toggle: toggleMenu, close: closeMenu }] = useDisclosure();
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme("light");

  function toggleColorScheme() {
    setColorScheme(computedColorScheme === "dark" ? "light" : "dark");
  }

  return (
    <AppShell
      header={{ height: 56 }}
      navbar={{
        width: 220,
        breakpoint: "sm",
        collapsed: { mobile: !menuOpened, desktop: true },
      }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between" wrap="nowrap">
          <Group gap="sm" wrap="nowrap">
            <Burger
              opened={menuOpened}
              onClick={toggleMenu}
              hiddenFrom="sm"
              size="sm"
              aria-label="Toggle navigation"
            />
            <Title order={4}>Warranty Tracker</Title>
          </Group>

          <Group gap="xs" wrap="nowrap">
            <Group gap="xs" visibleFrom="sm">
              {navItems.map((item) => (
                <Button
                  key={item.to}
                  component={NavLink}
                  to={item.to}
                  variant={pathname === item.to ? "filled" : "subtle"}
                >
                  {item.label}
                </Button>
              ))}
            </Group>
            <ActionIcon
              variant="default"
              size="lg"
              onClick={toggleColorScheme}
              aria-label="Toggle dark mode"
            >
              {computedColorScheme === "dark" ? "☀️" : "🌙"}
            </ActionIcon>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <Stack gap="xs">
          {navItems.map((item) => (
            <Button
              key={item.to}
              component={NavLink}
              to={item.to}
              onClick={closeMenu}
              variant={pathname === item.to ? "filled" : "subtle"}
              justify="flex-start"
              fullWidth
            >
              {item.label}
            </Button>
          ))}
        </Stack>
      </AppShell.Navbar>

      <AppShell.Main>
        <Container size="lg" px={0}>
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