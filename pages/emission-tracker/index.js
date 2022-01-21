import Head from "next/head";
import styles from "../../styles/Home.module.css";

export default function EmissionTracker() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Emission Tracker</title>
        <meta
          name="description"
          content="Track your CO2 emissions including transport, food, housing and
              products & services."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>Emission Tracker</h1>

        <p className={styles.description}>
          Track your CO2 emissions including transport, food, housing and
          products &amp; services.
        </p>
      </main>

      <footer className={styles.footer}>SR StrangeLoop UG</footer>
    </div>
  );
}
