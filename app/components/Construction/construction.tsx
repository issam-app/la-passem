import {Button, Group, Stack, Text, Title} from "@mantine/core";

import classes from "./construction.module.css";
import Image from "next/image";

export default function Construction() {
    return (
        <Stack justify={"center"} align={"center"} className={classes.container}>
            <Image src={"/construction.png"} alt={"Construction"} width={2355} height={1448}
                   style={{width: "50%", height: "auto"}}/>
            <Title order={1} ta={"center"}>Pagina en construccion</Title>
            <Text
                c="dimmed"
                size="lg"
                ta="center"
            >
                La pagina que recercatz es en construccion. Serà lèu disponibla. </Text>
            <Group justify="center">
                <Button component="a" href="/" size="md">
                    Retorn a l&apos;acuèlh
                </Button>
            </Group>
        </Stack>
    );
}
