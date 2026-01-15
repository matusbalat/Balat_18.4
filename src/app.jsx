import RandomUser from './components/randomuser/RandomUser'
import { Routes, Route, NavLink, Link } from 'react-router-dom'

import budik_biely from "./img/budik_biely.svg"
import budik_cierny from "./img/budik_cierny.svg"
import logo from "./img/logo.png"

function App() {
  return (
    <>
      <header>
        <div id="header_obal">
          <div className="kontajner">
            <h1>
              <Link to="/">
                <img src={budik_biely} alt="budik" /> Random User App
              </Link>
            </h1>

            <nav>
              <NavLink to="/randomuser">Random user</NavLink>
            </nav>
          </div>
        </div>
        <div className="kontajner" id="pasik"></div>
      </header>

      <main>
        <Routes>
          <Route path="/randomuser" element={<RandomUser />} />
          <Route path="/" element={<RandomUser />} />
        </Routes>
      </main>

      <footer>
        <div className="kontajner">
          <p>
            <img src={budik_cierny} alt="budik" />
            Aplikácia je dostupná aj na <a href="#">github.com</a>
          </p>
          <div>
            <img src={logo} alt="logo" />
            <p>© gov.sk copyright</p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
