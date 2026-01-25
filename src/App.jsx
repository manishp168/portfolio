import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Container from "./components/Container";
import About from "./components/About";
import Manish from "./Manish";

function App() {
  return (
    <Container>
      {/* <Manish /> */}
      <Navbar />
      <Hero />
      {/* <About /> */}
    </Container>
  );
}

export default App;
