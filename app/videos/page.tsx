"use client";

import classes from "./page.module.css";
import { Container, Button } from "@mantine/core";
import {Download} from "@phosphor-icons/react";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";

export default function Page() {
  let titre1: string=""
  let titre2: string=""
  const id1="1aRrkx5KzOoa_qA9leAX0qQi0KJmno3oT"
  const id2="1Q2wwOANp5j0V72WBc5-1i-ooQCiEBwOa"
  const video1=`https://drive.google.com/file/d/${id1}/preview`;
  const video2=`https://drive.google.com/file/d/${id2}/preview`;
  const video1DL= `https://drive.google.com/uc?export=download&id=${id1}`;
  const video2DL= `https://drive.google.com/uc?export=download&id=${id2}`;
  const videoName1 = "la Passem Tarn J1"; // Nom du fichier téléchargé
  const videoName2 = "la Passem Tarn J2"; // Nom du fichier téléchargé

  return (
    <Container pt={"xl"} fluid className={classes.container}>
      <MultilingualCustom
        titleOc={"las videos"}
        titleFr={"Les Videos"}
        
        renderFunc={function (lang) {
          if (lang == "oc") {
            titre1="DÈTZ conta la PASSEM jorn 1"
            titre2="DÈTZ conta la PASSEM jorn 2"
           
          } else {
            titre1="DÈTZ raconte la PASSEM jour 1"
            titre2="DÈTZ raconte la PASSEM jour 2"
          } 
          return (
            <div style={{ textAlign: "center", padding: "20px" }}>
              <h1>{titre1}</h1>
              <Button
                component="a"
                href={video1DL}
                download={videoName1}
                target="_blank"
                rel="noopener noreferrer"
                leftSection={<Download size={18} />}
                variant="filled"
                color="blue"
              >Télécharger {videoName1}
              </Button> 
              <h1></h1>
              <iframe
                src={video1}
                width="540"
                height="960"
                allow="autoplay"
              ></iframe>


              <h1>{titre2}</h1>
              <Button
                component="a"
                href={video2DL}
                download={videoName2}
                target="_blank"
                rel="noopener noreferrer"
                leftSection={<Download size={18} />}
                variant="filled"
                color="blue"
              >Télécharger {videoName2}
              </Button> 
              <h1></h1>
              
              <iframe
                src={video2}
                width="540"
                height="960"
                allow="autoplay"
              ></iframe>
            </div>

              )

          
        }}
      />
    </Container>
  );
}
