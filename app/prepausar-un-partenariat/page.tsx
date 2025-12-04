"use client";

import classes from "./page.module.css"
import { Button, Center, Container, Text} from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";
import Image from "next/image";
import {Envelope} from "@phosphor-icons/react";


export default function Page() {
    let title: string= "";
    let buttontxt: string= "";
    return <Container pt={"xl"} fluid className={classes.container}>
        <MultilingualCustom
            titleOc={"Partenariat 2027"}
            titleFr={"Partenariat 2027"}
            renderFunc={function (lang) {
                if (lang == "oc") {
                    title= "la Passem Tarn es obèrta a las associacions amb las entrepresas e los cònsols màgers per promòure amassa la lenga occitana e dinamizar nòstre territòri !";
                    buttontxt= "Contactatz-nos!";
                } else {
                    title= "La Passem Tarn est ouverte aux partenariats avec les entreprises et les maires pour promouvoir ensemble la langue occitane et dynamiser notre territoire !";
                    buttontxt= "Contactez nous!";
                }

                return (<>
                    <Text size={"xl"} ta={"start"}>
                        {title}
                    </Text>
                    <Center w={"100%"}>
                        <Button component={"a"} size={"lg"} href={"/contacts"} leftSection={<Envelope size={30}/>} variant={"light"}>
                                {buttontxt}
                        </Button>
                    </Center>
                    <Center w={"100%"}>
                        <Image src={"/partenariat.jpg"} alt={"Courrir"} width={1876} height={1372} style={{
                            maxWidth: "800px",
                            height: "auto",
                        }} />
                    </Center> 
                </>);
            }}
        />
    </Container>
}
