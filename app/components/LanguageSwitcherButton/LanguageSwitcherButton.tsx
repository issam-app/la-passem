"use client";

import {useEffect, useState} from 'react';
import {Button, Flex, Group, Image, Menu, Text, UnstyledButton} from '@mantine/core';
import classes from './LanguageSwitcherButton.module.css';
import {CaretDown} from "@phosphor-icons/react";

const data = [
    {label: 'OC', image: "/Flag_of_Occitania.svg", labelLong: "Occitan"},
    {label: 'FR', image: "/Flag_of_France.svg", labelLong: "Français"},
];

interface LanguageSwitcherButtonProps {
    onLanguageChangeAction: (language: string) => void;
}

export function LanguageSwitcherButton({onLanguageChangeAction}: LanguageSwitcherButtonProps) {
    const [opened, setOpened] = useState(false);
    const [selected, setSelected] = useState(data[0]);

    useEffect(() => {
        onLanguageChangeAction(selected.label.toLowerCase());
    }, [onLanguageChangeAction, selected]);

    const items = data.map((item) => (
        <Menu.Item
            leftSection={<Image className={classes.flag} src={item.image} width={18} height={18} alt={"Drapeau"}/>}
            onClick={() => setSelected(item)}
            key={item.label}
        >
            {item.labelLong}
        </Menu.Item>
    ));

    return (
        <Menu
            onOpen={() => setOpened(true)}
            onClose={() => setOpened(false)}
            radius="md"
            width="target"
            withinPortal
        >
            <Menu.Target>
                <UnstyledButton className={classes.control} data-expanded={opened || undefined}>
                    <Group gap="xs">
                        <Image className={classes.flag} src={selected.image} width={22} height={22} alt={"Drapeau"}/>
                        <Text className={classes.label}>{selected.labelLong}</Text>
                    </Group>
                    <CaretDown size={16} className={classes.icon}/>
                </UnstyledButton>
            </Menu.Target>
            <Menu.Dropdown>{items}</Menu.Dropdown>
        </Menu>
    );
}