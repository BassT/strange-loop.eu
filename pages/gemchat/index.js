import Head from "next/head";
import styles from "../../styles/Home.module.css";

export default function EmissionTracker() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Gemchat</title>
        <meta
          name="description"
          content="An AI agent to make local council minutes more accessible."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>Gemchat</h1>

        <p className={styles.description}>
          An AI agent to make local council minutes more accessible.
        </p>

        <p>
          <a className={styles.card} href='https://gemchat.strange-loop.eu'>
            <b>Try it out &rarr;</b>
          </a>
        </p>
      </main>

      <footer className={styles.footer}>SR StrangeLoop UG</footer>
    </div>
  );
}
