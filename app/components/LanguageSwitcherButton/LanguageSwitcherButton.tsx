"use client";

import classes from './LanguageSwitcherButton.module.css';
import {useEffect, useState} from 'react';
import {Center, Image, SegmentedControl} from '@mantine/core';

interface LanguageSwitcherButtonProps {
    onLanguageChangeAction: (language: string) => void;
}

export function LanguageSwitcherButton({onLanguageChangeAction}: LanguageSwitcherButtonProps) {
    const [selected, setSelected] = useState("oc");

    useEffect(() => {
        onLanguageChangeAction(selected);
    }, [onLanguageChangeAction, selected]);

    return <SegmentedControl
        miw={250}
        onChange={(value) => {
            setSelected(value)
        }}
        data={[
            {
                value: 'oc',
                label: (
                    <Center style={{gap: 10}}>
                        <img className={classes.flag} src={"/Flag_of_Occitania.svg"} width={30} height={22}
                             alt={"Drapeau"}/>
                        <span>Occitan</span>
                    </Center>
                ),
            },
            {
                value: 'fr',
                label: (
                    <Center style={{gap: 10}}>
                        <img className={classes.flag} src={"/Flag_of_France.svg"} width={30} height={22}
                             alt={"Drapeau"}/>
                        <span>Français</span>
                    </Center>
                ),
            },
        ]}
    />;
}