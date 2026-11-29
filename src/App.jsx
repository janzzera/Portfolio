import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Header from "./components/header"
import Intro from "./components/Intro"
import ProjectList from "./components/Projectlist"
import Stack from "./components/Stack"
import Toast from "./components/Toast"

function App() {


    return (
        <>
            <Header />
            <main id="main-content" className="main-content">
                <Intro />
                <ProjectList />
                <Stack />
                <Contact />
            </main>
            <Footer />
            <Toast />
        </>
    )
}

export default App
