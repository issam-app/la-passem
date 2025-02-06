"use client";

import classes from './LanguageSwitcherButton.module.css';
import {useEffect, useState} from 'react';
import {Center, Image, SegmentedControl} from '@mantine/core';

const data = [
    {label: 'OC', image: "/Flag_of_Occitania.svg", labelLong: "Occitan"},
    {label: 'FR', image: "/Flag_of_France.svg", labelLong: "Français"},
];

interface LanguageSwitcherButtonProps {
    onLanguageChangeAction: (language: string) => void;
}

export function LanguageSwitcherButton({onLanguageChangeAction}: LanguageSwitcherButtonProps) {
    // const [opened, setOpened] = useState(false);
    const [selected, setSelected] = useState("oc");

    useEffect(() => {
        onLanguageChangeAction(selected);
    }, [onLanguageChangeAction, selected]);

    return <SegmentedControl
        onChange={(value) => {
            setSelected(value)
        }}
        data={[
            {
                value: 'oc',
                label: (
                    <Center style={{gap: 10}}>
                        <Image className={classes.flag} src={"/Flag_of_Occitania.svg"} width={22} height={22}
                               alt={"Drapeau"}/>
                        <span>Occitan</span>
                    </Center>
                ),
            },
            {
                value: 'fr',
                label: (
                    <Center style={{gap: 10}}>
                        <Image className={classes.flag} src={"/Flag_of_France.svg"} width={22} height={22}
                               alt={"Drapeau"}/>
                        <span>Français</span>
                    </Center>
                ),
            },
        ]}
    />;
}