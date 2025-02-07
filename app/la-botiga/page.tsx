"use client";

import classes from "./page.module.css"
import {Button, Card, Center, Container, Flex, Image, Stack, Text} from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";

export default function Page() {
    return <Container pt={"xl"} fluid className={classes.container}>
        <MultilingualCustom
            titleOc={"La botiga"}
            titleFr={"La boutique"}
            renderFunc={function (lang) {
                if (lang == "oc") {
                    return (<Stack gap="lg" align="center" w={"100%"}>
                            <Text size={"lg"} ta={"center"}>
                                <Text span fw={"bold"}>Mefi !</Text> Pas de mandadis postal. Son a recuperar dins Tarn (
                                Contactatz-nos per una autra vila)
                            </Text>
                            <Text size={"lg"}>
                                Vilas disponiblas : Castres, Albi, Saint-Sulpice, Lavaur, Gaillac, Lisle-Sur-Tarn,
                                Castelnau de
                                Montmirail, Cordes sur ciel
                            </Text>
                            <Center w={"100%"}>
                                <Flex wrap={"wrap"} justify={"center"} align={"center"} gap={"lg"}>
                                    <Card shadow="sm" padding="lg" radius="md" withBorder maw={400}>
                                        <Card.Section>
                                            <Image
                                                src="https://cdn.helloasso.com/img/photos/items/shops/croppedimage-5d312abfe9664549a471c5f597645ced.png"
                                                height={160}
                                                fit={"contain"}
                                                alt="Camiset"
                                            />
                                        </Card.Section>

                                        <Text fw={"bold"} size={"xl"}>Camiset</Text>

                                        <Text size="lg">
                                            Camiset La Passem visual crotz occitana davant sul pitre
                                        </Text>
                                        <Text size={"sm"} c={"dimmed"}>
                                            ATENCION ! pas d&apos;envia postal, los camisòts poiràn èsser recuperats
                                            dins las
                                            principalas vilas de passatge de la corsa.
                                        </Text>

                                        <Button component={"a"}
                                                href={"https://www.helloasso.com/associations/ligams-tarn/boutiques/aderir-e-crompar-un-camiset"}
                                                target={"_blank"}
                                                color="blue" fullWidth mt="md" radius="md">
                                            Crompar un camiset
                                        </Button>
                                    </Card>
                                </Flex>
                            </Center>
                        </Stack>
                    );
                }

                return (<Stack gap="lg" align="center" w={"100%"}>
                        <Text size={"lg"} ta={"center"}>
                            <Text span fw={"bold"}>Attention !</Text> Pas d&apos;envoie postal. Ils sont à récupérer
                            dans le
                            Tarn (Nous contacter pour une autre ville)
                        </Text>
                        <Text size={"lg"}>
                            Villes disponibles : Castres, Albi, Saint-Sulpice, Lavaur, Gaillac, Lisle-Sur-Tarn,
                            Castelnau de
                            Montmirail, Cordes sur ciel
                        </Text>
                        {/*<Title order={2}>Articles disponibles :</Title>*/}
                        <Center w={"100%"}>
                            <Flex wrap={"wrap"} justify={"center"} align={"center"} gap={"lg"}>
                                <Card shadow="sm" padding="lg" radius="md" withBorder maw={400}>
                                    <Card.Section>
                                        <Image
                                            src="https://cdn.helloasso.com/img/photos/items/shops/croppedimage-5d312abfe9664549a471c5f597645ced.png"
                                            height={160}
                                            fit={"contain"}
                                            alt="T-Shirt"
                                        />
                                    </Card.Section>

                                    <Text fw={"bold"} size={"xl"}>T-shirt</Text>

                                    <Text size="lg">
                                        T-shirt La Passem visuel croix occitane devant sur la poitrine.
                                    </Text>
                                    <Text size={"sm"} c={"dimmed"}>
                                        ATTENTION ! pas d&apos;envoie postal, les t-shirts pourront être récupérés dans
                                        les
                                        principales
                                        villes de passage de la course.
                                    </Text>

                                    <Button component={"a"}
                                            href={"https://www.helloasso.com/associations/ligams-tarn/boutiques/aderir-e-crompar-un-camiset"}
                                            target={"_blank"} color="blue" fullWidth mt="md" radius="md">
                                        Acheter un T-shirt
                                    </Button>
                                </Card>
                            </Flex>
                        </Center>
                    </Stack>
                );
            }}
        />
    </Container>
}