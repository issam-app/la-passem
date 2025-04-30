"use client";

import classes from "./page.module.css"
import { Container, Text, Title} from "@mantine/core";
import Image from "next/image";

export default function Page() {
    
    return <Container pt={"xl"} fluid className={classes.container}>
   
        <Title order={2} ta={"left"}>
            Ils parlent de  <span style={{fontStyle: "italic"}}>La Passem !</span>
        </Title> 
        <Text size={"lg"}>Retrouvez ici les articles de presse qui parlent de l’événement !</Text>
        <br />

        <Text size={"lg"}>Une course de plus de 230 km a travers le tarn pour promouvoir la langue occitane </Text>
    <a
        href="https://actu.fr/occitanie/saint-sulpice-la-pointe_81271/une-course-de-plus-de-260-km-a-travers-le-tarn-pour-promouvoir-la-langue-occitane_62451875.html"
        target="_blank"
        rel="noopener noreferrer"
        //style={styles.imageLink}
      >
        <Image
          src="/media/actu.fr.png" // Remplacez par l'URL de votre image
          alt="Description de l'image"
          width={186} height={90} 
          //style={styles.image}
        />
      </a>
      <br />
    <br />
    <Text size={"lg"}>23 24 de mai de 2025 la passem dins tarn </Text>
      <a
        href="  https://www.felco-creo.org/23-24-de-mai-de-2025-la-passem-dins-tarn/?fbclid=IwZXh0bgNhZW0CMTEAYnJpZBEwT3IwNDU5eVEwSzlMUm1BVwEeA3EiMI6yMgAFNcLijNk1OqkHECB3C7FyhtUFdHY1VO1J7bkhkYAiuodx-Lc_aem_JF1SH2OLpZA2n-kB2UtsLw"
        target="_blank"
        rel="noopener noreferrer"
        //style={styles.imageLink}
      >
        <Image
          src="/media/felco.jpg" // Remplacez par l'URL de votre image
          alt="Description de l'image"
          width={206} height={90} 
          //style={styles.image}
        />
      </a>
      <br />
      <br />
      <Text size={"lg"}>Une course relais pour l&apos;occitan dans le tarn partie 1</Text>
      <a
        href="https://www.francebleu.fr/emissions/qu-es-aquo/une-course-relais-pour-l-occitan-dans-le-tarn-partie-1-7862900?fbclid=IwZXh0bgNhZW0CMTEAYnJpZBEwT3IwNDU5eVEwSzlMUm1BVwEefdHb1RWCkfTzqvHs0qVvxlccsncrbl1hL5V1Fi43oYuoJM6S53TKxTTJdFI_aem_GRf-L6S50lW6OFVGhNepyA"
        target="_blank"
        rel="noopener noreferrer"
        //style={styles.imageLink}
      >
        <Image
          src="/media/ici.jpg" // Remplacez par l'URL de votre image
          alt="Description de l'image"
          width={386} height={90} 
          //style={styles.image}
        />
      </a>
      <br />
      <br />
      <Text size={"lg"}>Une course relais pour l&apos;occitan dans le tarn partie 2</Text>
      <a
        href="https://www.francebleu.fr/emissions/qu-es-aquo/une-course-relais-pour-l-occitan-dans-le-tarn-partie-2-6721764?fbclid=IwZXh0bgNhZW0CMTEAYnJpZBEwT3IwNDU5eVEwSzlMUm1BVwEeahJ0pflCf1yQoNQ7aWs93SBC0iPczuQfvfMGQT0aTcqEhapylK3-x4qKI4E_aem__PWYx68dule21wudaluqfw"
        target="_blank"
        rel="noopener noreferrer"
        //style={styles.imageLink}
      >
        <Image
          src="/media/ici.jpg" // Remplacez par l'URL de votre image
          alt="Description de l'image"
          width={386} height={90} 
          
        />
      </a>
    
    <Text size={"lg"}>ALBI MAG 04-2025</Text>
        <Image src={"/media/ALBI MAG 04-2025.jpg"} alt={"Devenir Bénévole"} width={1876} height={1372} style={{
            maxWidth: "600px",
            height: "auto",
        }} />
    <br />
    <br />
    <Text size={"lg"}>Atout Tarn 09-2024</Text>

        <Image src={"/media/Atout Tarn 09-2024.jpg"} alt={"Devenir Bénévole"} width={1876} height={1372} style={{
            maxWidth: "600px",
            height: "auto",
        }} />    

    <br />
    <br />
    <Text size={"lg"}>La dépêche du Midi 20-04-2025</Text>

    <Image src={"/media/La  dépêche du Midi 20-04-2025.jpg"} alt={"Devenir Bénévole"} width={1876} height={1372} style={{
        maxWidth: "1200px",
        height: "auto",
    }} />

    <br />  
    <br />
    <Text size={"lg"}>Le journal d&apos;ici 20-04-2025</Text>

    <Image src={"/media/Le journal d'ici 20-04-2025.jpg"} alt={"Devenir Bénévole"} width={1876} height={1372} style={{
        maxWidth: "1200px",
        height: "auto",
    }} />


    
    
    </Container>
}

