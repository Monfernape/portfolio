import Image from "next/image";
import profileData from "../public/content/profileData.json";

type ProfileProps = { cv: typeof profileData };

export default function Profile({ cv }: ProfileProps) {
  const { contact } = cv;
  return (
    <div id="usman-simple">
      <div className="us-page">
        <header>
          <Image className="us-photo" src={cv.general.profilePhoto} width={92} height={92} sizes="92px" priority alt="Usman Khalil" />
          <h1>{cv.greeting}</h1>
          <div className="us-hello">{cv.intro.map((text) => <p key={text}>{text}</p>)}</div>
          <nav aria-label="Personal site links">
            <a href="#us-work">work</a>
            <a href="#us-writing">writing</a>
            <a href={contact.twitter} target="_blank" rel="noopener noreferrer">twitter</a>
            <a href={`mailto:${contact.email}`}>email</a>
          </nav>
        </header>
        <main>
          <section id="us-work" aria-labelledby="us-work-heading">
            <h2 id="us-work-heading">work</h2>
            {cv.work.map((story) => (
              <article key={story.id} aria-labelledby={story.id}>
                <h3 id={story.id}>{story.title}</h3>
                {story.paragraphs.map((text) => <p key={text}>{text}</p>)}
                {story.details && <details>
                  <summary>{story.details.summary}</summary>
                  {story.details.steps.length > 0 && <ol>{story.details.steps.map((step) => <li key={step}>{step}</li>)}</ol>}
                  {story.details.paragraphs.map((text) => <p key={text}>{text}</p>)}
                </details>}
              </article>
            ))}
            {cv.support.map((item) => <div key={item.title}>
              <h3>{item.title}</h3>
              {item.paragraphs.map((p) => <p key={p.text} className={p.note ? "us-note" : undefined}>{p.text}</p>)}
            </div>)}
          </section>
          <section id="us-writing" aria-labelledby="us-writing-heading">
            <h2 id="us-writing-heading">some writing</h2>
            <ul className="us-writing">
              {cv.writing.map((post) => <li key={post.url}>
                <a href={post.url} target="_blank" rel="noopener noreferrer">{post.title}</a>{" "}
                <span className="us-year">· {post.year}</span>
              </li>)}
            </ul>
          </section>
          <section aria-labelledby="us-contact-heading">
            <h2 id="us-contact-heading">{contact.heading}</h2>
            <p>{contact.intro}</p>
            <p>
              <a className="us-email" href={`mailto:${contact.email}`}>{contact.email}</a><br />
              <span className="us-contact-line">or find me on <a href={contact.twitter} target="_blank" rel="noopener noreferrer">twitter</a></span><br />
              <span className="us-contact-line">or <a href={contact.loom} target="_blank" rel="noopener noreferrer">{contact.loomLabel}</a></span>
            </p>
          </section>
        </main>
        <footer>{cv.general.displayName} · {cv.general.location} · <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a></footer>
      </div>
    </div>
  );
}
