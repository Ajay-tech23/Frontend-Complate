import Footer from "./components/Footer";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import "./App.css";
import CreatePost from "./components/CreatePost";
import PostList from "./components/PostList";
import { useState } from "react";
import PostListProvider from "./store/post-item-store";

function App() {
  const [selecttab, setselecttab] = useState("Home");
  return (
    <>
      <PostListProvider>
        <div className="app-contanor">
          <Sidebar selecttab={selecttab} setselecttab={setselecttab} />
          <div className="content">
            <Header></Header>
            {selecttab === "Home" ? <PostList /> : <CreatePost />}
            <Footer></Footer>
          </div>
        </div>
      </PostListProvider>
    </>
  );
}

export default App;
