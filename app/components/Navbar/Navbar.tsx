"use client";

import classes from "./Navbar.module.css";

import {
    AddressBookTabs,
    HandCoins,
    Handshake,
    Heart,
    IdentificationBadge,
    List,
    MapTrifold,
    MaskHappy,
    PersonSimpleRun,
    ProjectorScreenChart,
    FileDoc,
    Question,
    SealCheck,
    Signature,
    SneakerMove,
    TShirt,
    Newspaper,
    VideoCamera,
    UsersThree,
    UsersFour,
    MusicNote
} from "@phosphor-icons/react";
import {ActionIcon, Group, Modal, NavLink} from "@mantine/core";

import NavbarItem from "../NavbarItem/NavbarItem";
import {useDisclosure} from "@mantine/hooks";
import {usePathname} from "next/navigation";

const items = [
    {
        href: "/",
        title: "La Passem!",
        icon: <Question size={24}/>,
    },
    {
        href: "#1",
        title: "Participar",
        icon: <PersonSimpleRun size={24}/>,
        children: [
           
            {
                href: "/correr",
                title: "Córrer / Courir",
                icon: <SneakerMove size={24}/>,
            },
            {
                href: "/prepausar-un-projecte",
                title: "Prepausar una animacion",
                icon: <ProjectorScreenChart size={24}/>,
            },
        ],
    },
    {
        href: "#2",
        title: "Sostenètz-nos",
        icon: <Heart size={24}/>,
        children: [
            {
                href: "/aderir",
                title: "Aderir / Adhérer",
                icon: <IdentificationBadge size={24}/>,
            },
            {
                href: "/far-un-don",
                title: "Far un don",
                icon: <HandCoins size={24}/>,
            },
            {
                href: "/venir-benevol",
                title: "Venir benevòl",
                icon: <UsersThree size={24}/>,
            },
            {
                href: "/prepausar-un-partenariat",
                title: "Prepausar un partenariat",
                icon: <Signature size={24}/>,
            },
            {
                href: "/rejonhetz-las-nostras-equipas",
                title: "Rejonhètz las nòstras equipas",
                icon: <SealCheck size={24}/>,
            },
        ],
    },
    {
        href: "/los-partenaris",
        title: "Los partenaris",
        icon: <Handshake size={24}/>,
    },
    {
        href: "/la-botiga",
        title: "La botiga",
        icon: <TShirt size={24}/>,
    },
    {
        href: "#3",
        title: "Edicion 2025",
        icon: <MusicNote size={24}/>,
        children: [
            {
                href: "/bilanc-2025",
                title: "Bilanç 2025",
                icon: <FileDoc size={24}/>,
            },
            {
                href: "/ApelAProjectes",
                title: "Apèl a projèctes 2026",
                icon: <UsersFour size={24}/>,
            },
            {
                href: "/AG",
                title: "Compte-rendut AG",
                icon: <FileDoc size={24}/>,
            },
            {
                href: "/la-carta",
                title: "La carta",
                icon: <MapTrifold size={24}/>,
            },
            {
                href: "/animacions",
                title: "Programa de las animacions",
                icon: <MaskHappy size={24}/>,
            },      
            {
                href: "/Cancons",
                title: "Cançons",
                icon: <MusicNote size={24}/>,
            },
            {
                href: "/medias",
                title: "Mèdias",
                icon: <Newspaper size={24} alt=""/>,
            },
            {
                href: "/videos",
                title: "Videos",
                icon: <VideoCamera size={24} alt=""/>,
            },
        ],
    },
    {
        href: "/contacts",
        title: "Contacts",
        icon: <AddressBookTabs size={24}/>,
    },
];

export default function Navbar() {
    const [opened, {open, close}] = useDisclosure(false);
    const path = usePathname();

    return (
        <>
            <Group component="nav" className={classes.navbar}>
                {items.map((item) => (
                    <NavbarItem key={item.title} {...item} visibleFrom="sm"/>
                ))}
                <ActionIcon hiddenFrom="sm" variant="subtle" onClick={open}>
                    <List size={24}/>
                </ActionIcon>
            </Group>
            <Modal
                opened={opened}
                withCloseButton
                onClose={close}
                fullScreen
                radius={0}
                zIndex={1001}
                transitionProps={{transition: "fade", duration: 200}}
            >
                {items.map((item) => (
                    <NavLink
                        href={item.href}
                        active={path === item.href}
                        key={item.title}
                        label={item.title}
                        leftSection={item.icon}
                        childrenOffset={28}
                    >
                        {item.children?.map((child) => (
                            <NavLink
                                active={path === child.href}
                                color="blue"
                                href={child.href}
                                key={child.title}
                                label={child.title}
                                leftSection={child.icon}
                                childrenOffset={28}
                            />
                        ))}
                    </NavLink>
                ))}
            </Modal>
        </>
    );
}
