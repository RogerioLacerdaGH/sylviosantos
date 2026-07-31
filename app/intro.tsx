import SSMark from "./components/ss-mark";
import styles from "./intro.module.css";

export default function Intro() {
  return (
    <div className={styles.overlay} aria-hidden="true">
      {/* O palco existe para separar as animações: o fundo fica opaco e some
          só no fim, o palco é que faz o fade e a escala da marca. Animar o
          próprio SSMark colidiria com o translateY de centragem ótica dele. */}
      <div className={styles.stage}>
        <SSMark className={styles.mark} />
      </div>
    </div>
  );
}
