import { Link } from 'react-router-dom'

const BlogCard = ({ blog }) => {
  return (
    <div className="card">
      <img src={blog.imageUrl} alt={blog.title} />
      <div className="p-3">
        <div className="card-category">
          <span>{blog.category || 'General'}</span>
        </div>
        <div className="card-title">{blog.title}</div>
        <div className="card-body">{blog.description.slice(0, 120)}...</div>

        <div className="card-footer">
          <small className="muted">Author: {blog.author}</small>
          <small className="muted">{blog.date}</small>
        </div>

        <div className="d-flex gap-2 mt-3">
          <Link to={`/blog/${blog.id}`} className="card-button btn btn-sm">More info</Link>
        </div>
      </div>
    </div>
  )
}

export default BlogCard
