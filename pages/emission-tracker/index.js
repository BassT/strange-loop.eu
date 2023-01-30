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

        <p>
          <a href='https://play.google.com/store/apps/details?id=de.strangeloop.emissiontracker'>
            <img style={{ width: 300 }} alt='Get it on Google Play' src='https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png'/>
          </a>
        </p>
      </main>

      <footer className={styles.footer}>SR StrangeLoop UG</footer>
    </div>
  );
}
