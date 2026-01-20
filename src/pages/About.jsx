import React from "react";
import fatlindImg from "../images/Fatlind.jpg";
import hassanImg from "../images/Hassan.jpg";

const About = () => {
  return (
    <section className="about-container">
      <h2>Über uns</h2>
      <p>Yo unc. Wir sind Fatlind Useini und Hassan Alayan. Wir sind extrem cool. Weil wir so tuff sind, haben wir einen Open Source Crypto Tracker erstellt.</p>
        <p> Diese super, tolle Website wurde von zwei Magier aus der endlosen Leere erstellt. Mit ihren Kräften wollten sie die Crypto-Society revolutionieren. Und das mit Erfolg.</p>
        <p>Ladies and Gentlemen: Fatlind Useini und Hassan Alayan 👏👏👏</p>
        <div className="the-images">
            <div className="first-image">
                <h4>Fatlind Useini</h4>
                <img src={fatlindImg} width="200px" height="200px" />
                <br/>
                <br/>
                <button className="email1" onClick={() => window.location.href = "mailto:fatlind.useini@lernende.bbw.ch"}>Kontaktieren</button>
            </div>

            <div className="second-image">
                <h4>Hassan Alayan</h4>
                <img src={hassanImg} width="200px" height="200px"/>
                <br/>
                <br/>
                <button className="email2" onClick={() => window.location.href = "mailto:hassan.alayan@lernende.bbw.ch"}>Kontaktieren</button>
            </div>
        </div>

    </section>
  );
};

export default About;
