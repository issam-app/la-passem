"use client";

import classes from "./page.module.css"
import {Button, Center, Container, Text} from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";
import Image from "next/image";
import {IdentificationBadge} from "@phosphor-icons/react";

export default function Page() {
    return <Container pt={"xl"} fluid className={classes.container}>
        <MultilingualCustom
            titleOc={"Aderir"}
            titleFr={"Adhérer"}
            renderFunc={function (lang) {
                if (lang == "oc") {
                    return (<>
                        <Text size={"xl"} ta={"start"}>
                            L&apos;associacion Ligams Tarn a per tòca d&apos;organizar la corsa relai per la lenga
                            occitana La
                            Passem dins Tarn. Aquesta es ja organizada cada dos ans en Gasconha. S&apos;agís d&apos;una
                            corsa o de
                            las personas se relèvan 24h/24 en se transmetent lo ligam ( lo ligam) coma nos transmetèm
                            una lenga. Los quilomètres son venduts per tal de recoltar de fonzes que finançaràn de
                            projèctes ligats a la transmission de la lenga occitana.
                        </Text>
                        <Center w={"100%"}>
                            <Button component={"a"}
                                    href={"https://www.helloasso.com/associations/ligams-tarn/boutiques/aderir-e-crompar-un-camiset"}
                                    target={"_blank"} size={"xl"}
                                    leftSection={<IdentificationBadge size={30}/>}
                                    variant={"light"}>
                                Aderir
                            </Button>
                        </Center>
                        <Center w={"100%"}>
                            <Image src={"/adherer.png"} alt={"Adhérer"} width={1876} height={1372} style={{
                                maxWidth: "400px",
                                height: "auto",
                            }}/>
                        </Center>
                    </>);
                }

                return (<>
                    <Text size={"xl"} ta={"start"}>
                        L&apos;association Ligams Tarn a pour but d&apos;organiser la course relais pour la langue
                        occitane La Passem dans le Tarn. Celle-ci est déjà organisée tous les deux ans en Gascogne. Il
                        s&apos;agit d&apos;une course ou des personnes se relaient 24h/24 en se transmettant le ligam (
                        le lien)
                        comme on se transmet une langue. Les kilomètres sont vendus afin de récolter des fonds qui
                        financeront des projets liés à la transmission de la langue occitane.
                    </Text>
                    <Center w={"100%"}>
                        <Button component={"a"}
                                href={"https://www.helloasso.com/associations/ligams-tarn/boutiques/aderir-e-crompar-un-camiset"}
                                target={"_blank"} size={"xl"}
                                leftSection={<IdentificationBadge size={30}/>}
                                variant={"light"}>
                            Adhérer
                        </Button>
                    </Center>
                    <Center w={"100%"}>
                        <Image src={"/adherer.png"} alt={"Adhérer"} width={1876} height={1372} style={{
                            maxWidth: "400px",
                            height: "auto",
                        }}/>
                    </Center>
                </>);
            }}
        />
    </Container>
}