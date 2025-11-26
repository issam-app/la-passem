"use client";

import classes from "./page.module.css"
import {Button, Card, Container, Flex, Image, Stack, Text, Center} from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";

export default function Page() {
    let title: string="";
    return <Container pt={"xl"} fluid className={classes.container}>
        <MultilingualCustom
            titleOc={"La botiga"}
            titleFr={"La boutique"}
            renderFunc={function (lang) {
                if (lang == "oc") {
                    } else {
                    }       

                return (<>
                    <Text size={"xl"} ta={"start"} children ={title}>
                    </Text>
                    <Center w={"100%"}>
                        <Image src={"/botiga.jpg"} alt={"Courrir"} width={1876} height={1372} style={{
                            maxWidth: "800px",
                            height: "auto",
                        }} />
                    </Center>
                </>);
            }}
        />
    </Container>
}