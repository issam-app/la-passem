import Image from "next/image";
import classes from "./Header.module.css";
import {Title} from "@mantine/core";

export default function Header() {
    return (
        <div className={classes.header}>
            <Image
                src="/la-passem-logo.png"
                alt="Logo La Passem! Tarn"
                width={0}
                height={200}
                sizes="100vw"
                style={{width: "auto"}}
            />
            <div>
                <Title order={1}>La Passem!</Title>
                <Title order={2}>Córrer per la lenga nòstra</Title>
            </div>
        </div>
    );
}
