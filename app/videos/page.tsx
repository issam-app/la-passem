"use client";

import classes from "./page.module.css";
import { Container, Text } from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";

export default function Page() {
  let titre1: string=""
  let titre2: string=""
  let video1="https://drive.google.com/file/d/1aRrkx5KzOoa_qA9leAX0qQi0KJmno3oT/preview";
  let video2="https://drive.google.com/file/d/1VwH4k7YT9vHfaB33sCSBcqMgBzHHPph3/preview";
  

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
              
              <iframe
                src={video1}
                width="540"
                height="960"
                allow="autoplay"
              ></iframe>
              <h1>{titre2}</h1>
              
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
