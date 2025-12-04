"use client";

import classes from "./page.module.css"
import { Center, Container, Text } from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";
import Image from "next/image";

export default function Page() {
    let title: string = "";
    return <Container pt={"xl"} fluid className={classes.container}>
        <MultilingualCustom
            titleFr={"La Passem Tarn revient en 2027"}
            titleOc={"La Passem Tarn torna en 2027"}
            renderFunc={function (lang) {
                if (lang == "oc") {
                    title = "Se sap avètz prèssa.";
                } else {
                    title = "On sait vous avez hâte.";
                }

                return (<>
                    <Text size={"xl"} ta={"start"}>
                        {title}
                    </Text>
                    <Center w={"100%"}>
                        <Image src={"/correr.jpg"} alt={"Courrir"} width={1876} height={1372} style={{
                            maxWidth: "1400px",
                            height: "auto",
                        }} />
                    </Center>
                </>);
            }}
        />
    </Container>
}