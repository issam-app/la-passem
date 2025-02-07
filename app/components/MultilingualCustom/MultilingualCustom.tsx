"use client";

import classes from "./MultilingualCustom.module.css"
import {Flex, Stack, Title} from "@mantine/core";
import {LanguageSwitcherButton} from "@/app/components/LanguageSwitcherButton/LanguageSwitcherButton";
import {JSX, useState} from "react";

interface MultilingualParagraphProps {
    titleOc: string;
    titleFr: string;
    // Fonction qui prends en parametre la langue et retourne le composants
    renderFunc: (lang: string) => JSX.Element;
}

export default function MultilingualCustom({titleOc, titleFr, renderFunc}: MultilingualParagraphProps) {
    const [lang, setLang] = useState("oc");


    return <Stack gap={"xl"} align={"center"}>
        <Flex align={"center"} justify={{base: "center", sm: "start"}} gap={"xs"}
              direction={{base: "column", sm: "row"}}
              className={classes.textContent}>
            <Title order={1}
                   style={{fontFamily: "var(--font-walter-turncoat)"}}>{lang === "oc" ? titleOc : titleFr}</Title>
            <LanguageSwitcherButton onLanguageChangeAction={setLang}/>
        </Flex>
        {renderFunc(lang)}
    </Stack>
}