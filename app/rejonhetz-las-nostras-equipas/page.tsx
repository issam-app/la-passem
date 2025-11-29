"use client";

import classes from "./page.module.css"
import {Button, Center, Container, Text, Title} from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";
import Image from "next/image";
import {Envelope} from "@phosphor-icons/react";

export default function Page() {
    let title: string= "";
    let buttontxt: string= "";
    let textePart1: string= "";
    return <Container pt={"xl"} fluid className={classes.container}>
        <MultilingualCustom
            titleOc={"Rejonhetz las nostras equipas"}
            titleFr={"Rejoignez nos équipes"}
            renderFunc={function (lang) {
                if (lang == "oc") {
                        buttontxt= "Contactatz-nos !";
                        title="Ajudatz-nos a preparar"
                        textePart1="Juntatz-vos a una de las nòstras comissions (Comunicacion, Tecnica, Partenariat, Animacion, Sectors, Apèl a projècte) e participatz a l’organizacion d’un grand eveniment !"

                } else {
                        buttontxt= "Contactez-nous !";
                        title="Aidez-nous à préparer"   
                        textePart1="Rejoignez l’une de nos commissions (Communication, Technique, Partenariat, Animation, Secteurs, Appel à projet) et participez à l’organisation d’un événement d’envergure !"
                }

                return (<>
                    <Title order={2} ta={"center"}>
                        {title} <span style={{fontStyle: "italic"}}>La Passem !</span>
                    </Title>
                    <Text size={"lg"}>{textePart1}</Text>
                    <Center w={"100%"}>
                        <Button component={"a"} size={"lg"} href={"/contacts"} leftSection={<Envelope size={30}/>} variant={"light"}>
                                {buttontxt}
                        </Button>
                    </Center>
                    <Image src={"/rejoignez-image-oc.png"} alt={"Rejoignez équipes"} width={1876} height={1372}
                            style={{
                                width: "100%",
                                height: "auto",
                            }}/>
                </>);
            }}
            
        />
    </Container>
}