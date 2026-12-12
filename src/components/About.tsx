const About = () => (
  <section id="about" aria-labelledby="about-heading" className="section-dense">
    <div className="layout-container">
      <div className="content-standard about-brief">
        <div className="about-portrait panel-static">
          <picture>
            <source type="image/avif" srcSet="/portrait/usman-192.avif 192w, /portrait/usman-384.avif 384w" sizes="(max-width: 567px) 68px, (max-width: 1066px) 12vw, 128px" />
            <source type="image/webp" srcSet="/portrait/usman-192.webp 192w, /portrait/usman-384.webp 384w" sizes="(max-width: 567px) 68px, (max-width: 1066px) 12vw, 128px" />
            <img src="/portrait/usman-192.jpg" srcSet="/portrait/usman-192.jpg 192w, /portrait/usman-384.jpg 384w" sizes="(max-width: 567px) 68px, (max-width: 1066px) 12vw, 128px" loading="lazy" decoding="async" width={192} height={192} alt="Usman Ibrahim" />
          </picture>
        </div>
        <div>
          <h2 id="about-heading" className="section-title">About</h2>
          <p>I study Cyber Security at FAST NUCES Islamabad and expect to graduate in 2028. I build secure web applications and work on endpoint detection, SIEM, and digital forensics.</p>
          <p>At NetraLink Solutions, I worked on analytics and audit for a DNS firewall. At ITSOLERA, I deployed Wazuh and Elastic, wrote detections, and automated alerts. I now serve as Head of Operations at Cyber Space Legion.</p>
        </div>
      </div>
    </div>
  </section>
);

export default About;
