import classes from "./Carousel.module.css"
import {
    Center,
    Container,
    Flex,
    Space,
    Title,
    Image,
    Stack,
    Text,
    useMatches,
    useMantineTheme,
    getGradient
} from "@mantine/core";
import {Carousel} from "@mantine/carousel";
import ActuItem from "@/app/components/ActuItem/ActuItem";

const actus = [
    {
        title: "On a besoin de vous ! Achetez un t-shirt La Passem Tarn",
        text: "Vous vous en doutez, on a beau avoir une équipe très motivée, on a besoin d'argent pour organiser La Passem dans le Tarn, assurer la sécurité, faire une grosse fête à l'arrivée ... Bref, faire de cette course une reussite pour notre langue.\n" +
            "On vous propose donc de nous aider en pré-commandant un t-shirt La Passem Tarn.\n" +
            "Pour les Tarnais vous pourrez récupérer votre t-shirt dans une des villes à sélectionner.\n" +
            "Pour les autres vous pouvez adhérer ( pour 2 euros), faire un don ou nous écrire pour acheter un ou plusieurs t-shirt. (ligamstarn@gmail.com)",
        date: "07/12/2024",
        image: "https://cdn.helloasso.com/img/photos/items/shops/croppedimage-5d312abfe9664549a471c5f597645ced.png"
    },
    {
        title: "Los bus de cap a l’arribada be son disponibles !",
        text: "Réservez votre place de bus pour l’arrivée de la Passem à Mont-de-Marsan, au prix de 10€/adulte ou 5€/enfant",
        date: "20/03/2024",
        image: "https://lapassem.com/wp-content/uploads/2024/03/Bus-Ligams-image.png",
    },
    {
        title: "Descobritz los quessòts de l’edicion 2024 !",
        text: "Les nouveaux tee-shirts sont arrivés ! Venez les découvrir…",
        date: "24/03/2024",
        image: "https://lapassem.com/wp-content/uploads/2024/03/Dos-tee-shirt-bleu-2024.png"
    },
    {
        title: "Ajudatz Ligams mercés aus Tookets !",
        text: "Vous êtes client sociétaire du Crédit Agricole Pyrénées Gascogne ? Vous pouvez aider Ligams en distribuant vos Tookets à l’association !",
        date: "23/05/2024",
        image: "https://lapassem.com/wp-content/uploads/2024/03/Logo-Tookets-grand-555x355.png"
    },
]

interface ItemProps {
    title: string;
    text: string;
    date: string;
    image: string;
}

function Item({title, text, image}: ItemProps) {
    return (
        <Flex p={{base: "lg", sm: 0}} mx={"auto"} w={"min(95%, 1200px)"} h={"100%"} mih={180} direction={"row"}
              gap={"xl"}>
            <Image width={1000} height={1000} src={image} alt={"test"} visibleFrom={"sm"} style={{
                height: "100%",
                width: "auto",
                aspectRatio: "auto",
            }}/>
            <Stack visibleFrom={"sm"} py={{base: "lg", sm: "lg"}} style={{overflow: "scroll", flexGrow: 1}}>
                <Title>{title}</Title>
                <Text size={"lg"}>{text}</Text>
            </Stack>
            <Stack hiddenFrom={"sm"} style={{overflow: "scroll", flexGrow: 1}}>
                <Text fw={"bold"} size={"lg"}>{title}</Text>
                <Text size={"md"}>{text}</Text>
            </Stack>
        </Flex>
    );

}


export default function ActuCarousel() {

    const showControls = useMatches({
        base: false,
        sm: true,
    });

    const theme = useMantineTheme();

    return (
        <Carousel
            withIndicators
            withControls={showControls}
            height={270}
            loop
            bg={getGradient({deg: 150, from: 'blue.4', to: 'blue.0'}, theme)}
            controlSize={40}
            controlsOffset={"xl"}
            includeGapInSize={true}
            styles={{
                control: {
                    border: "4px solid var(--mantine-color-blue-0)",
                    background: "var(--mantine-color-blue-9)",
                    color: "var(--mantine-color-blue-0)"
                },
                indicator: {
                    background: "var(--mantine-color-blue-9)",
                }
            }}
        >
            {
                actus.map(actu => (
                    <Carousel.Slide key={actu.title}>
                        <Item {...actu} />
                    </Carousel.Slide>
                ))
            }
        </Carousel>
    );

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