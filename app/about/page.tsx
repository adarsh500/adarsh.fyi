import styles from '../blog/blog.module.scss';

const About = () => (
  <main className={`${styles.page} slide-enter-content`}>
    <h1 className="mb-6 text-5xl font-extrabold text-dark-primary mobile:text-4xl mobile:font-bold">
      About Me
    </h1>
    <div className={`${styles.prose} slide-enter-content`}>
      <p>
        I'm a 24 y/o frontend engineer from Bangalore, India. I'm currently
        working as a Software Engineer 2 at{' '}
        <a href="https://rubrik.com/" target="_blank" rel="noreferrer">
          Rubrik
        </a>
        .
      </p>

      <p>There are a bunch of things that i'm interested in besides tech.</p>
      <ul>
        <li>
          I'm into watches and have a bunch of them now. I absolutely love dive
          watches and those with integrated bracelets.
        </li>
        <li>
          I've developed an indulgence for fragrances and have a small but a
          growing collection of fragrances.
        </li>
        <li>
          I'm very much into star-wars. At any given point of time there is a
          20% chance that i'll make a star-wars quote or a reference.
        </li>
        <li>I travel frequently, most recently to Japan.</li>
        <li>
          I go bouldering, and explore the trails and treks near Bangalore.
        </li>
        <li>
          I'm always trying out new places to eat and new cuisines. I experiment
          in the kitchen too, you can call me sasta Gordon Ramsay.
        </li>
        <li>
          When i'm not doing any of these, you'll either find me running or
          skateboarding at cubbon park or lifting weights at the gym.
        </li>
      </ul>

      <p>
        If you have an interesting project or just want to say hi, feel free to
        reach out to me via my socials or through my mail.
      </p>
    </div>
  </main>
);

export default About;
