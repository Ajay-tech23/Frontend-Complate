import { createContext, useReducer } from "react";

export const PostList = createContext({
  postList: [],
  addPost: () => {},
  deletePost: () => {},
});

const postListReducer = (currentPostList, action) => {
  let newPostList = currentPostList;
  if (action.type === "DELETE_POST") {
    newPostList = currentPostList.filter(
      (post) => post.id !== action.payload.postId,
    );
  }
  else if(action.type === "ADD_POST"){
   newPostList=[action.payload,...currentPostList]
  }

  return newPostList;
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchpostList] = useReducer(
    postListReducer,
    Default_postList,
  );
  const addPost = (userId, postTitle, postBudy, reaction, tags) => {
    dispatchpostList({
      type: "ADD_POST",
      payload: {
        id: Date.now(),
        title: postTitle,
        body: postBudy,
        reaction: reaction,
        userId: userId,
        tags: tags,
      },
    });
  };

  const deletePost = (postId) => {
    dispatchpostList({
      type: "DELETE_POST",
      payload: {
        postId,
      },
    });
  };
  return (
    <PostList.Provider value={{ postList, addPost, deletePost }}>
      {children}
    </PostList.Provider>
  );
};

const Default_postList = [
  {
    id: "1",
    title: "going to mumbai",
    body: "going to mumbai for vaction enjoy with my family",
    reaction: "2",
    userId: "user-2",
    tags: ["vacation", "mumbai", "enjoy"],
  },
  {
    id: "2",
    title: "going to delhi",
    body: "going to delhi for vaction",
    reaction: "5",
    userId: "user-5",
    tags: ["summar", "delhi", "enjoy"],
  },
];

export default PostListProvider;
