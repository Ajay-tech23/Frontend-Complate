import Container from "./components/Container";
import Controll from "./components/Controll";
import Displaycounter from "./components/Displaycounter";
import Header from "./components/Header";

function App() {
  return (
    <center class="px-4 py-5 my-5 text-center">
      <Container>
        <Header></Header>
        <div class="col-lg-6 mx-auto">
          <Displaycounter />
          <Controll />
        </div>
      </Container>
    </center>
  );
}
export default App;
