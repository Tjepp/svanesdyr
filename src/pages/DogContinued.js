import styled from 'styled-components';
import {
  PuppyContinuedFive,
  PuppyContinuedFour,
  PuppyContinuedOne,
  PuppyContinuedSix,
  PuppyContinuedThree,
  PuppyContinuedTwo,
} from '../assets';
import {
  Banner,
  BreadCrumps,
  Column,
  ContactPopUp,
  EasyMeList,
  Image,
  MetaDogContinued,
  Page,
  Row,
  StyledLink,
  Text,
  TextList,
  Title,
  TitleColor,
} from '../components';
import Responsive from '../components/layout/Responsive';
import DogMenu from '../components/menu/DogMenu';

const ContinuedProgram = [
  'Det stærke indkald',
  'Følge med på gåtur: Lineføring',
  'Bagpartskontrol og på-plads indlæring',
  'Hilse pænt / ikke hoppe op af mennesker',
  'Positiv indlæring af et stop ord som "nej"',
  'Indlæring af at gå i kurven / falde til ro på signal',
  'Træning af rolige gåture omkring andre hunde og mennesker',
];

const PuppyBenefits = [
  'Gode muligheder for socialisering og leg under kontrollerede forhold',
  'Personlig sparring omkring din hund og jeres hverdag sammen',
  'Hele 6 lektioners træning med ugentligt møde',
  'Max 4 andre holdkammerater, så der er god tid til dig',
  'Adgang til online bibilotek med skriftlige trin-for-trin guides, så det er let at øve hjemme',
  'Udleveret en klikker til valgfrit brug i træningen',
];

const DogContinued = () => (
  <Page>
    <MetaDogContinued />
    <Banner text="Hundehold i Nim, nær Horsens">
      <BreadCrumps currentPage="Fortsætterhold" />
    </Banner>
    <Background>
      <Row marginTop="25px" marginBottom="45px">
        <Column widthPercentage="20%">
          <Title text="Udbud af hundehold" showHorizontalRuler />
          <DogMenu />
        </Column>
        <Column widthPercentage="75%">
          <Title text="Fortsætterhold for hvalpe i Nim, nær Horsens" showHorizontalRuler />
          <Text>
            Ønsker du at fortsætte det gode samarbejde og succesoplevelserne med din hvalp, så er du
            kommet til rette sted!
          </Text>
          <Text>
            Hvalpe-fortsætterholdet tager udgangspunkt i at din hvalp kan basisøvelser som at give
            kontakt, sit og dæk.
            <br />
            Vi arbejder videre med basisøvelserne, træner lineføring og plads, samt lægger fokus på
            det stærke indkald og god selvkontrol omkring andre hunde og mennesker.
          </Text>
          <Text>
            Al træning foregår med{' '}
            <StyledLink to="/minemetoder"> belønningsbaserede træningsmetoder</StyledLink>, hvor vi
            bruger klikker eller "dygtig" til at markere korrekt adfærd og belønner hvalpen med mad
            og leg. Hvis din hvalp laver fejl hjælper vi den ved at gøre opgaven nemmere og mere
            letforståelig. Alle bliver sat op til succes.
          </Text>
          <Text>
            <b>Træningsprogram for holdet</b>
            <br />I løbet af vores 6 mødegange sammen vil vi komme igennem følgende:
            <TextList texts={ContinuedProgram} />
          </Text>
          <Text>
            <b>Hvad kan du forvente at få med?</b>
            <br />
            Ved deltagelse på Hvalpe-fortsætterholdet får du:
            <TextList texts={PuppyBenefits} />
          </Text>
          <Text>
            Der er afsat tid til kontrolleret leg til timerne, hvilket giver mulighed for at tage
            hensyn til den enkelte hund. Her får du indsigt i hvad der er passende leg mellem
            hundene og hvilke signaler der gives, når din eller en anden hund siger stop. Du lærer
            at kontrollere legen på hundenes præmisser.
          </Text>
          <Text>
            <b>Træningsplads</b>
            <br />
            Jeg afholder træning på følgende adresse: Horsensvej 31, Nim, 8740 Brædstrup
            <br />
            Træningen foregår som udgangspunkt udendørs, men ved slem vind, regn eller frost går vi
            indendørs.
          </Text>
          <br />

          <Title text="Holdstart for Hvalpe-Fortsætterholdet" showHorizontalRuler />
          <TitleColor text="Din investering: 1295 kr." />
          <Text>
            i at få en lydig og opmærksom unghund, der kan holde fokus, selv med teenagehjernen i
            spil.
          </Text>
          <Text italic>Bemærk betaling er bindende og beløb refunderes ikke.</Text>
          <br />
          <Title text="Kommende hold:" />
          <EasyMeList src="https://ezme.io/x/x1S/k3z3" />
          <br />
          <Title
            color="#872f35"
            text="Næste holdstart er 2028, da Svanes Dyr holder midlertidigt lukket resten af 2027"
          />
          {/* <Title color="#872f35" text="Næste holdstart oprettes på efterspørgsel." /> */}
          {/* <Title text="Ønsker du en plads? Så smid mig en mail og få fortrinsret til tilmelding:" /> */}
          <Text>
            Oplever du holdene er fyldt op, eller søger du holdstart på et andet tidspunkt skriver
            jeg dig hjertens gerne på venteliste til næste ledige plads. <b>Bemærk</b> at jeg{' '}
            <i>ikke</i> kan garantere dig en plads til næste opstart, selvom du noteres på min
            venteliste. Kursister der allerede går hos mig har førsteprioritet til en plads.
            Derefter åbner jeg op for ventelisten.
          </Text>
          <Text>
            Vil du skrives op til næste opstart, så smid mig en besked om dit holdønske her:
          </Text>
          {/* <Title color="#872f35" text="Jeg afholder i øjeblikket ferie og er tilbage på kontoret igen den 18. september. Du får hurtigst muligt svar herefter." /> */}
          <ContactPopUp text="Ja tak! Skriv mig på venteliste" />
          <br />
          <br />

          <Title text="Stemningsbilleder fra fortsætterhold" showHorizontalRuler />
          <Row>
            <Column>
              <Image
                src={PuppyContinuedOne}
                alt="Lagotto romagnolo unghund ligger roligt på tæppe under fortsætterhold"
              />
            </Column>
            <Column>
              <Image
                src={PuppyContinuedTwo}
                alt="Lille hvid malteser hvalp står på podium og giver kontakt"
              />
            </Column>
            <Column>
              <Image
                src={PuppyContinuedThree}
                alt="Cairn terrier hvalp balancerer på træningsvippe under motorik"
              />
            </Column>
          </Row>
          <Row>
            <Column>
              <Image
                src={PuppyContinuedFour}
                alt="Kursister står spredt på træningsplads under hvalpetræning"
              />
            </Column>
            <Column>
              <Image
                src={PuppyContinuedFive}
                alt="To hunde leger sammen på græsset under legestue"
              />
            </Column>
            <Column>
              <Image
                src={PuppyContinuedSix}
                alt="Kooikerhondje unghund giver opmærksom kontakt under indkaldstræning"
              />
            </Column>
          </Row>
        </Column>
      </Row>
    </Background>
  </Page>
);

export default DogContinued;

const Background = styled.div`
  background: #fff;
  display: flex;
  justify-content: center;
  flex-direction: column;
  ${Responsive.media.tablet`
    padding: 15px;
  `}
`;
