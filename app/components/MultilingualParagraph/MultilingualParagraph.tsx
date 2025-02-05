"use client";

import classes from "./MultilingualParagraph.module.css"
import {Flex, Stack, TypographyStylesProvider} from "@mantine/core";
import {LanguageSwitcherButton} from "@/app/components/LanguageSwitcherButton/LanguageSwitcherButton";
import {useEffect, useState} from "react";

interface MultilingualParagraphProps {
    oc: {
        title: string;
        text: string;
    },
    fr: {
        title: string;
        text: string;
    }
}

export default function MultiLingualParagraph(translations: MultilingualParagraphProps) {
    const [lang, setLang] = useState("oc");
    const [text, setText] = useState(translations.fr);

    useEffect(() => {
        if (lang === "oc") {
            setText(translations.oc);
        } else if (lang === "fr") {
            setText(translations.fr);
        }
    }, [lang, translations]);


    return <Stack gap={"xs"}>
        <Flex align={"center"} justify={{base: "center", sm: "start"}} wrap={"wrap"} gap={"xs"}
              direction={{base: "column", sm: "row"}}
              className={classes.textContent}>
            <TypographyStylesProvider className={classes.title}>
                <div dangerouslySetInnerHTML={{__html: text.title}}/>
            </TypographyStylesProvider>
            <LanguageSwitcherButton onLanguageChangeAction={setLang}/>
        </Flex>
        <TypographyStylesProvider className={classes.text}>
            <div dangerouslySetInnerHTML={{__html: text.text}}/>
        </TypographyStylesProvider>
    </Stack>
}