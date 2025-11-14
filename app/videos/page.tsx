"use client";

import classes from "./page.module.css";
import { Container, Text } from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";

export default function Page() {
  let titre1: string=""
  let titre2: string=""
  let video1="https://kdrive.infomaniak.com/app/share/1899185/177367c1-e302-4f92-980e-e69f4e877795"
  let video2="https://kdrive.infomaniak.com/app/share/1899185/177367c1-e302-4f92-980e-e69f4e877795"
  return (
    <Container pt={"xl"} fluid className={classes.container}>
      <MultilingualCustom
        titleOc={"las videos"}
        titleFr={"Les Videos"}
        
        renderFunc={function (lang) {
          if (lang == "oc") {
            titre1="DETZ conta la PASSEM jorn 1"
            titre2="DETZ conta la PASSEM jorn 2"
           
          } else {
            titre1="DETZ raconte la PASSEM jour 1"
            titre2="DETZ raconte la PASSEM jour 2"
          } 
          return (
            <div style={{ textAlign: "center", padding: "20px" }}>
              <h1>{titre1}</h1>
              <video
                width="100%"
                controls
                preload="auto"
                style={{ borderRadius: "8px" }}
              >
                <source src={video1} type="video/mp4" />
                Ton navigateur ne supporte pas la balise vidéo.
              </video>
            </div>

              )

          
        }}
      />
    </Container>
  );
}
