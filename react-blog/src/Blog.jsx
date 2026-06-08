import { useState } from 'react';
import postsData from './posts.json'; // Importing your data
import Card from './Card'; // Importing your UI component

export default function Blog() {
  // 1. State to track what the user types
  const [searchTerm, setSearchTerm] = useState("");

  // 2. Filter the posts based on the search term
  const filteredPosts = postsData.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>My Tech Blog</h1>
      
      {/* 3. The Search Bar */}
      <input
        type="text"
        placeholder="Search articles by title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ width: '100%', padding: '12px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc', marginBottom: '20px', boxSizing: 'border-box' }}
      />

      {/* 4. Displaying the filtered results */}
      <div style={{ backgroundColor: '#f4f4f9', padding: '20px', borderRadius: '8px' }}>
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <Card key={post.id} title={post.title} content={post.content} />
          ))
        ) : (
          <p style={{ textAlign: 'center', color: '#888' }}>No posts found matching your search.</p>
        )}
      </div>
    </div>
  );
}