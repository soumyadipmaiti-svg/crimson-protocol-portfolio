export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <header className="sec-head reveal">
        <span className="mono sec-index">03 — SKILLS</span>
        <h2 id="skills-title">The toolkit.<br /><em>Honest edition.</em></h2>
      </header>

      <div className="skills-grid">
        <article className="skill-group reveal">
          <span className="mono">01</span>
          <h3>Programming Languages</h3>
          <ul>
            <li>Python <small>scripts, data, AI experiments</small></li>
            <li>JavaScript <small>vanilla JS, DOM, canvas</small></li>
            <li>TypeScript <small>typed React components</small></li>
            <li>HTML &amp; CSS <small>structure, layout, responsive design</small></li>
          </ul>
        </article>
        <article className="skill-group reveal">
          <span className="mono">02</span>
          <h3>AI &amp; Machine Learning</h3>
          <ul>
            <li>Python for ML <small>NumPy basics, model practice</small></li>
            <li>AI agents <small>pair-building, prompting</small></li>
            <li>AI tools <small>be10X workshop trained</small></li>
            <li>ML foundations <small>currently learning</small></li>
          </ul>
        </article>
        <article className="skill-group reveal">
          <span className="mono">03</span>
          <h3>Web Development</h3>
          <ul>
            <li>React.js <small>components, hooks, routing</small></li>
            <li>Vite &amp; Tailwind <small>build setup, styling</small></li>
            <li>Responsive UI <small>mobile-first layouts</small></li>
            <li>Web audio &amp; voice <small>as used in VayuVarta</small></li>
          </ul>
        </article>
        <article className="skill-group reveal">
          <span className="mono">04</span>
          <h3>Tools &amp; Technologies</h3>
          <ul>
            <li>Git &amp; GitHub <small>version control</small></li>
            <li>Python tooling <small>pip, virtual environments</small></li>
            <li>AI coding agents <small>idea to launch</small></li>
            <li>DevTools <small>browser debugging</small></li>
          </ul>
        </article>
      </div>
    </section>
  );
}
