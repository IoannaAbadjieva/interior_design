import './App.css'
import { Outlet, useLocation } from 'react-router-dom'
import HomePage from '../features/HomePage'
import Container from 'semantic-ui-react/dist/commonjs/elements/Container/Container'
import NavBar from './NavBar'

function App() {
  const location = useLocation()

  return (
    <>
      {location.pathname === '/' ? <HomePage /> : (
        <>
          <NavBar />
          <Container style={{ marginTop: '7em' }}>
            <Outlet />
          </Container>
        </>
      )}

    </>
  );
}

export default App
