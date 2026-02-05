"use client";

import classes from "./page.module.css";
import { Container } from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";

export default function Page() {
  return (
    <Container pt={"xl"} fluid className={classes.container}>
      <MultilingualCustom
        titleOc={"Apèl a projèctes 2026"}
        titleFr={"Appel à projets 2026"}

        renderFunc={function () {
          return (
            <embed
              src="/doc/Apèl a projèctes -dossier de candidatura.pdf"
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
