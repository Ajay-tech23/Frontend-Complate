import { useContext, useRef } from "react";
import {PostList} from "../store/post-item-store"

function CreatePost() {
  const {addPost}=useContext(PostList)

  const userIdElement=useRef();
  const postTitleElement=useRef();
  const postBudyElement=useRef();
  const reactionsElement=useRef();
  const tagsElement=useRef();

  const handlesubmit=(event)=>{
    event.preventDefault();
    const userId=userIdElement.current.value;
    const postTitle=postTitleElement.current.value;
    const postBudy=postBudyElement.current.value;
    const reaction=reactionsElement.current.value;
    const tags=tagsElement.current.value.split('')

    userIdElement.current.value="";
    postTitleElement.current.value="";
    postBudyElement.current.value="";
    reactionsElement.current.value="";
    tagsElement.current.value="";


    addPost(userId,postTitle,postBudy,reaction,tags)
  }

  return (
    <>
      <form className="create-post" onSubmit={handlesubmit}>
         <div className="mb-3">
          <label htmlFor="userId" class="form-label">
            Enter your User id here
          </label>
          <input
            type="text"
            ref={userIdElement}
            class="form-control"
            id="userId"
            placeholder="Enter user id"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="title" class="form-label">
            Post Title
          </label>
          <input
            type="text"
            ref={postTitleElement}
            class="form-control"
            id="title"
            placeholder="How are you felling todey"
          />
        </div>
         <div className="mb-3">
          <label htmlFor="body" class="form-label">
            Post Content
          </label>
          <textarea
            type="text"
            ref={postBudyElement}
            rows="4"
            class="form-control"
            id="body"
            placeholder="your content"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="reaction" class="form-label">
            Number of reaction
          </label>
          <input
            type="text"
            ref={reactionsElement}
            class="form-control"
            id="reaction"
            placeholder="how many people reacted "
          />
        </div>
        <div className="mb-3">
          <label htmlFor="tags" class="form-label">
            Enter your hashtag here !
          </label>
          <input
            type="text"
            ref={tagsElement}
            class="form-control"
            id="tags"
            placeholder="Enter your Tags"
          />
        </div>
        <button type="submit" class="btn btn-primary">
          Post
        </button>
      </form>
    </>
  );
}
export default CreatePost;
