import './About.css'

const About = function () {
    return (
        <section className="container about" id="about">
            <p className="about__pre-title">01</p>
            <h2 className="about__title">About me</h2>
            <p className="about__desc">I’ve been learning frontend for about two years, and I enjoy every part of it: responsive layouts, animations and interactivity, JavaScript logic and making interfaces comfortable to use. I’m looking for a job or internship and freelance projects — and this site is also my personal portfolio.</p>
            <ul className="about__highlights">
                <li className="about__highlight">
                    <p>2 years</p>
                    <p>learning frontend</p>
                </li>
                <li className="about__highlight">
                    <p>Mobile First</p>
                    <p>approach</p>
                </li>
                <li className="about__highlight">
                    <p>Open to work</p>
                    <p>intership & freelance</p>
                </li>
            </ul>
        </section>
    )
}

export default About;
