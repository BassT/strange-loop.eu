import Head from "next/head";
import styles from "../../styles/Home.module.css";

const chartStyle = { background: "#21313C", border: "none", borderRadius: 2, boxShadow: "0 2px 10px 0 rgba(70, 76, 79, .2)"};

export default function GoodTimes() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Good Times</title>
        <meta
          name="description"
          content="Analyse the share of renewable energies and shift plannable 
                consumption to favourable times."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>Good Times</h1>

        <p className={styles.description}>
          Analyse the share of renewable energies and shift plannable
          consumption to favourable times.
        </p>

        <p>
          <iframe
            style={chartStyle}
            width={640}
            height={480}
            src="https://charts.mongodb.com/charts-project-0-fualn/embed/charts?id=63d83489-e88d-4225-8af7-4167a59a7d3d&maxDataAge=300&theme=dark&autoRefresh=true&attribution=false"
          ></iframe>
        </p>
      </main>

      <footer className={styles.footer}>SR StrangeLoop UG</footer>
    </div>
  );
}
