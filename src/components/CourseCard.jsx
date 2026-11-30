import Img from './Img.jsx'

export default function CourseCard({ course }) {
  const { icon, bg, img, title, desc, rating, students, price } = course
  return (
    <article className="course">
      <div className="t" style={{ background: bg }}>
        {icon}
        <Img src={img} alt={title} />
      </div>
      <div className="b">
        <div className="meta">
          <span><b>★</b> {rating}</span>
          <span>{students} Students</span>
        </div>
        <h3>{title}</h3>
        <p>{desc}</p>
        <div className="price">
          {price}
          <button className="btn p sm">View Course</button>
        </div>
      </div>
    </article>
  )
}