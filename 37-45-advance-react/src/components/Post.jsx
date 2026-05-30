import { useContext } from "react";
import { MdDeleteOutline } from "react-icons/md";
import { PostList } from "../store/post-item-store";

function Post({ post }) {
  const { deletePost } = useContext(PostList);
  return (
    <>
      <div class="card post-card" style={{ width: "30rem" }}>
        <div className="card-body">
          <h5 className="card-title">
            {post.title}
            <span
              class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              onClick={() => deletePost(post.id)}
            >
              <MdDeleteOutline />
            </span>
          </h5>
          <p class="card-text">{post.body}</p>
          {post.tags.map((tag) => (
            <span key={tag} className="badge text-bg-info hashtag">{tag}</span>
          ))}
          <div class="alert alert-light reaction" role="alert">
            This post have been reacted by {post.reaction} pepple
          </div>
        </div>
      </div>
    </>
  );
}
export default Post;
