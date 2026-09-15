import { Reveal } from "../Motion";
import { Plus } from "../Icons";
import { faqs } from "@/lib/content";

/* Native <details> so every answer is in the DOM on first load — crawlable by
   search engines and easy for AI assistants to extract, no JS required. */
export function Faq() {
  return (
    <section className="section faq" id="faq">
      <div className="wrap">
        <Reveal className="head head--center">
          <span className="eyebrow eyebrow--center">Answers</span>
          <h2 className="h2">
            Questions, <span className="gt">answered.</span>
          </h2>
          <p className="lead">
            The essentials on what we build, how we work, and what you walk away owning.
          </p>
        </Reveal>

        <Reveal className="faq__list" as="div">
          {faqs.map((f, i) => (
            <details className="faq__item" key={f.q} open={i === 0}>
              <summary className="faq__q">
                <span>{f.q}</span>
                <span className="faq__ico" aria-hidden="true">
                  <Plus />
                </span>
              </summary>
              <div className="faq__a">
                <p>{f.a}</p>
              </div>
            </details>
          ))}
        </Reveal>

        <Reveal className="faq__foot" as="p">
          Still weighing it up?{" "}
          <a href="#contact" className="tlink">
            Ask us directly
          </a>
        </Reveal>
      </div>
    </section>
  );
}
