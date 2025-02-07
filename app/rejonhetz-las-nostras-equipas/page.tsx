"use client";

import classes from "./page.module.css"
import {Button, Center, Container, Text, Title} from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";
import Image from "next/image";
import {Envelope} from "@phosphor-icons/react";

export default function Page() {

    return <Container pt={"xl"} fluid className={classes.container}>
        <MultilingualCustom
            titleOc={"Rejonhetz las nostras equipas"}
            titleFr={"Rejoignez nos équipes"}
            renderFunc={function (lang) {
                if (lang == "oc") {
                    return (<>
                        <Title order={2} ta={"center"}>
                            Ajudatz-nos a preparar <span style={{fontStyle: "italic"}}>La Passem !</span>
                        </Title>
                        <Text size={"lg"}>Juntatz l’una de las nòstras comissions (Comunicacion, Tecnica,
                            Partenariat,
                            Animacion,
                            Sectors, Apèl a projècte) e participatz a l’organizacion d’un grand eveniment !
                        </Text>
                        <Center w={"100%"}>
                            <Button size={"lg"} leftSection={<Envelope size={30}/>} variant={"light"}>
                                Contactatz-nos !
                            </Button>
                        </Center>
                        <Image src={"/rejoignez-image-oc.png"} alt={"Rejoignez équipes"} width={1876} height={1372}
                               style={{
                                   width: "100%",
                                   height: "auto",
                               }}/>
                    </>);
                }

                return (<>
                    <Title order={2}>
                        Aidez-nous à préparer <span style={{fontStyle: "italic"}}>La Passem !</span>
                    </Title>
                    <Text size={"lg"}>Rejoignez l’une de
                        nos
                        commissions (Communication, Technique, Partenariat, Animation, Secteurs, Appel à projet) et
                        participez à l’organisation d’un événement d’envergure !
                    </Text>
                    <Center w={"100%"}>
                        <Button size={"lg"} leftSection={<Envelope size={30}/>} variant={"light"}>Contactez-nous
                            !</Button>
                    </Center>
                    <Image src={"/rejoignez-image-fr.png"} alt={"Rejoignez équipes"} width={1876} height={1372} style={{
                        width: "100%",
                        height: "auto",
                    }}/>
                </>);
            }}
        />
    </Container>
}