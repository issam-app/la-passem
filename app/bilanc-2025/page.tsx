"use client";

import classes from "./page.module.css";
import { Container, Stack, Text } from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";

export default function Page() {
  return (
    <Container pt={"xl"} fluid className={classes.container}>
      <MultilingualCustom
        titleOc={"Bilanç 2025"}
        titleFr={"Bilan 2025"}
        renderFunc={(lang) => (
          <Stack gap="lg" className={classes.viewerBlock}>
            <Text size="lg">
              {lang === "oc"
                ? "Ací, que podetz véder lo bilanç 2025 (version finala de 2026)."
                : "Ici, vous pouvez voir le bilan 2025 (version finale de 2026)."}
            </Text>
            <div className={classes.viewerFrame}>
              <embed
                src="/doc/Bilanç verificat edicion 2025.pdf"
                type="application/pdf"
                className={classes.viewer}
              />
            </div>
          </Stack>
        )}
      />
    </Container>
  );
}
