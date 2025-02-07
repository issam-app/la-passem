import {Button, Container, Group, Text, Title} from "@mantine/core";

import classes from "./not-found.module.css";
import {NotFoundIllustration} from "./components/NotFoundIllustration/NotFoundIllustration";

export default function NotFound() {
    return (
        <Container className={classes.root}>
            <div className={classes.inner}>
                <NotFoundIllustration className={classes.image}/>
                <div className={classes.content}>
                    <Title className={classes.title}>Pagina non trobada</Title>
                    <Text
                        c="dimmed"
                        size="lg"
                        ta="center"
                        className={classes.description}
                    >
                        La pagina qu&apos;ensajatz d&apos;obrir existís pas. Avètz benlèu
                        mal sasit l&apos;adreça o la pagina es estada desplaçada cap a una
                        autra URL. Se pensas es una error, contactatz lo supòrt.
                    </Text>
                    <Group justify="center">
                        <Button component="a" href="/" size="md">
                            Retorn a l&apos;acuèlh
                        </Button>
                    </Group>
                </div>
            </div>
        </Container>
    );
}
