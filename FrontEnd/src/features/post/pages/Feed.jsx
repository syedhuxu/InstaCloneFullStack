import { useEffect } from "react";
import "../styles/feed.scss";
import Post from "../components/Post";
import { usePost } from "../hooks/usePost";
import Nav from "../../shared/components/Nav";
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
    </main>
  );
};

export default Feed;
