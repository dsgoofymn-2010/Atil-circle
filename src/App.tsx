import { Contact } from "./components/Contact";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Menu } from "./components/Menu";
import { StorySplit } from "./components/StorySplit";

export default function App() {
  return (
    <ErrorBoundary>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <StorySplit />
        <Menu />
        <Experience />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </ErrorBoundary>
  );
}
