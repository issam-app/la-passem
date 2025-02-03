import { Flex } from "@mantine/core";
import { Welcome } from "./components/Welcome/Welcome";
import { ColorSchemeToggle } from "./components/ColorSchemeToggle/ColorSchemeToggle";

export default function Home() {
  return (
    <Flex direction="column">
      <Welcome />
      <Welcome />
      <Welcome />
      <Welcome />
      <Welcome />
      <Welcome />
      <ColorSchemeToggle />
    </Flex>
  );
}
