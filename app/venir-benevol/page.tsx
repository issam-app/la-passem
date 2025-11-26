"use client";

import classes from "./page.module.css"
import { Button, Center, Container, Text } from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";
import Image from "next/image";
import { IdentificationBadge } from "@phosphor-icons/react";

export default function Page() {
    const form: string ="https://docs.google.com/forms/d/e/1FAIpQLScclD5oDCMy3AAlqn8bG6PUai5pGKA4kilAGEPsWN2QRjwtwQ/viewform"
    const img : string ="/"
    let title: string= "";
    return <Container pt={"xl"} fluid className={classes.container}>
        <MultilingualCustom
            titleOc={"Benevolat La Passem Tarn 23-24 de mai de 2025"}
            titleFr={"Benevolat La Passem Tarn 23-24 Mai 2025"}
            renderFunc={function (lang) {
                if (lang == "oc") {
                    title= "La corsa La Passem passarà per Tarn los 23 e 24 de mai de 2025. Per aquò aurem besonh de benevòls amb tota mena de competéncias : assegurar la securitat de la corsa, menar de veïculs, far l&apos;animacion de la corsa en occitan...\nMercés d&apos;emplenar aquel formulari en indicant TOTAS las vòstras competéncias e las vòstras disponibilitats pendent la corsa e tanben abans.";
                } else {
                    title= "La course La Passem traversera le Tarn les 23 et 24 mai 2025. Pour cela nous aurons besoin de bénévoles avec toutes sortes de compétences : assurer la sécurité de la course,  conduire des véhicules, faire l&apos;animation de la course en occitan ...\nMerci de remplir ce formulaire en indiquant TOUTES vos compétences et vos disponibilités pendant la course et aussi avant.n sait vous avez hâte.";
                }

                return (<>
                    <Text size={"xl"} ta={"start"} children ={title}>
                    </Text>
                    <Center w={"100%"}>
                        <Image src={"/benevòls.jpg"} alt={"Courrir"} width={1876} height={1372} style={{
                            maxWidth: "800px",
                            height: "auto",
                        }} />
                    </Center>
                </>);
            }}
        />
    </Container>
}
