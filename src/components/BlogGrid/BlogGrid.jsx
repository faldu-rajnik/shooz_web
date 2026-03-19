import "./BlogGrid.css";

const CommentIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);

const POSTS = [
  {
    title: "The Future Of Footwear: A Look Ahead",
    date: "Oct 28 2024",
    comments: 0,
    image: "/blog-2.png",
    featured: true,
  },
  {
    title: "Eco-Friendly Footwear: Sustainable Style",
    date: "Oct 28 2024",
    comments: 0,
    image: "/blog-1.png",
  },
  {
    title: "The Ultimate Guide to Sneaker Care",
    date: "Oct 17 2024",
    comments: 0,
    image: "/blog-5.png",
  },
  {
    title: "How to Style Your Favorite Sneakers",
    date: "Oct 17 2024",
    comments: 0,
    image: "/blog-6.png",
  },
];

export default function BlogGrid() {
  const [featured, ...rest] = POSTS;

  return (
    <section className="blog-section">
      {/* Left-aligned header */}
      <div className="blog-header">
        <p className="blog-header__sub">From The Blog</p>
        <h2 className="blog-header__title">Recently Our Posts</h2>
        <p className="blog-header__desc">
          Sit amet conse ctetur adipisicing elit, sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua.
        </p>
      </div>

      <div className="blog-layout">
        {/* Featured large post */}
        <article className="blog-featured" >
          <div className="blog-featured__img-wrap">
            <img src={featured.image} alt={featured.title} loading="lazy" />
          </div>
          <div className="blog-featured__overlay">
            <div className="blog-featured__meta">
              <span>{featured.date}</span>
              <span className="blog-meta__comments">
                <CommentIcon /> {featured.comments} comments
              </span>
            </div>
            <h3 className="blog-featured__title">{featured.title}</h3>
          </div>
        </article>

        {/* Right small posts */}
        <div className="blog-list">
          {rest.map((post) => (
            <article key={post.title} className="blog-list__item">
              <div className="blog-list__img-wrap">
                <img src={post.image} alt={post.title} loading="lazy" />
              </div>
              <div className="blog-list__info">
                <div className="blog-list__meta">
                  <span>{post.date}</span>
                  <span className="blog-meta__comments">
                    <CommentIcon /> {post.comments} comments
                  </span>
                </div>
                <h3 className="blog-list__title">{post.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
