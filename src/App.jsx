import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons";
import CourseTile from "./components/CourseTile";
// import "./index.css";
import Mountain from "./images/mountain.png";
import Coding from "./images/coding.png";
import Chart from "./images/chart.png";
import UX from "./images/ux-design.png";
import Book from "./images/open-book.png";
import Plant from "./images/plant.png";
function Navbar() {
  return (
    <nav className="flex h-[62px] items-center justify-between bg-[#05234a] px-5 text-white md:px-[30px]">
      <div className="flex items-center gap-3">
        <FontAwesomeIcon
          icon={faGraduationCap}
          className="text-[38px] text-[#13b5b5]"
        />
        <span className="text-[25px] font-bold">LearnHub</span>
      </div>

      <div className="flex h-full items-center gap-5 text-[17px] md:gap-12">
        <a href="#">Home</a>

        <a
          href="#courses"
          className="relative flex h-full items-center font-semibold text-[#17b5b5]"
        >
          Courses
          <span className="absolute bottom-[9px] left-0 h-[3px] w-full rounded-full bg-[#17b5b5]" />
        </a>

        <a href="#">About</a>
      </div>
    </nav>
  );
}
function HeroSection() {
  return (
    <section className="flex min-h-[149px] items-center justify-between bg-[#eaf4fd] px-6 py-5 md:px-[46px]">
      <div>
        <h2 className="text-[36px] font-bold leading-tight tracking-[-1px] text-[#102747] md:text-[52px]">
          Find your next skill
        </h2>

        <p className="mt-3 text-[17px] text-[#344256] md:text-[21px]">
          Explore beginner-friendly courses built for real understanding.
        </p>
      </div>

      <div className="hidden items-center md:flex">
        <div className="hidden md:grid grid-cols-5 gap-3 dots">
          {Array.from({ length: 20 }).map((_, index) => (
            <span key={index} className="h-1 w-1 rounded-full bg-[#168e91]" />
          ))}
        </div>
        <img
          src={Book}
          alt="Open book"
          className="h-[100px] w-[160px] object-contain open-book"
        />

        <img
          src={Plant}
          alt="Plant"
          className="h-[110px] w-[90px] object-contain"
        />
      </div>
    </section>
  );
}
function CourseCards() {
  return (
    <section
      id="courses"
      className="grid grid-cols-1 gap-[13px] px-[30px] pb-3 pt-[18px] md:grid-cols-2"
    >
      <CourseTile
        title="JavaScript Fundamentals"
        instructor="jamie@learnhub.dev"
        image={Mountain}
      />

      <CourseTile
        title="React Essentials"
        instructor="sara@learnhub.dev"
        image={Coding}
      />

      <CourseTile
        title="Data Visualization Basics"
        instructor="alex@learnhub.dev"
        image={Chart}
      />

      <CourseTile
        title="UX Design Fundamentals"
        instructor="maya@learnhub.dev"
        image={UX}
      />
    </section>
  );
}
export default function App() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <CourseCards />
    </main>
  );
}
