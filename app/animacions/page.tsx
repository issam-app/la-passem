"use client";

import classes from "./page.module.css"
import { Center, Container, Text } from "@mantine/core";
import Image from "next/image"

export default function Page() {
    
    return <Container pt={"xl"} fluid className={classes.container}>
    <Text size={"xl"} ta={"start"}>
    
    </Text>
   
    <Center w={"100%"}>
        <Image src={"/animation/animation_1.jpg"} alt={""} width={1876} height={1372} style={{
            maxWidth: "1200px",
            height: "auto",
        }} />
    </Center>    
    <Center w={"100%"}>
        <Image src={"/animation/animation_2.jpg"} alt={""} width={1876} height={1372} style={{
            maxWidth: "1200px",
            height: "auto",
        }} />
    </Center>
    <Center w={"100%"}>
        <Image src={"/animation/animation_3.jpg"} alt={""} width={1876} height={1372} style={{
            maxWidth: "1200px",
            height: "auto",
        }} />
    </Center>
    <Center w={"100%"}>
        <Image src={"/animation/animation_4.jpg"} alt={""} width={1876} height={1372} style={{
            maxWidth: "1200px",
            height: "auto",
        }} />
    </Center>
    

    
    
    </Container>
}

