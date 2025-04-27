"use client";

import classes from "./page.module.css";
import { Container, Text } from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";

const ImagePage = () => {
  return (
    <Container pt={"xl"} fluid className={classes.container}>
      <a href="https://imgur.com/zhh6AJS"><img src="https://i.imgur.com/zhh6AJS.jpg" title="source: imgur.com" /></a>
    </Container>
  );

  };
    
export default ImagePage;