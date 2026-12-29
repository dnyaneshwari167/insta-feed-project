
import { useEffect, useRef, useState } from "react";
import {
  Home,
  Search,
  Compass,
  Clapperboard,
  MessageCircle,
  Heart,
  PlusSquare,
  Menu,
  Camera,
  MoreHorizontal,
  Bookmark,
  Send,
  Smile,
  X,
  UserRound
} from "lucide-react";
import "./Feed.css";

const MY_USERNAME = "dnyaneshwari";

const initialPosts = [
  {
    id: 1,
    username: "travel.diaries",
    avatar: "https://i.pravatar.cc/150?img=47",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
    likes: 2450,
    caption: "Collect moments, not things. 🌿",
    hashtags: "#travel #nature #memories",
    isMine: false
  },
  {
    id: 2,
    username: MY_USERNAME,
    avatar: "https://i.pravatar.cc/150?img=32",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900",
    likes: 128,
    caption: "A little sunshine makes everything better. 🌸",
    hashtags: "#positivevibes #beautifulday",
    isMine: true
  },
  {
    id: 3,
    username: "food.lovers",
    avatar: "https://i.pravatar.cc/150?img=12",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900",
    likes: 987,
    caption: "Good food, good mood! 🍓",
    hashtags: "#foodie #foodphotography",
    isMine: false
  },
  {
    id: 4,
    username: "aesthetic.world",
    avatar: "https://i.pravatar.cc/150?img=44",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900",
    likes: 3210,
    caption: "Chasing sunsets and dreams. ✨",
    hashtags: "#sunset #aesthetic #dreams",
    isMine: false
  },
  {
    id: 5,
    username: "fashion.daily",
    avatar: "https://i.pravatar.cc/150?img=25",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
    likes: 1570,
    caption: "Style is a way to say who you are. 💫",
    hashtags: "#fashion #style",
    isMine: false
  },
  {
    id: 6,
    username: "nature.love",
    avatar: "https://i.pravatar.cc/150?img=15",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
    likes: 875,
    caption: "Find your peace in nature. 🌿",
    hashtags: "#mountains #naturelover",
    isMine: false
  }
];

const stories = [
  { name: "Your story", image: "https://i.pravatar.cc/150?img=32", own: true },
  { name: "Emma", image: "https://i.pravatar.cc/150?img=47" },
  { name: "Sophia", image: "https://i.pravatar.cc/150?img=44" },
  { name: "Olivia", image: "https://i.pravatar.cc/150?img=25" },
  { name: "Ava", image: "https://i.pravatar.cc/150?img=12" },
  { name: "Mia", image: "https://i.pravatar.cc/150?img=15" }
];

function Feed() {
  const [posts, setPosts] = useState(initialPosts);
  const [liked, setLiked] = useState([]);
  const [saved, setSaved] = useState([]);
  const [following, setFollowing] = useState([]);
  const [page, setPage] = useState("home");
  const [showCreate, setShowCreate] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [search, setSearch] = useState("");
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(false);
  const loaderRef = useRef(null);
  const nextId = useRef(7);

  const toggleLike = (id) => {
    setLiked((old) =>
      old.includes(id) ? old.filter((item) => item !== id) : [...old, id]
    );
  };

  const toggleSave = (id) => {
    setSaved((old) =>
      old.includes(id) ? old.filter((item) => item !== id) : [...old, id]
    );
  };

  const toggleFollow = (username) => {
    setFollowing((old) =>
      old.includes(username)
        ? old.filter((item) => item !== username)
        : [...old, username]
    );
  };

  const createPost = () => {
    if (!imageUrl.trim()) {
      alert("Please enter an image URL");
      return;
    }

    const newPost = {
      id: nextId.current++,
      username: MY_USERNAME,
      avatar: "https://i.pravatar.cc/150?img=32",
      image: imageUrl,
      likes: 0,
      caption,
      hashtags: "#myfirstpost",
      isMine: true
    };

    setPosts((old) => [newPost, ...old]);
    setImageUrl("");
    setCaption("");
    setShowCreate(false);
    setPage("home");
  };

  const deletePost = (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      setPosts((old) => old.filter((post) => post.id !== id));
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) {
          setLoading(true);

          setTimeout(() => {
            const morePosts = initialPosts
              .filter((post) => !post.isMine)
              .map((post) => ({
                ...post,
                id: nextId.current++,
                username: post.username
              }));

            setPosts((old) => [...old, ...morePosts]);
            setLoading(false);
          }, 900);
        }
      },
      { threshold: 0.1 }
    );

    const currentLoader = loaderRef.current;
    if (currentLoader) observer.observe(currentLoader);

    return () => observer.disconnect();
  }, [loading]);

  const myPosts = posts.filter((post) => post.username === MY_USERNAME);

  const visiblePosts = posts.filter((post) => {
    const matchesSearch =
      post.username.toLowerCase().includes(search.toLowerCase()) ||
      post.caption.toLowerCase().includes(search.toLowerCase());

    if (page === "profile") {
      return post.username === MY_USERNAME;
    }

    return matchesSearch;
  });

  return (
    <div className="instagram-app">
      <aside className="sidebar">
        <div className="brand">
          <Camera size={30} />
          <span>Instagram</span>
        </div>

        <nav className="side-menu">
          <button onClick={() => setPage("home")} className={page === "home" ? "active" : ""}>
            <Home /> <span>Home</span>
          </button>

          <button onClick={() => document.getElementById("search-box")?.focus()}>
            <Search /> <span>Search</span>
          </button>

          <button onClick={() => setPage("explore")}>
            <Compass /> <span>Explore</span>
          </button>

          <button onClick={() => setPage("reels")}>
            <Clapperboard /> <span>Reels</span>
          </button>

          <button onClick={() => setPage("messages")}>
            <MessageCircle /> <span>Messages</span>
          </button>

          <button onClick={() => setPage("notifications")}>
            <Heart /> <span>Notifications</span>
          </button>

          <button onClick={() => setShowCreate(true)}>
            <PlusSquare /> <span>Create</span>
          </button>

          <button onClick={() => setPage("profile")} className={page === "profile" ? "active" : ""}>
            <img className="menu-avatar" src="https://i.pravatar.cc/150?img=32" alt="Profile" />
            <span>Profile</span>
          </button>
        </nav>

        <button className="more-button">
          <Menu /> <span>More</span>
        </button>
      </aside>

      <main className="main-content">
        <div className="mobile-header">
          <Camera size={28} />
          <strong>Instagram</strong>
          <button onClick={() => setShowCreate(true)}><PlusSquare /></button>
        </div>

        {page === "profile" ? (
          <section className="profile-section">
            <div className="profile-header">
              <img src="https://i.pravatar.cc/150?img=32" alt="My profile" />
              <div className="profile-info">
                <div className="profile-top">
                  <h2>{MY_USERNAME}</h2>
                  <button onClick={() => setShowCreate(true)}>Create Post</button>
                  <button>Edit Profile</button>
                </div>

                <div className="profile-stats">
                  <span><b>{myPosts.length}</b> posts</span>
                  <span><b>1.2k</b> followers</span>
                  <span><b>350</b> following</span>
                </div>

                <h4>Your Name</h4>
                <p>Dream big. Work hard. Stay positive. ✨</p>
              </div>
            </div>

            <div className="profile-tabs">
              <span>▦ POSTS</span>
              <span>♡ SAVED</span>
            </div>

            <div className="profile-grid">
              {myPosts.map((post) => (
                <div className="profile-image" key={post.id}>
                  <img src={post.image} alt={post.caption} />
                  <button onClick={() => deletePost(post.id)} className="delete-profile">
                    Delete
                  </button>
                </div>
              ))}
            </div>

            {myPosts.length === 0 && <p className="empty-message">You haven't shared any posts yet.</p>}
          </section>
        ) : (
          <div className="feed-layout">
            <section className="feed-column">
              <div className="search-bar">
                <Search size={19} />
                <input
                  id="search-box"
                  placeholder="Search people or captions..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="stories">
                {stories.map((item) => (
                  <button className="story" key={item.name} onClick={() => setStory(item)}>
                    <div className={item.own ? "story-ring own-story" : "story-ring"}>
                      <img src={item.image} alt={item.name} />
                    </div>
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>

              {visiblePosts.map((post) => (
                <article className="post-card" key={post.id}>
                  <div className="post-header">
                    <img src={post.avatar} alt={post.username} />
                    <div className="post-user">
                      <strong>{post.username}</strong>
                      <small>Suggested for you</small>
                    </div>

                    {post.username !== MY_USERNAME && (
                      <button className="follow-link" onClick={() => toggleFollow(post.username)}>
                        {following.includes(post.username) ? "Following" : "Follow"}
                      </button>
                    )}

                    <button className="icon-button"><MoreHorizontal /></button>
                    {post.username === MY_USERNAME && (
                      <button className="icon-button" onClick={() => deletePost(post.id)}>Delete</button>
                    )}
                  </div>

                  <img className="post-image" src={post.image} alt={post.caption} />

                  <div className="post-actions">
                    <div className="left-actions">
                      <button onClick={() => toggleLike(post.id)}>
                        <Heart className={liked.includes(post.id) ? "liked-icon" : ""} fill={liked.includes(post.id) ? "currentColor" : "none"} />
                      </button>
                      <button><MessageCircle /></button>
                      <button><Send /></button>
                    </div>
                    <button onClick={() => toggleSave(post.id)}>
                      <Bookmark fill={saved.includes(post.id) ? "currentColor" : "none"} />
                    </button>
                  </div>

                  <div className="post-details">
                    <strong>{(post.likes + (liked.includes(post.id) ? 1 : 0)).toLocaleString()} likes</strong>
                    <p><b>{post.username}</b> {post.caption}</p>
                    <p className="hashtags">{post.hashtags}</p>
                    <small>View all comments</small>
                    <div className="comment-input">
                      <input placeholder="Add a comment..." />
                      <Smile size={19} />
                    </div>
                  </div>
                </article>
              ))}

              <div ref={loaderRef} className="loader">
                {loading ? "Loading more posts..." : "Keep scrolling for more ✨"}
              </div>
            </section>

            <aside className="suggestions">
              <div className="my-account">
                <img src="https://i.pravatar.cc/150?img=32" alt="My profile" />
                <div>
                  <b>{MY_USERNAME}</b>
                  <small>Your profile</small>
                </div>
                <button onClick={() => setPage("profile")}>Profile</button>
              </div>

              <div className="suggestion-title">
                <b>Suggested for you</b>
                <span>See All</span>
              </div>

              {[
                ["creative.mind", 12],
                ["style.inspo", 25],
                ["travel.buddy", 47],
                ["daily.aesthetic", 44]
              ].map(([name, img]) => (
                <div className="suggestion-user" key={name}>
                  <img src={`https://i.pravatar.cc/150?img=${img}`} alt={name} />
                  <div>
                    <b>{name}</b>
                    <small>Suggested for you</small>
                  </div>
                  <button onClick={() => toggleFollow(name)}>
                    {following.includes(name) ? "Following" : "Follow"}
                  </button>
                </div>
              ))}

              <p className="footer-text">
                About · Help · Press · API · Jobs · Privacy · Terms
              </p>
              <p className="footer-text">© 2026 INSTAGRAM INSPIRED APP</p>
            </aside>
          </div>
        )}
      </main>

      {showCreate && (
        <div className="modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="create-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Create new post</h3>
              <button onClick={() => setShowCreate(false)}><X /></button>
            </div>

            <div className="create-body">
              <Camera size={55} />
              <h3>Share your moments</h3>
              <input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Paste your image URL here"
              />
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Write a caption..."
              />
              <button className="share-button" onClick={createPost}>Share Post</button>
            </div>
          </div>
        </div>
      )}

      {story && (
        <div className="story-overlay" onClick={() => setStory(null)}>
          <button className="story-close"><X /></button>
          <div className="story-view" onClick={(e) => e.stopPropagation()}>
            <img src={story.image} alt={story.name} />
            <b>{story.name}</b>
          </div>
        </div>
      )}

      <div className="mobile-bottom">
        <button onClick={() => setPage("home")}><Home /></button>
        <button onClick={() => setPage("explore")}><Compass /></button>
        <button onClick={() => setShowCreate(true)}><PlusSquare /></button>
        <button><Heart /></button>
        <button onClick={() => setPage("profile")}><UserRound /></button>
      </div>
    </div>
  );
}

export default Feed;
