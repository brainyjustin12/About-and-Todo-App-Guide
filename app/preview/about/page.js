export const metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <div>
      <section className="hero">
        <span className="badge">Frontend page</span>
        <h1>About Me</h1>
        <p>
          This sample page shows the kind of personal introduction students will create in their own project.
        </p>
      </section>

      <div className="grid section-block">
        <section className="card">
          <h2>Who you are</h2>
          <p>
            Hello. My name is Aline. I am a student who enjoys learning web development and building useful websites.
          </p>
        </section>

        <section className="card">
          <h2>What you like</h2>
          <p>
            I like coding, listening to music, playing football, and learning how websites work from frontend to backend.
          </p>
        </section>

        <section className="card">
          <h2>Where you are from</h2>
          <p>
            I am from Kigali, Rwanda. I enjoy sharing ideas with friends and learning technology that can solve real problems.
          </p>
        </section>
      </div>
    </div>
  );
}
