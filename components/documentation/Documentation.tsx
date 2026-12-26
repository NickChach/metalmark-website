import DocsNavigation from "@/components/docs-navigation/DocsNavigation";
import { gettingStarted } from "./GettingStarted";
import { projectAnalysis } from "./ProjectAnalysis";
import { changeAnalysis } from "./ChangeAnalysis";
import { frameworks } from "./Frameworks";
import { resources } from "./Resources";
import styles from "./documentation.module.css";

const chapters = [gettingStarted, projectAnalysis, changeAnalysis, frameworks, resources];
const navigation = chapters.map(({ title, topics }) => ({
  title,
  topics: topics.map(({ id, title }) => ({ id, title })),
}));

export default function Documentation() {
  return (
    <main className={`wrap ${styles.docs}`}>
      <DocsNavigation chapters={navigation} />
      <article>
        <h1>Metalmark Docs</h1>
        {chapters.flatMap(({ topics }) =>
          topics.map(({ id, title, content }) => (
            <section id={id} key={id}>
              <h2><a href={`#${id}`}>{title}</a></h2>
              {content}
            </section>
          ))
        )}
      </article>
    </main>
  );
}
