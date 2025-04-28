"use client";

import classes from "./page.module.css"
import { Button, Center, Container, Text } from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";
import Image from "next/image";
import { IdentificationBadge } from "@phosphor-icons/react";

export default function Page() {
    return <Container pt={"xl"} fluid className={classes.container}>
        <MultilingualCustom
            titleOc={"Correr La Passem Tarn 23-24 de mai de 2025"}
            titleFr={"Courir La Passem Tarn 23-24 Mai 2025"}
            renderFunc={function (lang) {
                if (lang == "oc") {
                    return (<>
                        <Text size={"xl"} ta={"start"}>
                        La corsa La Passem traversarà Tarn los 23 e 24 de mai de 2025. Per nos ajudar a organizar mercé d&apos;indicar que volètz corrir dins aquel formulari.
                        </Text>
                        <Center w={"100%"}>
                            <Button component={"a"}
                                href={"https://docs.google.com/forms/d/e/1FAIpQLSe9TgBAIpkSt7NbDD46fu-PyfasiEh1EHFWhwEDutOaAiINgA/viewform"}
                                target={"_blank"} size={"xl"}
                                leftSection={<IdentificationBadge size={30} />}
                                variant={"light"}>
                                Emplenar lo formulari
                            </Button>
                        </Center>
                        <Center w={"100%"}>
                            <Image src={"/benevol.png"} alt={"Venir benevòl"} width={1876} height={1372} style={{
                                maxWidth: "400px",
                                height: "auto",
                            }} />
                        </Center>
                    </>);
                }

                return (<>
                    <Text size={"xl"} ta={"start"}>
                        La course La Passem traversera le Tarn les 23 et 24 mai 2025. Pour nous aider à organiser merci d&apos;indiquer que vous voulez corrir dans ce formulaire.
                    </Text>
                    <Center w={"100%"}>
                        <Button component={"a"}
                            href={"https://docs.google.com/forms/d/e/1FAIpQLSe9TgBAIpkSt7NbDD46fu-PyfasiEh1EHFWhwEDutOaAiINgA/viewform"}
                            target={"_blank"} size={"xl"}
                            leftSection={<IdentificationBadge size={30} />}
                            variant={"light"}>
                            Remplir le formulaire
                        </Button>
                    </Center>
                    <Center w={"100%"}>
                        <Image src={"/benevol.png"} alt={"Devenir Bénévole"} width={1876} height={1372} style={{
                            maxWidth: "400px",
                            height: "auto",
                        }} />
                    </Center>
                </>);
            }}
        />
    </Container>
}