// Sprout website — app shell
(function () {
  const { Header, Hero, Programs, Approach, Gallery, Testimonials, EnrollSection, Footer, EnrollModal } = window;

  function App() {
    const [enroll, setEnroll] = React.useState(false);
    const open = () => setEnroll(true);

    React.useEffect(() => {
      window.lucide && window.lucide.createIcons();
    });

    return (
      <React.Fragment>
        <Header onEnroll={open} />
        <main>
          <Hero onEnroll={open} />
          <Programs />
          <Approach />
          <Gallery />
          <Testimonials />
          <EnrollSection onEnroll={open} />
        </main>
        <Footer />
        <EnrollModal open={enroll} onClose={() => setEnroll(false)} />
      </React.Fragment>
    );
  }

  window.App = App;
})();
