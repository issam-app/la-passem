"use client";

import { ActionIcon, Anchor, Group } from "@mantine/core";
import classes from "./Footer.module.css";
import Image from "next/image";
import { FacebookLogo, InstagramLogo, YoutubeLogo } from "@phosphor-icons/react";

const links = [{ link: "#", label: "Mentions Légales" }];

export function Footer() {
  const items = links.map((link) => (
    <Anchor
      c="blue.8"
      key={link.label}
      href={link.link}
      lh={1}
      onClick={(event) => event.preventDefault()}
      size="lg"
    >
      {link.label}
    </Anchor>
  ));

  return (
    <div className={classes.inner}>
      <Image
        alt="logo la passem"
        src={"/la-passem-logo.png"}
        width={150}
        height={100}
        objectFit={"cover"}
      />

      <Group gap="xs" justify="flex-end" wrap="nowrap">
        <ActionIcon
          component="a"
          href="https://www.facebook.com/groups/1588230955276025/?locale=fr_FR"
          target="_blank"
          size="lg"
          color={"blue"}
          variant="filled"
          radius="xl"
        >
          <FacebookLogo size={18} />
        </ActionIcon>
        <ActionIcon
          component="a"
          href="https://www.instagram.com/lapassemtarn/"
          target="_blank"
          size="lg"
          color="pink"
          variant="filled"
          radius="xl"
        >
          <InstagramLogo size={18} />
        </ActionIcon>
        <ActionIcon
          component="a"
          href="https://www.youtube.com/@LaPassemTarn"
          target="_blank"
          size="lg"
          color="red"
          variant="filled"
          radius="xl">
          <YoutubeLogo size={18} />
        </ActionIcon>
      </Group>

      <Group className={classes.links}>{items}</Group>
    </div>
  );
}
