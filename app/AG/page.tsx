"use client";

import classes from "./page.module.css";
import { Container, Text } from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";

export default function Page() {
  return (
    <Container pt={"xl"} fluid className={classes.container}>
      <MultilingualCustom
        titleOc={"Compte-rendut de l'assemblat generala"}
        titleFr={"Compte rendu de l'assemblé générale"}
        
        renderFunc={function (lang) {
          return (
            <embed
            src="/doc/CR AG 2025.pdf"
            type="application/pdf"
            width="100%"
            height="600px"
          />
          );
        }}
      />
    </Container>
  );
}
