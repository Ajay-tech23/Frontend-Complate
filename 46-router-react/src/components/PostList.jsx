import { useContext, useEffect, useState } from "react";
import Post from "./Post";
import Welcomemessage from "./Welcomemassage";
import { PostList as postListdata } from "../store/post-item-store";
import LoadingSpiners from "./Loadingspinar";
function PostList() {
  const { postList, addInitialPosts } = useContext(postListdata);
  const[fetching,setfetching]=useState(false);

  useEffect(() => {
    setfetching(true);
    const controller=new AbortController();
    const signal=controller.signal;
    fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then((data) => {
        addInitialPosts(data.posts);
        setfetching(false)
      });
      return ()=>{
        console.log("cleaning on useeffect");
        controller.abort();
      }
  }, []);
  return (
    <>
      {fetching && <LoadingSpiners/>}
      {!fetching && postList.length === 0 && <Welcomemessage />}
      {!fetching && postList.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </>
  );
}
export default PostList;
