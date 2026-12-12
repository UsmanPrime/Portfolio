const About = () => (
  <section id="about" aria-labelledby="about-heading" className="section-standard about-section">
    <div className="layout-container">
      <div className="content-standard about-brief">
        <div className="about-copy">
          <h2 id="about-heading" className="section-title">About</h2>
          <p>I study cybersecurity at FAST NUCES Islamabad and build software around real security problems. My work spans source-code protection, endpoint detection, and secure application design.</p>
          <p>I serve as Head of Operations at Cyber Space Legion and help run cybersecurity events and workshops.</p>
          <p className="about-direction">I want to learn how to secure the cloud systems that apps depend on.</p>
        </div>
        <dl className="about-facts">
          <div><dt>Education</dt><dd>BS Cyber Security, Class of 2028</dd></div>
          <div><dt>Based in</dt><dd>Islamabad, Pakistan</dd></div>
          <div><dt>Focus</dt><dd>Security engineering and backend development</dd></div>
        </dl>
      </div>
    </div>
  </section>
);

export default About;
