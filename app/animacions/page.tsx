"use client";

import classes from "./page.module.css"
import { Button, Center, Container, Text } from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";
import Image from "next/image";
import { IdentificationBadge } from "@phosphor-icons/react";

export default function Page() {
    
    return <Container pt={"xl"} fluid className={classes.container}>
    <Text size={"xl"} ta={"start"}>
    
    </Text>
    
    <Center w={"100%"}>
        <Image src={"/animation/animation_0.jpg"} alt={"Devenir Bénévole"} width={1876} height={1372} style={{
            maxWidth: "1200px",
            height: "auto",
        }} />
    </Center>    <Center w={"100%"}>
        <Image src={"/animation/animation_1.jpg"} alt={"Devenir Bénévole"} width={1876} height={1372} style={{
            maxWidth: "1200px",
            height: "auto",
        }} />
    </Center>    
    <Center w={"100%"}>
        <Image src={"/animation/animation_2.jpg"} alt={"Devenir Bénévole"} width={1876} height={1372} style={{
            maxWidth: "1200px",
            height: "auto",
        }} />
    </Center>

    
    
    </Container>
}

