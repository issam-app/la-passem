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
       title: "Bilanç 2025",
       text: "Lo bilanç verificat de l’edicion 2025 dins lo Tarn.",
       image: "/doc/bilanc_cover_2025.jpeg",
       button: "Veire lo bilanç",
       buttonLink: "/bilanc-2025",
    },
    {
       title: "Apèl a projèctes 2026",
       text: "Apèl a projèctes 2026",
       image: "/ApelAProjectes.png",
       button: "Reglament",
       buttonLink:"/ApelAProjectes"    
       
    } ,
    {
      title: "Videos",
      text: "Vidèos : coma èra la passem Tarn?",
      image: "/DETZ.png",
      button: "Videos de DETZ",
      buttonLink:"/videos",
    },
    {
       title: "Compte rendu AG 2025",
       text: "Compte rendut de l'AG 2025 : se prepara la seguida",
       image: "/depart.jpg",
       button: "Compte-rendut de l'AG",
       buttonLink:"/AG"    
       
    }
];

interface ItemProps {
  text: string | undefined;
  image: string;
  button: string | undefined;
  buttonLink: string | undefined;
}

function Item({ text, button, buttonLink, image }: ItemProps) {
  const openLink = (e: React.MouseEvent) => {
    if (!buttonLink || (e.target as HTMLElement).closest("a")) return;
    if (buttonLink.startsWith("/")) window.location.href = buttonLink;
    else window.open(buttonLink, "_blank");
  };

  return (
    <Flex
      onClick={openLink}
      style={{ cursor: buttonLink ? "pointer" : undefined }}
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
        maw={"25%"}
        fit={"cover"}
        alt={"bandeau 1"}
      />
      <Group
        h="100%"
        visibleFrom={"sm"}
        justify={"center"}
        align={"center"}
        wrap={"nowrap"}
        gap={"xl"}
        style={{ flex: 1, minWidth: 0 }}
      >
        <Image src={image} h="80%" w={"auto"} maw={"50%"} fit={"contain"} alt={"Image Actu"} />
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
        <Image src={image} h="40%" maw={260} style={{ flexGrow: 1 }} alt={"Image Actu"} />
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
        maw={"25%"}
        fit={"cover"}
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
        height={600}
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
        height={520}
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
