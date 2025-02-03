import classes from "./NavbarItem.module.css";
import { usePathname } from "next/navigation";
import {
  Group,
  MantineBreakpoint,
  Menu,
  Stack,
  Text,
  UnstyledButton,
} from "@mantine/core";
import { CaretDown } from "@phosphor-icons/react";

interface NavbarItemProps {
  href: string;
  title: string;
  icon: React.ReactNode;
  visibleFrom: MantineBreakpoint;
  children?: { href: string; title: string; icon: React.ReactNode }[];
}

export default function NavbarItem({
  href,
  title,
  children,
  icon,
  visibleFrom,
}: NavbarItemProps) {
  const path = usePathname();

  if ((children?.length ?? 0) > 0) {
    return (
      <Menu trigger="hover">
        <Menu.Target>
          <UnstyledButton
            className={classes.navbarItem}
            visibleFrom={visibleFrom}
          >
            {icon}
            <Group>
              <Text>{title}</Text>
              <CaretDown size={10} />
            </Group>
          </UnstyledButton>
        </Menu.Target>
        <Menu.Dropdown className={classes.dropdown}>
          <Stack>
            {children?.map((child) => (
              <UnstyledButton
                key={child.title}
                component="a"
                href={child.href}
                className={classes.navbarItem}
              >
                {child.icon}
                <Text className={classes.itemTitle}>{child.title}</Text>
              </UnstyledButton>
            ))}
          </Stack>
        </Menu.Dropdown>
      </Menu>
    );
  }

  return (
    <UnstyledButton
      visibleFrom={visibleFrom}
      component="a"
      href={href}
      className={classes.navbarItem}
      data-active={path === href}
    >
      {icon}
      <Text className={classes.itemTitle}>{title}</Text>
    </UnstyledButton>
  );
}
