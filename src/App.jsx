// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import About from './component/About'
// import Contact from './component/Contact'
// import Hero from './component/Hero'
// import Navigation from './component/Navigation'
// import Skills from './component/Skills'
// import Project from './component/Project'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//     <Project/>
//     <Skills/>
//     <Navigation/>
//     <About/>
//     <Hero/>
//     <Contact/>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

// App.jsx
import Navigation from "./component/Navigation";
import Hero from "./component/Hero";
import About from "./component/About";
import Skills from "./component/Skills";
import Project from "./component/Project";
import Contact from "./component/Contact";

function App() {
  return (
    <div className="overflow-x-hidden">
      {/* All your sections */}

      <Navigation />

      <section id="hero">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="skills">
        <Skills />
      </section>

      <section id="projects">
        <Project />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </div>
  );
}

export default App;







//
// App.jsx
// import { Routes, Route } from "react-router-dom";
// import Navigation from "./component/Navigation"
// import Hero from "./component/Hero";
// import About from "./component/About"
// import Skills from "./component/Skills"
// import Project from "./component/Project"
// import Contact from "./component/Contact"

// function App() {
//   return (
//     // <Router> tags removed!
//     <> 
//       <Navigation />
//       <Routes>
//         <Route path="/" element={<Hero />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/skills" element={<Skills />} />
//         <Route path="/projects" element={<Project />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//     </>
//     // </Router> tags removed!
//   );
// }

// export default App;


