import {
  Button,
  Flex,
  Group,
  Image,
  ScrollArea,
  Stack,
  Text,
  Title,
  useMatches,
} from "@mantine/core";
import { Carousel } from "@mantine/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

const actus = [
  {
    title: "On a besoin de vous ! Achetez un t-shirt La Passem Tarn",
    text: "Aidez-nous en précommandant un t-shirt La Passem Tarn.(ligamstarn@gmail.com)",
    image: "https://i.imgur.com/Bqo5KTd.png",
    button: "Pré-commander",
    buttonLink: "https://google.fr",
  },
  {
    title: "Los bus de cap a l’arribada be son disponibles !",
    text: "Réservez votre place de bus pour l’arrivée de la Passem à Mont-de-Marsan, 10€/adulte ou 5€/enfant",
    image:
      "https://lapassem.com/wp-content/uploads/2024/03/Bus-Ligams-image.png",
    button: "Réserver",
    buttonLink: "#",
  },
  {
    title: "Ajudatz Ligams mercés aus Tookets !",
    text: "Vous êtes client sociétaire du Crédit Agricole Pyrénées Gascogne ? Vous pouvez aider Ligams en distribuant vos Tookets à l’association !",
    image:
      "https://lapassem.com/wp-content/uploads/2024/03/Logo-Tookets-grand-555x355.png",
    button: "Tookets",
    buttonLink: "#",
  },
];

interface ItemProps {
  text: string | undefined;
  image: string;
  button: string | undefined;
  buttonLink: string | undefined;
}

function Item({ text, button, buttonLink, image }: ItemProps) {
  return (
    <Flex
      p={"xl"}
      h={"100%"}
      justify={"space-between"}
      align={"center"}
      direction={{ base: "column", sm: "row" }}
    >
      <Image
        h={"85%"}
        w={"auto"}
        visibleFrom={"sm"}
        src={"/runner.png"}
        alt={"Runner"}
      />
      <Group
        h="100%"
        visibleFrom={"sm"}
        justify={"center"}
        align={"center"}
        wrap={"wrap"}
        gap={"xl"}
      >
        <Image src={image} h="80%" w={"auto"} alt={"Image Actu"} />
        <Stack h="100%" w={"auto"} justify={"center"} align={"center"}>
          <ScrollArea.Autosize mah="70%" maw={400}>
            <Text ta="center" size={"md"}>
              {text}
            </Text>
          </ScrollArea.Autosize>
          <Button
            component={"a"}
            href={buttonLink}
            target={"_blank"}
            variant={"light"}
            color={"white"}
            radius={"xl"}
            styles={{
              root: {
                background: "white",
              },
              label: {
                color: "var(--mantine-color-blue-9)",
              },
            }}
          >
            {button}
          </Button>
        </Stack>
      </Group>
      <Stack hiddenFrom={"sm"} justify={"center"} align={"center"} h="100%">
        <Image
          src={image}
          w={text && button ? "50%" : "100%"}
          style={{ flexGrow: 1 }}
          alt={"Image Actu"}
        />
        {text && (
          <ScrollArea.Autosize style={{ flexGrow: 1 }}>
            <Text size={"md"}>{text}</Text>
          </ScrollArea.Autosize>
        )}
        {button && buttonLink && (
          <Button
            mih={36}
            component={"a"}
            href={buttonLink}
            target={"_blank"}
            variant={"light"}
            color={"white"}
            radius={"xl"}
            styles={{
              root: {
                background: "white",
              },
              label: {
                color: "var(--mantine-color-blue-9)",
              },
            }}
          >
            {button}
          </Button>
        )}
      </Stack>
      <Image
        h={"85%"}
        w={"auto"}
        visibleFrom={"sm"}
        src={"/runner.png"}
        alt={"Runner"}
      />
    </Flex>
  );
}

export default function ActuCarousel() {
  const autoplay = useRef(Autoplay({ delay: 3000 }));
  const mobileAutoplay = useRef(Autoplay({ delay: 3000 }));

  const showControls = useMatches({
    base: false,
    sm: true,
  });

  return (
    <Stack>
      <Title
        ta={"center"}
        order={2}
        style={{ fontFamily: "var(--font-walter-turncoat)" }}
      >
        Actualités
      </Title>
      <Carousel
        visibleFrom="sm"
        withIndicators
        withControls={showControls}
        height={270}
        plugins={[autoplay.current]}
        onMouseEnter={autoplay.current.stop}
        onMouseLeave={autoplay.current.reset}
        loop
        bg="linear-gradient(180deg, #248BE6 0%, #D6F3FF 100%);"
        controlSize={50}
        controlsOffset={"xl"}
        includeGapInSize={true}
        styles={{
          control: {
            boxShadow: "var(--mantine-shadow-xl)",
            border: "4px solid white",
            background: "var(--mantine-color-blue-9)",
            opacity: 1,
            color: "white",
          },
          indicator: {
            background: "var(--mantine-color-blue-9)",
          },
        }}
      >
        {actus.map((actu) => (
          <Carousel.Slide key={actu.title}>
            <Item {...actu} />
          </Carousel.Slide>
        ))}
      </Carousel>
      <Carousel
        hiddenFrom="sm"
        withIndicators
        plugins={[mobileAutoplay.current]}
        onMouseEnter={mobileAutoplay.current.stop}
        onMouseLeave={mobileAutoplay.current.reset}
        withControls={showControls}
        height={350}
        loop
        bg="linear-gradient(180deg, #248BE6 0%, #D6F3FF 100%);"
        controlSize={50}
        controlsOffset={"xl"}
        includeGapInSize={true}
        styles={{
          control: {
            boxShadow: "var(--mantine-shadow-xl)",
            border: "4px solid white",
            background: "var(--mantine-color-blue-9)",
            opacity: 1,
            color: "white",
          },
          indicator: {
            background: "var(--mantine-color-blue-9)",
          },
        }}
      >
        {actus.map((actu) => (
          <Carousel.Slide key={actu.title}>
            <Item {...actu} />
          </Carousel.Slide>
        ))}
      </Carousel>
    </Stack>
  );
}
