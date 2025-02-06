import {Flex, Group, Paper, Stack, Text, Title} from "@mantine/core";

import classes from "./ActuItem.module.css"

interface ActuItemProps {
    title: string;
    text: string;
    image: string;
    date: string;
}

export default function ActuItem({title, text, image, date}: ActuItemProps) {
    return (
        <Flex h={"100%"} bg={"blue.1"} direction={{base: "column", sm: "row"}}>
            <img src={image} alt={"alt"} className={classes.image}/>
            <Stack flex={1} p={"md"} justify={"space-between"} style={{overflow: "scroll"}}>
                <Group>
                    <Title order={2} style={{fontFamily: "var(--font-walter-turncoat)"}}>{title}</Title>
                    <Text>{text}</Text>
                </Group>
                <Text size={"sm"}>{date}</Text>
            </Stack>
        </Flex>
    );
}