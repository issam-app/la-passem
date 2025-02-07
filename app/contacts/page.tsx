"use client";

import classes from "./page.module.css"
import {Container, Group, List, Stack, Text} from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";
import {Envelope, MapPin, Phone} from "@phosphor-icons/react";
import Link from "next/link";

export default function Page() {
    return <Container pt={"xl"} fluid className={classes.container}>
        <MultilingualCustom
            titleOc={"Contacts"}
            titleFr={"Contacts"}
            renderFunc={function (lang) {
                if (lang == "oc") {
                    return (
                        <Stack gap={"xl"} maw={"100%"} style={{textWrap: "wrap"}}>
                            <Group align={"center"} gap={"xs"}>
                                <MapPin size={32} style={{color: "var(--mantine-primary-color-5)"}}/>
                                <Text size={"lg"} span fw={600}>Adreça postala : </Text>
                                <Text size={"lg"}>19 rue de la Rive, 81490 Noailhac</Text>
                            </Group>
                            <Group align={"center"} gap={"xs"}>
                                <Phone size={32} style={{color: "var(--mantine-primary-color-5)"}}/>
                                <Text size={"lg"} span fw={600}>Telefòn : </Text>
                                <Link href={"tel:+33634454197"}>
                                    <Text size={"lg"}>06 34 45 41 97</Text>
                                </Link>
                            </Group>
                            <Stack gap={"xs"}>
                                <Group align={"center"} gap={"xs"}>
                                    <Envelope size={32} style={{color: "var(--mantine-primary-color-5)"}}/>
                                    <Text size={"lg"} span fw={600}>Mail Tarn :</Text>
                                    <Link href={"mailto:ligamstarn@gmail.com"}>
                                        <Text size={"lg"}>ligamstarn@gmail.com</Text>
                                    </Link>
                                </Group>
                                <List ml={{base: "xs", sm: "xl"}} spacing={"sm"}>
                                    <List.Item>
                                        <Group gap={"xs"}>
                                            <Text size={"lg"} span fw={600}>Sant Sulpici :</Text>
                                            <Link href={"mailto:ligamsstsulpice@gmail.com"}>
                                                <Text size={"lg"}>ligamsstsulpice@gmail.com</Text>
                                            </Link>
                                        </Group>
                                    </List.Item>
                                    <List.Item>
                                        <Group gap={"xs"}>
                                            <Text size={"lg"} span fw={600}>Rabastens/Confolèuç :</Text>
                                            <Link href={"mailto:ligamsrabastens@gmail.com"}>
                                                <Text size={"lg"}>ligamsrabastens@gmail.com</Text>
                                            </Link>
                                        </Group>
                                    </List.Item>
                                    <List.Item>
                                        <Group gap={"xs"}>
                                            <Text size={"lg"} span fw={600}>La Vaur :</Text>
                                            <Link href={"mailto:ligamslavaur@gmail.com"}>
                                                <Text size={"lg"}>ligamslavaur@gmail.com</Text>
                                            </Link>
                                        </Group>
                                    </List.Item>
                                    <List.Item>
                                        <Group gap={"xs"}>
                                            <Text size={"lg"} span fw={600}>Castras :</Text>
                                            <Link href={"mailto:ligamscastres@gmail.com"}>
                                                <Text size={"lg"}>ligamscastres@gmail.com</Text>
                                            </Link>
                                        </Group>
                                    </List.Item>
                                    <List.Item>
                                        <Group gap={"xs"}>
                                            <Text size={"lg"} span fw={600}>L&apos;Isla d&apos;Albigés :</Text>
                                            <Link href={"mailto:octradou@gmail.com"}>
                                                <Text size={"lg"}>octradou@gmail.com</Text>
                                            </Link>
                                        </Group>
                                    </List.Item>
                                    <List.Item>
                                        <Group gap={"xs"}>
                                            <Text size={"lg"} span fw={600}>Galhac :</Text>
                                            <Link href={"mailto:ligamsgalhac@gmail.com"}>
                                                <Text size={"lg"}>ligamsgalhac@gmail.com</Text>
                                            </Link>
                                        </Group>
                                    </List.Item>
                                    <List.Item>
                                        <Group gap={"xs"}>
                                            <Text size={"lg"} span fw={600}>Castelnòu de Montmiralh :</Text>
                                            <Link href={"mailto:ligamscastelnoudemontmiralh@gmail.com"}>
                                                <Text size={"lg"}>ligamscastelnoudemontmiralh@gmail.com</Text>
                                            </Link>
                                        </Group>
                                    </List.Item>
                                    <List.Item>
                                        <Group gap={"xs"}>
                                            <Text size={"lg"} span fw={600}>Còrdas :</Text>
                                            <Link href={"mailto:ligamscordes@gmail.com"}>
                                                <Text size={"lg"}>ligamscordes@gmail.com</Text>
                                            </Link>
                                        </Group>
                                    </List.Item>
                                    <List.Item>
                                        <Group gap={"xs"}>
                                            <Text size={"lg"} span fw={"600"}>Albi :</Text>
                                            <Link href={"mailto:ligamsalbi@gmail.com"}>
                                                <Text size={"lg"}>ligamsalbi@gmail.com</Text>
                                            </Link>
                                        </Group>
                                    </List.Item>
                                </List>
                            </Stack>
                        </Stack>
                    );
                }

                return (
                    <Stack gap={"xl"} maw={"100%"}>
                        <Group align={"center"} gap={"xs"}>
                            <MapPin size={32} style={{color: "var(--mantine-primary-color-5)"}}/>
                            <Text size={"lg"} span fw={600}>Adresse postale : </Text>
                            <Text size={"lg"}>19 rue de la Rive, 81490 Noailhac</Text>
                        </Group>
                        <Group align={"center"} gap={"xs"}>
                            <Phone size={32} style={{color: "var(--mantine-primary-color-5)"}}/>
                            <Text size={"lg"} span fw={600}>Téléphone : </Text>
                            <Link href={"tel:+33634454197"}>
                                <Text size={"lg"}>06 34 45 41 97</Text>
                            </Link>
                        </Group>
                        <Stack gap={"xs"}>
                            <Group align={"center"} gap={"xs"}>
                                <Envelope size={32} style={{color: "var(--mantine-primary-color-5)"}}/>
                                <Text size={"lg"} span fw={600}>Mail Tarn :</Text>
                                <Link href={"mailto:ligamstarn@gmail.com"}>
                                    <Text size={"lg"}>ligamstarn@gmail.com</Text>
                                </Link>
                            </Group>
                            <List ml={{base: "xs", sm: "xl"}} spacing={"sm"}>
                                <List.Item>
                                    <Group gap={"xs"}>
                                        <Text size={"lg"} span fw={600}>Saint-Sulpice :</Text>
                                        <Link href={"mailto:ligamsstsulpice@gmail.com"}>
                                            <Text size={"lg"}>ligamsstsulpice@gmail.com</Text>
                                        </Link>
                                    </Group>
                                </List.Item>
                                <List.Item>
                                    <Group gap={"xs"}>
                                        <Text size={"lg"} span fw={600}>Rabastens/Couffouleux :</Text>
                                        <Link href={"mailto:ligamsrabastens@gmail.com"}>
                                            <Text size={"lg"}>ligamsrabastens@gmail.com</Text>
                                        </Link>
                                    </Group>
                                </List.Item>
                                <List.Item>
                                    <Group gap={"xs"}>
                                        <Text size={"lg"} span fw={600}>Lavaur :</Text>
                                        <Link href={"mailto:ligamslavaur@gmail.com"}>
                                            <Text size={"lg"}>ligamslavaur@gmail.com</Text>
                                        </Link>
                                    </Group>
                                </List.Item>
                                <List.Item>
                                    <Group gap={"xs"}>
                                        <Text size={"lg"} span fw={600}>Castres :</Text>
                                        <Link href={"mailto:ligamscastres@gmail.com"}>
                                            <Text size={"lg"}>ligamscastres@gmail.com</Text>
                                        </Link>
                                    </Group>
                                </List.Item>
                                <List.Item>
                                    <Group gap={"xs"}>
                                        <Text size={"lg"} span fw={600}>Lisle-sur-Tarn</Text>
                                        <Link href={"mailto:octradou@gmail.com"}>
                                            <Text size={"lg"}>octradou@gmail.com</Text>
                                        </Link>
                                    </Group>
                                </List.Item>
                                <List.Item>
                                    <Group gap={"xs"}>
                                        <Text size={"lg"} span fw={600}>Gaillac :</Text>
                                        <Link href={"mailto:ligamsgalhac@gmail.com"}>
                                            <Text size={"lg"}>ligamsgalhac@gmail.com</Text>
                                        </Link>
                                    </Group>
                                </List.Item>
                                <List.Item>
                                    <Group gap={"xs"}>
                                        <Text size={"lg"} span fw={600}>Castelnau de Montmirail :</Text>
                                        <Link href={"mailto:ligamscastelnoudemontmiralh@gmail.com"}>
                                            <Text size={"lg"}>ligamscastelnoudemontmiralh@gmail.com</Text>
                                        </Link>
                                    </Group>
                                </List.Item>
                                <List.Item>
                                    <Group gap={"xs"}>
                                        <Text size={"lg"} span fw={600}>Cordes sur ciel :</Text>
                                        <Link href={"mailto:ligamscordes@gmail.com"}>
                                            <Text size={"lg"}>ligamscordes@gmail.com</Text>
                                        </Link>
                                    </Group>
                                </List.Item>
                                <List.Item>
                                    <Group gap={"xs"}>
                                        <Text size={"lg"} span fw={600}>Albi :</Text>
                                        <Link href={"mailto:ligamsalbi@gmail.com"}>
                                            <Text size={"lg"}>ligamsalbi@gmail.com</Text>
                                        </Link>
                                    </Group>
                                </List.Item>
                            </List>
                        </Stack>
                    </Stack>
                );

            }}
        />
    </Container>
}