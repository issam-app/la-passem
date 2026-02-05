"use client";

import classes from "./page.module.css";
import { Container } from "@mantine/core";
import MultilingualCustom from "@/app/components/MultilingualCustom/MultilingualCustom";

export default function Page() {
  return (
    <Container pt={"xl"} fluid className={classes.container}>
      <MultilingualCustom
        titleOc={"Apèl a projèctes 2026"}
        titleFr={"Appel à projets 2026"}
        renderFunc={function () {
          return (
            <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                width: "100%", // Utilise toute la largeur disponible
                maxWidth: "100%", // Évite les débordements
              }}>
              {/* Deuxième PDF */}
              <div style={{ padding: "20px", backgroundColor: "#f5f5f5", borderRadius: "8px", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }}>
                <embed
                  src="/doc/Apèl a projèctes-reglament.pdf"
                  type="application/pdf"
                  width="100%"
                  height="600px"
                  title="Apèl a projèctes 2026 - Règlement"
                />
              </div>

              {/* Premier PDF */}
              <div style={{ padding: "20px", backgroundColor: "#f5f5f5", borderRadius: "8px", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }}>
                <embed
                  src="/doc/Apèl a projèctes -dossier de candidatura.pdf"
                  type="application/pdf"
                  width="100%"
                  height="600px"
                  title="Apèl a projèctes 2026 - Dossier de candidatura"
                />
              </div>

            
            </div>
          );
        }}
      />
    </Container>
  );
}
