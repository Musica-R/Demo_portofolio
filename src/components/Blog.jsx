// components/Blog.js
import React from 'react';
import '../styles/Blog.css';

function Blog() {
    const posts = [
        { title: "Top 10 In-Demand Jobs Abroad in 2024", date: "March 15, 2024", excerpt: "Discover which international roles are hiring now...", category: "Trends", image: "🌍" },
        { title: "How to Ace Your Virtual Interview", date: "March 10, 2024", excerpt: "Essential tips for remote interviews that get you hired...", category: "Tips", image: "🎥" },
        { title: "Local vs International: Which is Right for You?", date: "March 5, 2024", excerpt: "Compare benefits and challenges of both paths...", category: "Career", image: "⚖️" },
        { title: "Visa Guide: Working in Europe", date: "February 28, 2024", excerpt: "Complete breakdown of work permits and visas...", category: "Guide", image: "🛂" }
    ];

    return (
        <section className="blog">
            <div className="container">
                <h2 className="section-title">Career Insights</h2>
                <p className="section-subtitle">Latest articles and guides</p>
                <div className="blog-grid">
                    {posts.map((post, index) => (
                        <div className="blog-card" key={index}>
                            <div className="blog-image">{post.image}</div>
                            <div className="blog-content">
                                <span className="blog-category">{post.category}</span>
                                <h3>{post.title}</h3>
                                <p className="blog-excerpt">{post.excerpt}</p>
                                <div className="blog-meta">
                                    <span className="blog-date">{post.date}</span>
                                    <button className="read-more">Read More →</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Blog;