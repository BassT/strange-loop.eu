import Head from "next/head";
import styles from "../styles/Home.module.css";

export default function Impressum() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Impressum | SR StrangeLoop UG</title>
        <meta
          name="description"
          content="Impressum der SR StrangeLoop UG (haftungsbeschränkt)."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.legal} lang="de">
        <h1>Impressum</h1>

        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          SR StrangeLoop UG (haftungsbeschränkt)
          <br />
          Schauinslandstraße 9
          <br />
          76199 Karlsruhe
          <br />
          Deutschland
        </p>

        <p>Vertreten durch den Geschäftsführer: Sebastian Richter</p>

        <h2>Kontakt</h2>
        <p>
          E-Mail:{" "}
          <a href="mailto:strange-loop@posteo.de">strange-loop@posteo.de</a>
        </p>

        <p>
          Registergericht: Amtsgericht Mannheim, Registernummer: HRB 730448
        </p>

        <p>
          Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV: Sebastian
          Richter, Anschrift wie oben.
        </p>

        <h2>Verbraucherstreitbeilegung</h2>
        <p>
          Wir sind nicht bereit und nicht verpflichtet, an
          Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
          teilzunehmen (§ 36 VSBG).
        </p>
      </main>
    </div>
  );
}
