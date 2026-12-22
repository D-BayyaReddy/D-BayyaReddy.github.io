import Image from "next/image";
import { Maximize2 } from "lucide-react";
import type { Walkthrough } from "@/lib/walkthroughs";
import styles from "./ProjectWalkthrough.module.css";

export default function ProjectWalkthrough({ demo }: { demo: Walkthrough }) {
  return (
    <section id="walkthrough" className={styles.walkthrough} aria-labelledby="walkthrough-title">
      <div>
        <p className="eyebrow">{demo.source}</p>
        <h2 id="walkthrough-title">{demo.title}</h2>
        <p>{demo.description}</p>
      </div>
      <ol className={styles.steps}>
        {demo.steps.map(({ title, description, screenshot, output }, index) => (
          <li key={title} className={styles.step}>
            <div className={styles.stepHeading}>
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </div>
            {screenshot && (
              <figure className={styles.figure} data-shape={screenshot.height > screenshot.width ? "portrait" : "landscape"}>
                <a href={screenshot.src} target="_blank" rel="noreferrer" aria-label={`Open full screenshot: ${screenshot.alt} (new tab)`}>
                  <Image src={screenshot.src} alt={screenshot.alt} width={screenshot.width} height={screenshot.height} />
                  <span className={styles.expand} aria-hidden="true"><Maximize2 size={17} /></span>
                </a>
              </figure>
            )}
            {output && <pre className={styles.output} tabIndex={0}><code>{output}</code></pre>}
          </li>
        ))}
      </ol>
    </section>
  );
}
