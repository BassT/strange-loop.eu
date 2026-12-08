import "../styles/globals.css";
import Footer from "../components/Footer";
import styles from "../styles/Home.module.css";

function MyApp({ Component, pageProps }) {
  return (
    <div className={styles.shell}>
      <div className={styles.shellBody}>
        <Component {...pageProps} />
      </div>
      <Footer />
    </div>
  );
}

export default MyApp;
