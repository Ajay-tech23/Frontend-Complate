import { useContext } from "react";
import Post from "./Post";
import { PostList as postListdata } from "../store/post-item-store";
function PostList() {
  const {postList}=useContext(postListdata)
  return (
    <>
     {postList.map((post)=>(
      <Post key={post.id} post={post}/>
     ))}
    </>
  );
}
export default PostList;
