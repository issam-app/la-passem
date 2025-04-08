"use client";

import classes from "./page.module.css"
import MultilingualCustom from "../components/MultilingualCustom/MultilingualCustom";
import { Container, Stack } from "@mantine/core";

export default function Page() {
    return <Container pt={"xl"} fluid className={classes.container}>
        <MultilingualCustom
            titleOc="Comprar un km"
            titleFr="Acheter un km"
            renderFunc={() => {
                return <Stack style={{ width: "100%" }} align="center" justify="center" gap={"xl"}>
                    <iframe src="https://www.google.com/maps/d/embed?mid=1NCIi4MiSJvfyU-Ih2b72NUR_IfQhuKk&ehbc=2E312F" width="100%" height="800"></iframe>
                    <iframe id="haWidget" src="https://www.helloasso.com/associations/ligams-tarn/boutiques/crompas-de-km-la-passem-tarn-2025-achat-de-km-la-passem-tarn-2025/widget-vignette" style={{ width: 500, height: 600, border: "none" }} />
                </Stack>
            }}
        />
    </Container>
}
