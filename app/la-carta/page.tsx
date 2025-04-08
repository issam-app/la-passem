"use client";

import classes from "./page.module.css";
import { Container, Text } from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";

export default function Page() {
  return (
    <Container pt={"xl"} fluid className={classes.container}>
      <MultilingualCustom
        titleOc={"La Carta"}
        titleFr={"La Carte"}
        renderFunc={function (lang) {
          if (lang == "oc") {
            return (
              <>
                <Text size={"lg"}>
                  De Sant Sulpici a Albi en passar per Castras, aquí lo percors
                  de La Passem dins Tarn los 23 e 24 de mai de 2025.
                </Text>
                <iframe src="https://www.google.com/maps/d/embed?mid=1NCIi4MiSJvfyU-Ih2b72NUR_IfQhuKk&ehbc=2E312F" width="100%" height="800"></iframe>
              </>
            );
          }

          return (
            <>
              <Text size={"lg"}>
                De Saint Sulpice à Albi en passant par Castres, voici le
                parcours de La Passem, la course relais pour l&apos;occitan,
                dans le Tarn les 23 et 24 mai 2025.
              </Text>
              <iframe src="https://www.google.com/maps/d/embed?mid=1NCIi4MiSJvfyU-Ih2b72NUR_IfQhuKk&ehbc=2E312F" width="100%" height="800"></iframe>
            </>
          );
        }}
      />
    </Container>
  );
}
