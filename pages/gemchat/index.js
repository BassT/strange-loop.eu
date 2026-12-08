import Head from "next/head";
import Link from "next/link";
import styles from "../../styles/Home.module.css";

export default function Gemchat() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Gemchat</title>
        <meta
          name="description"
          content="An AI agent to make local council minutes more accessible. Gemchat is currently offline."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>Gemchat</h1>

        <p className={styles.description}>
          An AI agent to make local council minutes more accessible.
        </p>

        <p className={styles.offlineBanner}>Gemchat is currently offline</p>

        <p className={styles.note}>
          The Gemchat service is permanently offline and no longer processes
          data.
        </p>

        <p>
          <Link href="/gemchat/privacy" className={styles.textLink}>
            Privacy policy
          </Link>
        </p>
      </main>
    </div>
  );
}
