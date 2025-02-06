"use client";
import classes from "./page.module.css"
import {Center, Container, Flex, Stack} from "@mantine/core";
import MultiLingualParagraph from "@/app/components/MultilingualParagraph/MultilingualParagraph";
import ActuCarousel from "@/app/components/Carousel/Carousel";

const data = {
    "paragraphs": [
        {
            "fr": {
                "title": "<h1><em>La Passem!</em> en quelques mots…</h1>",
                "text": "<p><em>La Passem!</em> est une course qui se tient déjà depuis 2018 tous les deux ans à travers le territoire occitan de Gascogne (Béarn, Bigorre, Comminges, Bas-Adour, Landes et Gers) et qui a pour but de recueillir des fonds qui sont ensuite reversés à des projets œuvrant pour la transmission et la valorisation de la <em>langue occitane</em>.</p><p>Durant la course, un témoin symbolisant la <em>lenga occitana</em> est transmis de main en main à chaque kilomètre. Il contient un message tenu secret jusqu’à l’arrivée.</p>"
            },
            "oc": {
                "title": "<h1><em>La Passem!</em> en qualques mots…</h1>",
                "text": "<p><em>La Passem!</em> es una corsa que se ten ja dempuèi 2018 cada dos ans pel territòri occitan de Gasconha (Bearn, Bigòrra, Comenge, Bas-Ador, Lanas e Gèrs) e qu'a per tòca de reculhir de fonzes que son puèi reversats a de projèctes obrant per la transmission e la valorizacion de la <em>lenga occitana</em>.</p><p>Pendent la corsa, un testimòni simbolizant la <em>lenga occitana</em> es trasmés de man en man a cada quilomètre. Conten un messatge tengut secrèt fins a l'arribada.</p>"
            }
        },
        {
            "fr": {
                "title": "<h1><em>La Passem!</em> mode d’emploi</h1>",
                "text": "<p>Son nom a été choisi pour sa double signification :</p><ul><li>passons, courons à travers le territoire où la <em>lenga nòstra</em> est parlée !</li><li>nous passons le témoin, nous transmettons la langue.</li></ul><p>La Passem se veut avant tout et à la fois :</p><ul><li>un symbole : l’urgence et la nécessité de la transmission de la langue,</li><li>un outil : pour financer des initiatives en faveur de la langue,</li><li>un échange : pour créer du lien dans la société pour communiquer et partager (<em>lo ligam</em>)</li><li>une rencontre : pour une fête autour de la langue.</li></ul>"
            },
            "oc": {
                "title": "<h1><em>La Passem!</em> mòde d'emplec :</h1>",
                "text": "<p>Son nom es estat causit per sa dobla significacion&nbsp;:</p><ul><li>passam, corram pel territòri ont la lenga nòstra&nbsp;es parlada&nbsp;!</li><li>passèm lo testimòni, transmetèm la lenga.</li></ul><p><em>La Passem </em>se vòl abans tot e a l'encòp&nbsp;:</p><ul><li>un simbòl&nbsp;: l'urgéncia e la necessitat de la trasmission de la lenga,</li><li>un esplech : per finançar d'iniciativas al benefici de la lenga,</li><li>un escambi : per crear de ligams dins la societat per comunicar e partejar (lo ligam)</li><li>un rencontre : per una fèsta a l'entorn de la lenga.</li></ul>"
            }
        },
        {
            "fr": {
                "title": "<h1><em>La Passem!</em> : un événement solidaire, sportif, culturel, populaire, festif, engagé…</h1>",
                "text": "<p><em>La Passem!</em> accueille les personnes d’ici et d’ailleurs, locuteurs ou non, sensibles à la richesse de la langue.</p><p>On peut y courir en famille, entre amis ou collègues, déguisé, en musique, suivre un moment la course à pied ou en rollers, en poussette ou à vélo… créer de l’animation ou profiter des festivités locales, concerts, théâtre, stands, petits déjeuners… organisés tout au long de la course. L’essentiel est de participer, d’être vu, de s’amuser et c’est aussi l’occasion d’entendre, de faire entendre et d’utiliser la langue, de se la <span style=\"color: rgb(31, 31, 31);\">réapproprier</span>, ne serait-ce que pour dire un « <em>Adiusiatz</em> » ou un « <em>Òsca !…</em> »</p><p>Dans chaque ville ou village traversé, spontanément, enseignants et leurs élèves, associations sportives ou culturelles, groupes de musiciens ou chanteurs, élus locaux, se mobilisent afin d’organiser une fête ou un rendez-vous culturel. Chacun est invité à être partie prenante de l’événement et ainsi, à affirmer son attachement à la langue et à la culture occitane du pays tarnais. Rejoignez-nous !</p>"
            },
            "oc": {
                "title": "<h1><em>La Passem!</em> : un eveniment solidari, esportiu, cultural, popular, festiu, engatjat…</h1>",
                "text": "<p>La Passem! aculhís las personas d'aicí e de pertot, locutors o non, sensibles a la riquesa de la lenga.</p><p>S'i pòt córrer en familha, entre amics o collègas, desguisat, en musica, seguir un moment la corsa a pè o en ròllers, en carretona o en bicicleta… crear d'animacions o profechar de las festivitats localas, concèrts, teatre, taulièrs, dejunars… organizats tot lo long de la corsa. L'essencial es de participar, d'èsser vist, de s'amusar e es tanben l'escasença d'ausir, de far ausir e d'utilizar la lenga, de se la reapropriar, amai sonque que per dire un « Adiusiatz » o un « Òsca&nbsp;!… »</p><p>Dins cada vila o vilatge traversat, espontanèament, ensenhants e lors escolans, associacions esportivas o culturalas, grops de musicians o cantaires, elegits locals, se mobilizan per tal d'organizar una fèsta o un rendètz-vos cultural. Cadun es convidat a èsser partida beneficiària de l'eveniment e atal, a afirmar son estacament a la lenga e a la cultura occitana del país tarnés. Rejonhètz-nos !</p>"
            }
        },
        {
            "fr": {
                "title": "<h1>Nos références</h1>",
                "text": "<p>Tout d’abord au Pays Basque voisin, la <a href=\"https://korrika.eus/fr/\" target=\"_blank\">Korrika</a> qui existe depuis plus de 40 ans, c’est la plus ancienne des courses pour les langues minorisées avec des centaines de milliers de personnes qui y participent. Les organisateurs nous ont apporté leur soutien et leur expérience pour le lancement de La Passem qui a vu sa première édition en 2018 en Gascogne (<a href=\"https://lapassem.com\" target=\"_blank\">La Passem Gascogne</a>). Bretons avec la <a href=\"https://www.ar-redadeg.bzh/\" target=\"_blank\">Redadeg</a>, alsaciens avec <a href=\"https://www.sprochrenner.alsace/fr/\" target=\"_blank\">Sprochrenner</a>, irlandais avec <a href=\"http://www.rith.ie/\" target=\"_blank\">Rith</a>, gallois avec <a href=\"https://rasyriaith.org/\" target=\"_blank\">Ras yr Iaith</a>, catalans avec la <a href=\"https://www.cal.cat/projecte/correllengua/\" target=\"_blank\">Correllengua</a>, galiciens avec la <a href=\"https://correlingua.gal/\" target=\"_blank\">Correlingua</a>… courent aussi pour défendre leur langue ! Aujourd’hui nous prenons le relais et entrons dans la course.</p>"
            },
            "oc": {
                "title": "<h1>Nòstras referéncias</h1>",
                "text": "<p>D’en primier al País Basc vesin, la <a href=\"https://korrika.eus/fr/\" target=\"_blank\">Korrika</a> existís dempuèi mai de 40 ans, es la mai anciana de las corsas per las lengas minorisadas amb de centenas de milièrs de personas qu’i participan. Los organizators nos an portat lor sosten e lor experiéncia per l’aviada de La Passem que vegèt sa primièra edicion en 2018 en Gasconha (<a href=\"https://lapassem.com\" target=\"_blank\">La Passem Gascogne</a>). Bretons amb la <a href=\"https://www.ar-redadeg.bzh/\" target=\"_blank\">Redadeg</a>, elsacians amb <a href=\"https://www.sprochrenner.alsace/fr/\" target=\"_blank\">Sprochrenner</a>, irlandeses amb  <a href=\"http://www.rith.ie/\" target=\"_blank\">Rith</a>, galeses amb <a href=\"https://rasyriaith.org/\" target=\"_blank\">Ras yr Iaith</a>, catalans amb <a href=\"https://www.cal.cat/projecte/correllengua/\" target=\"_blank\">Correllengua</a>, galicians amb <a href=\"https://correlingua.gal/\" target=\"_blank\">Correlingua</a>… corron tanben per defendre lor lenga ! Uèi prenèm lo relai e dintram dins la corsa.</p>",
            }
        },
        {
            "fr": {
                "title": "<h1>Qu’est-ce que <em>« Ligams Tarn »</em> ?</h1>",
                "text": "<p><em>Ligams Tarn</em> est l’association organisatrice de <em>La Passem!</em></p><p><em>Ligams</em> signifie les liens.</p><p><em>Ligams Tarn</em> est une association créée en avril 2024 dans le but de créer du lien entre tous les acteurs du Tarn qui œuvrent pour la <em>langue occitane</em>.</p><p>Cette création est le fruit d’une réflexion collective de personnes d’âges différents et d’horizons divers, toutes actrices de cette transmission.</p><p>Cette jeune association est un creuset prêt à accueillir plus de membres, des idées nouvelles, des propositions pour dynamiser la diffusion de la langue avec un esprit d’ouverture sur les autres et sur le monde.</p>"
            },
            "oc": {
                "title": "<h1>Qu’es aquò «Ligams Tarn» ?</h1>",
                "text": "<p><em>Ligams Tarn</em> es l'associacion organizatritz de <em>La Passem!</em></p><p><em>Ligams</em> significa <em>les liens </em>en francés.</p><p><em>Ligams Tarn</em> es una associacion creada en abril de 2024 amb la tòca de crear de ligam entre totes los actors de Tarn qu'òbran per la <em>lenga occitana</em>.</p><p>Aquela creacion es lo fruch d'una reflexion collectiva de personas d'edats diferentas e d'orizonts divèrses, totas actrises d'aquela trasmission.</p><p>Aquela associacion jova es un crusòl prèst a aculhir mai de membres, d’ idèas novèlas, de proposicions per dinamizar la difusion de la lenga amb un esperit de dobertura suls autres e sul mond.</p>"
            }
        },
        {
            "fr": {
                "title": "<h1>Notre projet</h1>",
                "text": "<p>Diverses actions servent déjà la langue, dans les domaines de l’enseignement, du chant, de la danse, de la musique, de la littérature, des médias, du sport, de l’économie ou encore de la politique.</p><p>Un manque est souvent ressenti : celui du liant, du lien.</p><p><em>Ligams</em> <em>Tarn </em>veut aider à créer ce lien en organisant un événement d’envergure qui permette de rendre visible l’objectif commun : Faire vivre et transmettre la langue occitane.</p><p>Ce sera une course relais à travers tout le pays tarnais.</p><p>Nous avons nommé cette course <em>La Passem! en référence à la course organisée par l’association Ligams en Gascogne crée en 2016 et en adhérent à la charte Ligams / La Passem</em></p>"
            },
            "oc": {
                "title": "<h1>Nòstre projècte</h1>",
                "text": "<p>Divèrsas accions servisson ja la lenga, dins los domenis de l'ensenhament, del cant, de la dança, de la musica, de la literatura, dels mèdias, de l'espòrt, de l'economia o encara de la politica.</p><p>Una manca es sovent ressentida : lo del ligant, del ligam.</p><p><em>Ligams Tarn</em> vòl ajudar a crear aquel ligam en organizant un eveniment bèl que permetrà de rendre visible l'objectiu comun : Far viure e trasmetre la lenga occitana.</p><p>Serà una corsa relai per tot lo país tarnés.</p><p>Avèm nommat aquela corsa LA Passem! en referéncia a la corsa organizada en Gasconha per l'associacion «&nbsp;Ligams&nbsp;»&nbsp;pel primier còp en 2016 e en aderent a la carta Ligams / La Passem</p>"
            }
        },
        {
            "fr": {
                "title": "<h1>La <em>lenga occitana</em></h1>",
                "text": "<p>La langue est un vecteur d’identité. L’occitan est la langue de notre territoire et la connaissance de ses racines permet à chacun de mieux se situer dans notre société mondialisée. Elle est aussi un tremplin vers les autres et vers le monde.</p><p>La langue est la pierre angulaire de la culture et du patrimoine, elle est une richesse pédagogique, une valeur sociale, un lien entre les générations et un plus pour l’économie locale.</p><p>La diversité est une richesse! Soutenir une langue c’est agir en faveur de l’ensemble des langues, en faveur de la culture universelle dans sa diversité.</p>"
            },
            "oc": {
                "title": "<h1>La lenga occitana</h1>",
                "text": "<p>La lenga es un vector d'identitat. L'occitan es la lenga de nòstre territòri e la coneissença de sas rasigas permet a cadun de melhor se situar dins nòstra societat mondializada. Es tanben un trampolin cap als autres e cap al mond.</p><p>La lenga es la pèira angulara de la cultura e del patrimòni, es una riquesa pedagogica, una valor sociala, un ligam entre las generacions e un plus per l'economia locala.</p><p>La diversitat es una riquesa! Sostenir una lenga es agir al benefici de l'ensemble de las lengas, al benefici de la cultura universala dins sa diversitat.</p>"
            }
        },
        {
            "fr": {
                "title": "<h1>La situation de la langue occitane</h1>",
                "text": "<p>Elle est parlée sur la plus grande partie du sud de la France, mais également en dehors du territoire français. En Espagne, dans le Val d’Aran, elle est langue co-officielle avec le catalan et l’espagnol. En Italie, dans une douzaine de vallées alpines, elle est reconnue comme langue historique par la République italienne et un statut juridique définit son utilisation dans l’enseignement, la vie publique et les médias.</p><p>Elle est caractérisée par sa diversité linguistique et par l’intercompréhension entre ses différents parlers : languedocien, gascon, provençal, limousin, auvergnat et vivaro-alpin.</p><p>Sur l’ensemble du territoire occitan près de la moitié de la population possède des compétences passives, c’est à dire qu’elle comprend la langue et aujourd’hui si son emploi recule elle est reparlée par les plus jeunes grâce au développement de l’enseignement bilingue.</p>"
            },
            "oc": {
                "title": "<h1>La situacion de la lenga occitana</h1>",
                "text": "<p>Es parlada sus la mai granda partida del sud de França, mas egalament en defòra del territòri francés. en Espanha, dins la Val d'Aran, es lenga cooficiala amb lo catalan e l'espanhòl, en Itàlia, dins una dotzena de vals alpinas, es reconeguda coma lenga istorica per la Republica italiana e un estatut juridic definís son utilizacion dins l'ensenhament, la vida publica e los mèdias.</p><p>Es caracterizada per sa diversitat lingüistica e per l'intercompreneson entre sos diferents parlars : lengadocian, gascon, provençal, lemosin, auvernhat e vivaroalpenc.</p><p>Sus l'ensemble del territòri occitan près de la mitat de la populacion possedís de competéncias passivas, es a dire que compren la lenga e uèi se son emplec recula es tornada parlar pels mai joves gràcias al desvolopament de l'ensenhament bilingüe.</p>"
            }
        },
        {
            "fr": {
                "title": "<h1>Soutien de la population</h1>",
                "text": "<p>72% de la population française est favorable à la reconnaissance officielle des langues dites régionales et 64% des occitans trouvent dommage que l’occitan ne soit pas plus encouragé (enquête Sociovision de nov 2021) 14 % des tarnais le parlent, 28 % le comprennent et près de <strong>8 personnes enquêtées sur 10 se disent favorables à des actions publiques en sa faveur</strong>. (enquête OPLO / Occitanie de 2020)</p><p>Un début de politique linguistique est mené par le Conseil régional, le Conseil départemental et la plupart des communes.</p><p>Le Tarn possède aujourd’hui 13 écoles ou classes bilingues, associatives comme les <a href=\"https://calandreta.net/fr/accueil/\" target=\"_blank\"><em>Calandretas</em></a>, ou publiques, 23 collèges avec option ou section occitan et 8 lycées avec option ou section occitan.</p><p>Cependant, les sociolinguistes estiment que pour qu’une langue vive il est nécessaire qu’un tiers de la population au moins, par génération, la parle.</p><p>La transmission familiale étant majoritairement rompue, l’urgence est de poursuivre le développement de son enseignement et la normalisation de son emploi dans la vie quotidienne pour la transmettre avec l’énergie de chacun et le soutien des pouvoirs publics.</p>"
            },
            "oc": {
                "title": "<h1>Sosten de la populacion</h1>",
                "text": "<p>72% de la populacion francesa es favorabla a la reconeissença oficiala de las lengas dichas regionalas e 64% dels occitans tròban damatge que l'occitan siá pas mai encoratjat (enquèsta Sociovision de nov 2021) 14&nbsp;% dels tarneses o parlan, 28&nbsp;% o comprenon e près de <strong>8 personas enquestadas sus 10 se dison favorablas a d'accions publicas en sa favor.</strong> (enquèsta OPLO / Occitània de 2020).</p><p>Una debuta de politica lingüistica es menada pel Conselh regional, lo Conselh despartamental e la màger part de las comunas.</p><p>Tarn possedís uèi 13 escòlas o classas bilinguas, associativas coma las <a href=\"https://calandreta.net/fr/accueil/\" target=\"_blank\"><em>Calandretas</em></a>, o publicas, 23 collègis amb opcion o seccion occitan e 8 licèus amb opcion o seccion occitan.</p><p>Pasmens, los sociolingüistas estiman que per qu’una lenga viva, fa besonh qu'un tèrç de la populacion almens, per generacion, la parla.</p><p>La trasmission familiala essent majoritàriament rompuda, l'urgéncia es de perseguir lo desvolopament de son ensenhament e la normalizacion de son emplec dins la vida vidanta per la trasmetre amb l'energia de cadun e lo sosten dels poders publics.</p>"
            }
        }
    ]
};

export default function Home() {

    return (<Stack gap={0} py={"xl"}>
        <ActuCarousel/>
        <Container fluid className={classes.section}>
            <Container className={classes.container} fluid>
                <MultiLingualParagraph {...data.paragraphs[0]} />
            </Container>
        </Container>
        <img alt="" src={"./banner1.jpg"} style={{objectPosition: "0 30%"}} className={classes.banner}/>
        <Container fluid className={classes.sectionBlue}>
            <Container className={classes.container} fluid>
                <MultiLingualParagraph {...data.paragraphs[1]} />
            </Container>
        </Container>
        <Container fluid className={classes.section}>
            <Flex direction={{base: "column", md: "row"}} align={"center"}>
                <Center style={{flex: 2}} m={"xl"}>
                    <MultiLingualParagraph {...data.paragraphs[2]} />
                </Center>
                <img alt="" src={"./temoins.jpg"} className={classes.sideImage}/>
            </Flex>
        </Container>
        <Container fluid className={classes.sectionBlue}>
            <Flex direction={{base: "column", md: "row"}} align={"center"}>
                <img alt="" src={"./korrika.jpg"} className={classes.sideImage}/>
                <Center style={{flex: 1}} m={"xl"}>
                    <MultiLingualParagraph {...data.paragraphs[3]} />
                </Center>
            </Flex>
        </Container>
        <Container fluid className={classes.section}>
            <Flex direction={{base: "column", md: "row"}} align={"center"}>
                <Center style={{flex: 1}} m={"xl"}>
                    <MultiLingualParagraph {...data.paragraphs[4]} />
                </Center>
                <img alt="" src={"./la-passem-logo.png"} className={classes.sideImage}/>
            </Flex>
        </Container>
        <Container fluid className={classes.sectionBlue}>
            <Container className={classes.container} fluid>
                <MultiLingualParagraph {...data.paragraphs[5]} />
            </Container>
        </Container>
        <Container fluid className={classes.sectionOccitana}>
            <Flex direction={{base: "column", md: "row"}} align={"center"}>
                <Center style={{flex: 1}} m={"xl"}>
                    <MultiLingualParagraph {...data.paragraphs[6]} />
                </Center>
                <img alt="" src={"./Flag_of_Occitania.svg"} className={classes.sideImage}/>
            </Flex>
        </Container>
        <Container fluid className={classes.sectionBlue}>

            <Container className={classes.container} fluid>
                <MultiLingualParagraph {...data.paragraphs[7]} />
            </Container>
        </Container>
        <Container fluid className={classes.section}>
            <Container className={classes.container} fluid>
                <MultiLingualParagraph {...data.paragraphs[8]} />
            </Container>
        </Container>
    </Stack>);
}
