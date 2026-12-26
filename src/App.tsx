import Main from "./components/Main";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App() {
    return <>
        <a className="skip" href="#main">Skip to content</a>
        <Header/>
        <Main/>
        <Footer/>
    </>;
}
