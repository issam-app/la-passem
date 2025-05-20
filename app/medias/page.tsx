"use client";

import classes from "./page.module.css"
import { Container, Text, Title} from "@mantine/core";
import Image from "next/image";

export default function Page() {
    
    return <Container pt={"xl"} fluid className={classes.container}>
   
        <Title order={2} ta={"left"}>
            Ils parlent de  <span style={{fontStyle: "italic"}}>La Passem Tarn 2025!</span>
        </Title>         
        <br />
          
        <Title order={3} ta={"left"}>La chaine YouTube</Title>  
        <a
          href="https://www.youtube.com/channel/UCAOtpdqTo6V0g71JuqH8hNw"
          target="_blank"
          rel="noopener noreferrer"
          //style={styles.imageLink}
        >
        <Image
          src="/media/passemTarnYouTube.png" // Remplacez par l'URL de votre image
          alt=""
          width={850} height={206} 
          //style={styles.image} 
        />
        </a>
        <br />
        <br />       
        <Title order={3} ta={"left"}>
        Retrouvez ici les articles de presse qui parlent de l’événement !
        </Title>   
        <ul>
        <li>lejournaltoulousain.fr : <a href="https://www.lejournaltoulousain.fr/occitanie/tarn/actualites-tarn/passem-relais-230-kilometres-tarn-promouvoir-langue-occitane-313853/" target="_blank" rel="noopener noreferrer">passem-relais-230-kilometres-tarn-promouvoir-langue-occitane</a></li>
        <li>letarnlibre.com : <a href="https://www.letarnlibre.com/actualite-8395-saint-sulpice-la-passem-une-course-pour-la-langue-occitane?fbclid=IwY2xjawKCDzFleHRuA2FlbQIxMQABHnSmj7dXA9nt2zwSFspZcggE-ndstGV_HhY4AV49Puw_ne0vbtwZH4N3J0Ro_aem_v8YMSkbZI4vRJkp-d1zcBQ" target="_blank" rel="noopener noreferrer">actu saint-sulpice-la-passem-une-course-pour-la-langue-occitane</a></li>
        <li>actu.fr : <a href="https://actu.fr/occitanie/saint-sulpice-la-pointe_81271/une-course-de-plus-de-260-km-a-travers-le-tarn-pour-promouvoir-la-langue-occitane_62451875.html" target="_blank" rel="noopener noreferrer">Une course de plus de 230 km a travers le tarn pour promouvoir la langue occitane</a></li>
        <li>felco-creo.org : <a href="https://www.felco-creo.org/23-24-de-mai-de-2025-la-passem-dins-tarn/?fbclid=IwZXh0bgNhZW0CMTEAYnJpZBEwT3IwNDU5eVEwSzlMUm1BVwEeA3EiMI6yMgAFNcLijNk1OqkHECB3C7FyhtUFdHY1VO1J7bkhkYAiuodx-Lc_aem_JF1SH2OLpZA2n-kB2UtsLw" target="_blank" rel="noopener noreferrer">23 24 de mai de 2025 la passem dins tarn </a></li>
        <li>francebleu.fr : <a href="https://www.francebleu.fr/emissions/qu-es-aquo/une-course-relais-pour-l-occitan-dans-le-tarn-partie-1-7862900?fbclid=IwZXh0bgNhZW0CMTEAYnJpZBEwT3IwNDU5eVEwSzlMUm1BVwEefdHb1RWCkfTzqvHs0qVvxlccsncrbl1hL5V1Fi43oYuoJM6S53TKxTTJdFI_aem_GRf-L6S50lW6OFVGhNepyA" target="_blank" rel="noopener noreferrer">Une course relais pour l&apos;occitan dans le tarn partie 1</a></li>
        <li>francebleu.fr : <a href="https://www.francebleu.fr/emissions/qu-es-aquo/une-course-relais-pour-l-occitan-dans-le-tarn-partie-2-6721764?fbclid=IwZXh0bgNhZW0CMTEAYnJpZBEwT3IwNDU5eVEwSzlMUm1BVwEeahJ0pflCf1yQoNQ7aWs93SBC0iPczuQfvfMGQT0aTcqEhapylK3-x4qKI4E_aem__PWYx68dule21wudaluqfw" target="_blank" rel="noopener noreferrer">Une course relais pour l&apos;occitan dans le tarn partie 2</a></li>
        <li>radiototem : <a href="https://www.radiototem.net/d-aici-d-alai-du-18-05-25-a-08-02" target="_blank" rel="noopener noreferrer">d aici d alai du 180525 a 0802</a></li>
        <li>cfmradio : <a href="https://www.cfmradio.fr/la-passem-la-course-du-cur-pour-la-langue-occitane" target="_blank" rel="noopener noreferrer">la passem la course du cur pour la langue occitane</a></li>
        <li>facebook video : <a href="https://www.facebook.com/share/r/15dQXTiseu/ " target="_blank" rel="noopener noreferrer">Per Frodon, correm la Passem !</a></li>
        <li>facebook video : <a href="https://www.facebook.com/share/v/19LpTVj6F7/ " target="_blank" rel="noopener noreferrer">Sèm ja partits de Carcassona, nos vesèm divendres dins Tarn !</a></li>
        
             
        </ul>
        
        <Text size={"lg"}>ladepeche du jour 20 mai </Text>
        <Image src={"/media/ladepeche2005.jpg"} alt={"Devenir Bénévole"} width={1876} height={1372} style={{
            maxWidth: "600px",
            height: "auto",
        }} />
    <br />    <Text size={"lg"}>ALBI MAG 04-2025</Text>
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

