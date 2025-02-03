"use client";
import classes from "./Navbar.module.css";

import {
  AddressBookTabs,
  HandCoins,
  Handshake,
  Heart,
  IdentificationBadge,
  ImageBroken,
  List,
  MapTrifold,
  MaskHappy,
  Path,
  PersonSimpleRun,
  ProjectorScreenChart,
  Question,
  SealCheck,
  Signature,
  SneakerMove,
  TShirt,
} from "@phosphor-icons/react";
import { ActionIcon, Group } from "@mantine/core";

import NavbarItem from "../NavbarItem/NavbarItem";

const items = [
  {
    href: "/",
    title: "La Passem!",
    icon: <Question size={24} />,
  },
  {
    href: "#1",
    title: "Participar",
    icon: <PersonSimpleRun size={24} />,
    children: [
      {
        href: "/la-carta",
        title: "La carta",
        icon: <MapTrifold size={24} />,
      },
      {
        href: "/comprar-km",
        title: "Comprar un km",
        icon: <Path size={24} />,
      },
      {
        href: "/correr",
        title: "Córrer",
        icon: <SneakerMove size={24} />,
      },
      {
        href: "/animacions",
        title: "Animacions",
        icon: <MaskHappy size={24} />,
      },
      {
        href: "/prepausar-un-projecte",
        title: "Prepausar un projècte",
        icon: <ProjectorScreenChart size={24} />,
      },
    ],
  },
  {
    href: "#2",
    title: "Sostenètz-nos",
    icon: <Heart size={24} />,
    children: [
      {
        href: "/aderissetz",
        title: "Aderissètz",
        icon: <IdentificationBadge size={24} />,
      },
      {
        href: "/far-un-don",
        title: "Far un don",
        icon: <HandCoins size={24} />,
      },
      {
        href: "/rejonhetz-las-nostras-equipas",
        title: "Rejonhètz las nòstras equipas",
        icon: <SealCheck size={24} />,
      },
      {
        href: "/prepausar-una-associacion",
        title: "Prepausar una associacion",
        icon: <Signature size={24} />,
      },
    ],
  },
  {
    href: "/los-partenaris",
    title: "Los partenaris",
    icon: <Handshake size={24} />,
  },
  {
    href: "/la-botiga",
    title: "La botiga",
    icon: <TShirt size={24} />,
  },
  {
    href: "/medias",
    title: "Médias",
    icon: <ImageBroken size={24} />,
  },
  {
    href: "/contacts",
    title: "Contacts",
    icon: <AddressBookTabs size={24} />,
  },
];

export default function Navbar() {
  return (
    <Group component="nav" className={classes.navbar}>
      {items.map((item) => (
        <NavbarItem key={item.title} {...item} visibleFrom="sm" />
      ))}
      <ActionIcon hiddenFrom="sm" variant="subtle">
        <List size={24} />
      </ActionIcon>
    </Group>
  );
}
