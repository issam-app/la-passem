"use client";

import classes from "./page.module.css"
import { Button, Center, Container, Text} from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";
import Image from "next/image";


export default function Page() {
    let title: string= "";
    let buttontxt: string= "";
    return <Container pt={"xl"} fluid className={classes.container}>
        <MultilingualCustom
            titleOc={"Animacions 2027"}
            titleFr={"Animations 2027"}
            renderFunc={function (lang) {
                if (lang == "oc") {
                    title= "Es ja possible de preparar vòstras animacions";
                    buttontxt= "Contactatz la Passem";
                } else {
                    title= "Il est déjà possible de préparer vos animations";
                    buttontxt= "Contactez La Passem";
                }

                return (<>
                    <Text size={"xl"} ta={"start"} children ={title}>
                    </Text>
                    <Center w={"100%"}>
                        <Button component={"a"}
                                href={"/contacts"}
                                size={"xl"}
                                variant={"light"}>
                            {buttontxt}
                        </Button>
                    </Center>
                    <Center w={"100%"}>
                        <Image src={"/animacions.jpg"} alt={"Courrir"} width={1876} height={1372} style={{
                            maxWidth: "800px",
                            height: "auto",
                        }} />
                    </Center> 
                    <Center w={"100%"}>
                        <Image src={"/animacions2.jpg"} alt={"Courrir"} width={1876} height={1372} style={{
                            maxWidth: "800px",
                            height: "auto",
                        }} />
                    </Center> 
                    <Center w={"100%"}>
                        <Image src={"/animacions1.jpg"} alt={"Courrir"} width={1876} height={1372} style={{
                            maxWidth: "800px",
                            height: "auto",
                        }} />
                    </Center> 

                </>);
            }}
        />
    </Container>
}
