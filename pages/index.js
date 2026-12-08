import Head from "next/head";
import Link from "next/link";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>SR StrangeLoop UG</title>
        <meta
          name="description"
          content="Explore the projects of SR StrangeLoop UG."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>SR StrangeLoop UG</h1>

        <p className={styles.description}>Explore the projects</p>

        <div className={styles.grid}>
          <Link legacyBehavior href="/gemchat">
            <a className={styles.card}>
              <h2>Gemchat</h2>
              <p>
                An AI agent to make local council minutes more accessible.
              </p>
              <p className={styles.offline}>Gemchat is currently offline</p>
            </a>
          </Link>
        </div>

        <p className={styles.description}>Former projects</p>

        <div className={styles.grid}>
          <Link legacyBehavior href="#">
            <a className={styles.inactiveCard}>
              <h2>Emission Tracker &rarr;</h2>
              <p>
                Track your CO2 emissions including transport, food, housing and
                products &amp; services.
              </p>
            </a>
          </Link>
        </div>

        <div className={styles.grid}>
          <Link legacyBehavior href="#">
            <a className={styles.inactiveCard}>
              <h2>Good Times &rarr;</h2>
              <p>
                Analyse the share of renewable energies and shift plannable
                consumption to favourable times.
              </p>
            </a>
          </Link>
        </div>
      </main>
    </div>
  );
}
