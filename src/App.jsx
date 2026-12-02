import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";
import HomePage from "./Home/home";
import CourseDetail from "./pages/CourseDetail";
import Courses from "./pages/Courses";
import Search from "./pages/Search";
import "./App.css";
import AboutPage from "./pages/About/About";
import Coaching from "./pages/Coaching/Coaching";
import Computerclass from "./pages/Computerclass/Computerclass";
import StudentLoginPage from "./pages/login";
import StudentProfilePage from "./pages/student_profile";
import LogoutPage from "./pages/logout";
import NewAdmissionPage from "./NewAdmissionPage";
import AdmissionForm from "./pages/AdmissionForm";
import Consultancy from "./pages/consultancy";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import StudentServices from "./pages/StudentServices";
import SeoManager from "./Components/SeoManager";

function App() {
  return (
    <BrowserRouter>
      <SeoManager />
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/search" element={<Search />} />
        <Route
          path="/courses/:courseId/:year/:org"
          element={<CourseDetail />}
        />
        <Route path="about/zenith_computer_academy" element={<AboutPage />} />
        <Route path="/Zenith_coaching_classes" element={<Coaching />} />
        <Route path="/Zenith_computer_classes" element={<Computerclass />} />
        <Route path="/student/login" element={<StudentLoginPage />} />
        <Route path="/login" element={<StudentLoginPage />} />
        <Route path="/student/profile" element={<StudentProfilePage />} />
        <Route path="/student/logout" element={<LogoutPage />} />
        <Route path={`/new_addmission_${new Date().getFullYear()}`} element={<NewAdmissionPage />} />
        <Route path="/admission" element={<AdmissionForm />} />
        <Route path="/consultancy" element={<Consultancy />} />
        <Route path="/consultancy/:serviceSlug" element={<Consultancy />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/student-services" element={<StudentServices />} />
        <Route path="/student-services/:serviceSlug" element={<StudentServices />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
