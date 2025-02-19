"use client";

import classes from "./page.module.css";
import { Container, Text } from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";
import Image from "next/image";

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
                <Image
                  src={"/carte.jpg"}
                  alt={"La carte"}
                  width={2480}
                  height={3509}
                  style={{
                    width: "100%",
                    height: "auto",
                  }}
                />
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
              <Image
                src={"/carte.jpg"}
                alt={"La carte"}
                width={2480}
                height={3509}
                style={{
                  width: "100%",
                  height: "auto",
                }}
              />
            </>
          );
        }}
      />
    </Container>
  );
}
