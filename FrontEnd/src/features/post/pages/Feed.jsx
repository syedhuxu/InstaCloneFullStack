import { useEffect } from "react";
import "../styles/feed.scss";
import Post from "../components/Post";
import { usePost } from "../hooks/usePost";
import Nav from "../../shared/components/Nav";
import Followers from "../../follow/components/Followers";
import Following from "../components/Following";
import AllUsers from "../../follow/components/AllUsers";
const Feed = () => {
  const { feed, handleGetFeed, loading, handleLike, handleUnLike } = usePost();

  useEffect(() => {
    handleGetFeed();
  }, []);

  if (loading || !feed) {
    return (
      <main>
        <h1>Feed is loading...</h1>
      </main>
    );
  }

  console.log(feed);

  return (
    <main className="feed-page">
      <Nav />
      <div className="wrapper">
        <div className="followers-container">
          {" "}
          <h1 className="heading">Followers</h1>
          <Followers />
        </div>
        <div className="following-container">
          {" "}
          <h1 className="heading">Follwoing</h1>
          <Following />
        </div>
        <div className="feed">
          <div className="posts">
            {feed.map((post, idx) => {
              return (
                <Post
                  user={post.user}
                  post={post}
                  key={idx}
                  handleLike={handleLike}
                  handleUnLike={handleUnLike}
                />
              );
            })}
          </div>
        </div>
        <div className="all-users">
          <h1 className="heading">Others</h1>
          <AllUsers />
        </div>
      </div>
    </main>
  );
};

export default Feed;
