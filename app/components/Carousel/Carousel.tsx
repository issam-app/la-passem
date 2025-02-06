import classes from "./Carousel.module.css"
import {Center, Container, Paper, Space, Title} from "@mantine/core";
import {Carousel} from "@mantine/carousel";
import ActuItem from "@/app/components/ActuItem/ActuItem";

const actus = [
    {
        title: "Los bus de cap a l’arribada be son disponibles !",
        text: "Réservez votre place de bus pour l’arrivée de la Passem à Mont-de-Marsan, au prix de 10€/adulte ou 5€/enfant",
        date: "20 mars 2024",
        image: "https://lapassem.com/wp-content/uploads/2024/03/Bus-Ligams-image.png",
    },
    {
        title: "Ligams nommada aus bearnés de l’annada",
        text: "Dinc au 16 de deceme, votatz entà nosauts dens la categoria « Audaciós / Que hèn bolegar las linhas »",
        date: "7 décembre 2024",
        image: "https://lapassem.com/wp-content/uploads/2024/12/2024-12-07-14_17_42-Clipboard.png"
    },
    {
        title: "Descobritz los quessòts de l’edicion 2024 !",
        text: "Les nouveaux tee-shirts sont arrivés ! Venez les découvrir…",
        date: "24 mars 2024",
        image: "https://lapassem.com/wp-content/uploads/2024/03/Dos-tee-shirt-bleu-2024.png"
    },
    {
        title: "Ajudatz Ligams mercés aus Tookets !",
        text: "Vous êtes client sociétaire du Crédit Agricole Pyrénées Gascogne ? Vous pouvez aider Ligams en distribuant vos Tookets à l’association !",
        date: "24 mars 2024",
        image: "https://lapassem.com/wp-content/uploads/2024/03/Logo-Tookets-grand-555x355.png"
    },
]

export default function ActuCarousel() {

    return (
        <Container fluid className={classes.container}>
            <Center><Title order={1}>Les actualités</Title></Center>
            <Space h={"md"}/>
            <Carousel
                withIndicators
                h={{base: 400, md: 500}}
                height={"100%"}
                loop
                type="container"
                withControls
            >
                {
                    actus.map(actu => (
                        <Carousel.Slide key={actu.title}>
                            <ActuItem
                                title={actu.title}
                                text={actu.text}
                                date={actu.date}
                                image={actu.image}
                            />
                        </Carousel.Slide>
                    ))
                }
            </Carousel>
        </Container>
    );
}