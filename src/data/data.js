// All content lives here – edit text, prices, names in one place
export const COURSES = [
  { id: 1, cat: 'web', icon: '💻', bg: '#c7e8f5', title: 'Full Stack Web Development', img: 'https://www.bennett.edu.in/wp-content/uploads/2024/02/Top-10-Computer-Science-Project-Ideas-in-2024-and-Beyond.jpg', desc: 'Master HTML, CSS, JavaScript, React, Node.js and MongoDB by building 10 real-world web apps.', rating: '4.9', students: '3,240', price: '₹4,999' },
  { id: 2, cat: 'ai', icon: '🐍', bg: '#d9f0e5', title: 'Python Programming Masterclass', img: 'https://img-c.udemycdn.com/course/480x270/629302_8a2d_2.jpg', desc: 'From beginner basics to advanced OOP, automation, and web scraping.', rating: '4.8', students: '2,850', price: '₹3,499' },
  { id: 3, cat: 'ai', icon: '📊', bg: '#e0e7ff', title: 'Data Science & Machine Learning', img: 'https://ik.imagekit.io/edtechdigit/usdsi/content/images/articles/unlock-the-power-of-machine-learning-in-data-science.jpg', desc: 'Learn Pandas, NumPy, Scikit-Learn, and Neural Networks with practical projects.', rating: '4.9', students: '1,920', price: '₹4,999' },
  { id: 4, cat: 'design', icon: '🎨', bg: '#fde4ec', title: 'UI/UX Design Essentials', img: 'https://strapi.blog.talentsprint.com/uploads/UI_and_UX_design_Tools_2025_d338c8262d.webp', desc: 'Design thinking, Figma, prototyping and building a standout portfolio.', rating: '4.7', students: '2,100', price: '₹2,999' },
  { id: 5, cat: 'mkt', icon: '📈', bg: '#fff0d6', title: 'Digital Marketing Pro', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv21M7F-fYZJrQuTrOKHglX_jPRDxlmPCn6y_W2rxgegRjpD7_Xv99I7M&s=10', desc: 'SEO, social media, paid ads and analytics to grow any brand online.', rating: '4.6', students: '1,480', price: '₹2,499' },
  { id: 6, cat: 'cloud', icon: '☁️', bg: '#dbeafe', title: 'AWS & DevOps Bootcamp', img: 'https://www.hashteksolutions.com/images/assits/card3.png', desc: 'Docker, Kubernetes, CI/CD and AWS deployments from scratch.', rating: '4.8', students: '1,760', price: '₹5,499' },
]

export const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'web', label: 'Web Dev' },
  { key: 'ai', label: 'Data & AI' },
  { key: 'design', label: 'Design' },
  { key: 'mkt', label: 'Marketing' },
  { key: 'cloud', label: 'Cloud' },
]

export const INSTRUCTORS = [
  { name: 'Alex Morgan', img: 'https://www.newcommunities.ie/assets/img/2019/05/1557486690335889_lg.jpg', role: 'Full Stack Engineer', exp: '9+ Years Exp.', initial: 'A', bg: 'linear-gradient(160deg,#475569,#1e293b)', twitter: 'https://twitter.com/alexmorgan', email: 'alex.morgan@learnhub.com', github: 'https://github.com/alexmorgan' },
  { name: 'Sarah Jenkins', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxtJntd5Ukagg0AUkNG6wvrYC8UWLxxFtzObsU8u-jaYRHHiRsZT40oI1O&s=10', role: 'UI/UX Lead', exp: '8+ Years Exp.', initial: 'S', bg: 'linear-gradient(160deg,#f472b6,#be185d)', twitter: 'https://twitter.com/sarahjenkins', email: 'sarah.jenkins@learnhub.com', github: 'https://github.com/sarahjenkins' },
  { name: 'Dr. David Chen', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ5O3yVCzR-eK33ZaAoVgistd-YFXxUTlHpg9yPqBrnBDn4I5YsNSTcuvk&s=10', role: 'Data Scientist', exp: '12+ Years Exp.', initial: 'D', bg: 'linear-gradient(160deg,#38bdf8,#1d4ed8)', twitter: 'https://twitter.com/davidchen', email: 'david.chen@learnhub.com', github: 'https://github.com/davidchen' },
  { name: 'Emily Roberts', img: 'https://www.emvoices.com.au/wp-content/uploads/2018/08/Emily-Roberts-crop.jpg', role: 'Cloud Architect & DevOps', exp: '7+ Years Exp.', initial: 'E', bg: 'linear-gradient(160deg,#fbbf24,#b45309)', twitter: 'https://twitter.com/emilyroberts', email: 'emily.roberts@learnhub.com', github: 'https://github.com/emilyroberts' },
]

export const TESTIMONIALS = [
  { name: 'Aaliyah Patel', img: 'https://media.licdn.com/dms/image/v2/D4E03AQG_3kDQwVl1Aw/profile-displayphoto-scale_200_200/B4EZxHgluCGcAY-/0/1770726252807?e=2147483647&v=beta&t=Dr5o5WG7nMWy7kGutfwypw8g-zd07egVHjs_z8wLYks', initials: 'AP', role: 'Cloud DevOps Engineer at CloudScale', text: "Mastering Docker, Kubernetes, and AWS through LearnHub's step-by-step interactive labs gave me the exact skills needed to transition into DevOps with a 110% salary boost!" },
  { name: 'Rahul Verma', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmr_n_2E1seGAyTK7IJlOB_dX2EwPfABwO0aKae4-itdvMQJlfNt_fegBs&s=10', initials: 'RV', role: 'Full Stack Developer at Zoho', text: 'The project-based approach helped me build a real portfolio and land my first developer job within three months.' },
  { name: 'Meera Krishnan', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=70', initials: 'MK', role: 'Data Analyst at Infosys', text: 'Clear explanations and supportive mentors made machine learning finally click for me.' },
]
export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#courses', label: 'Courses' },
  { href: '#about', label: 'About' },
  { href: '#instructors', label: 'Instructors' },
  { href: '#contact', label: 'Contact' },
]

export const WHY = [
  { icon: '🕒', title: 'Learn Anytime', text: 'Access course videos, quizzes and project materials 24/7 on desktop, tablet or mobile.' },
  { icon: '🏅', title: 'Expert Instructors', text: 'Learn directly from veteran engineers, lead designers and industry specialists.' },
  { icon: '💻', title: 'Practical Projects', text: 'Build hands-on, real-world portfolio projects that demonstrate your skills.' },
  { icon: '🛡️', title: 'Certificates', text: 'Earn shareable, verifiable digital certificates for LinkedIn and resumes.' },
]

// Section photos – swap any URL to change a picture
export const IMAGES = {
  hero: 'https://images.ctfassets.net/2htm8llflwdx/5nMr0kjwB8aHl2Yfo6WRAV/4568b46e04d60ce6a2452465b2b5104d/SL_Online_Class.png',
  aboutMain: 'https://t3.ftcdn.net/jpg/05/34/47/76/360_F_534477643_VyoHZtC6ribT0y5zuucDInuy88wOErWZ.jpg',
  aboutSmall: 'https://images.pexels.com/photos/6424589/pexels-photo-6424589.jpeg',
}