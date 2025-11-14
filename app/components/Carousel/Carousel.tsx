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
  //   {
  //     title: "La vente des KM Passem Tarn est ouverte !",
  //     text: "Obtenez un km et valorisez la langue occitane!",
  //     image: "https://i.imgur.com/TRTlGXL.png",
  //     button: "Donner pour un km",
  //     buttonLink:
  //       "https://www.helloasso.com/associations/ligams-tarn/boutiques/crompas-de-km-la-passem-tarn-2025-achat-de-km-la-passem-tarn-2025",
  //   },
  //  {
  //     title: "On a besoin de vous ! Achetez un t-shirt La Passem Tarn",
  //     text: "Aidez-nous en précommandant un t-shirt La Passem Tarn.(ligamstarn@gmail.com)",
  //     image: "https://i.imgur.com/Bqo5KTd.png",
  //     button: "Pré-commander",
  //     buttonLink:
  //       "https://www.helloasso.com/associations/ligams-tarn/boutiques/aderir-e-crompar-un-camiset",
  //   },
  //   {
  //     title: "Devenir Bénévole",
  //     text: "Participez à un projet sportif et culturel pour la transmission de la langue et de la culture occitane !",
  //     image: "https://i.imgur.com/np67KLY.jpeg",
  //     button: "Devenir Bénévole",
  //     buttonLink:
  //       "https://www.facebook.com/groups/1588230955276025/permalink/1752892675476518/",
  //   },
  {
    title: "La carte",
    text: "De Saint Sulpice à Albi en passant par Castres, voici le parcours de La Passem, la course relais pour l'occitan, dans le Tarn les 23 et 24 mai 2025.",
    image: "https://i.imgur.com/XnpgiU3.jpeg",
    button: "Découvrir La carte",
    buttonLink: "/la-carta",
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
      justify={{ base: "center", sm: "space-between" }}
      align={"center"}
      direction={{ base: "column", sm: "row" }}
    >
      <Image
        h={"85%"}
        w={"auto"}
        visibleFrom={"sm"}
        src={"/bandeau_1.jpg"}
        alt={"bandeau 1"}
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
            target={buttonLink?.startsWith("/") ? "_self" : "_blank"}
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
        <Image src={image} h="10%" style={{ flexGrow: 1 }} alt={"Image Actu"} />
        {text && (
          <ScrollArea.Autosize>
            <Text size={"md"}>{text}</Text>
          </ScrollArea.Autosize>
        )}
        {button && buttonLink && (
          <Button
            mih={36}
            component={"a"}
            href={buttonLink}
            target={buttonLink.startsWith("/") ? "_self" : "_blank"}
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
        src={"/bandeau_2.jpg"}
        alt={"bandeau 2"}
      />
    </Flex>
  );
}

export default function ActuCarousel() {
  const autoplay = useRef(Autoplay({ delay: 3000 }));
  const mobileAutoplay = useRef(Autoplay({ delay: 3000 }));

  const showControls = useMatches({
    base: false,
    sm: false,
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
        height={500}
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
