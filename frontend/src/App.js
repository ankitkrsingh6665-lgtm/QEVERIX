import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

/* =================== GENERAL =================== */
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Internship from "./components/Internship";
import Contact from "./components/Contact";
import ChatBot from "./components/ChatBot";
import SignupPage from "./components/SignupPage";
import LoginPage from "./components/LoginPage";
import Footer from "./components/Footer";
import FloatingContact from "./components/FloatingContact";
import Testimonials from "./components/Testimonials";
import Pillars from "./components/Pillars";
import USP from "./components/USP";
import CTA from "./components/CTA";
import Programs from "./components/Programs";
import ProgramDetail from "./components/ProgramDetail";
import ProjectsSection from "./components/Projects";

/* =================== INTERNSHIP DASHBOARD =================== */
import InternshipDashboard from "./components/Dashboard/InternshipDashboard";
import DashboardHome from "./components/Dashboard/DashboardHome";
import Profile from "./components/Dashboard/Profile";
import Progress from "./components/Dashboard/Progress";
import Tasks from "./components/Dashboard/Tasks";
import SubmitTask from "./components/Dashboard/SubmitTask";
import Resources from "./components/Dashboard/Resources";
import Certificates from "./components/Dashboard/Certificates";
import Notifications from "./components/Dashboard/Notifications";
import Settings from "./components/Dashboard/Settings";
import ProfileCard from "./components/Dashboard/ProfileCard";
import AnnouncementsPanel from "./components/Dashboard/AnnouncementsPanel";
import AttendancePanel from "./components/Dashboard/AttendancePanel";
import TasksPanel from "./components/Dashboard/TasksPanel";
import ProjectsProgress from "./components/Dashboard/ProjectsProgress";
import Jobs from "./components/Jobs";
import JobDetail from "./components/JobDetail";

/* =================== STORE =================== */
import SoftAuraStore from "./store/SoftAuraStore";

/* =================== PAYMENT =================== */
import InternshipPlan from "./components/InternshipPlan";
import PaymentPage from "./components/PaymentPage";

/* =================== ADMIN =================== */
import AdminDashboard from "./pages/admin/AdminDashboard";
import Overview from "./pages/admin/Overview";
import Users from "./pages/admin/Users";
import Projects from "./pages/admin/Projects";
import Payments from "./pages/admin/Payments";
import Analytics from "./pages/admin/Analytics";
import AdminNotificationSettings from "./pages/admin/AdminNotificationSettings";
import AdminLogin from "./pages/admin/AdminLogin";
import AssignTask from "./pages/admin/AssignTask";
import ResourceAdmin from "./pages/admin/ResourceAdmin";
import AdminCertificate from "./pages/admin/AdminCertificate";
import AdminTaskReview from "./pages/admin/AdminTaskReview";

/* =================== COMPANY =================== */
import HireTalent from "./company/HireTalent";
import CompanyDashboardLayout from "./company/CompanyDashboardLayout";
import CompanyDashboardHome from "./company/CompanyDashboardHome";
import CompanySidebar from "./company/CompanySidebar";
import CompanyTopbar from "./company/CompanyTopbar";
import PostJob from "./company/PostJob";
import Applications from "./company/Applications";
import Billing from "./company/Billing";
import CompanySettings from "./company/CompanySettings";
import CandidateProfile from "./company/CandidateProfile";
import JobListings from "./company/JobListings";

export default function App() {
  return (
    <Router>
      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Hero />
              <Pillars />
              <USP />
              <Testimonials />
              <ProjectsSection />
              <CTA />
              <Footer />
            </>
          }
        />

        {/* PROGRAMS */}
        <Route
          path="/programs"
          element={<><Navbar /><Programs /><Footer /></>}
        />
        <Route
          path="/programs/:id"
          element={<><Navbar /><ProgramDetail /><Footer /></>}
        />

        {/* SERVICES */}
        <Route
          path="/services"
          element={<><Navbar /><Services /><Footer /></>}
        />

        {/* INTERNSHIP */}
        <Route
          path="/internship"
          element={<><Navbar /><Internship /><Footer /></>}
        />

        {/* STORE */}
        <Route
          path="/store"
          element={<><Navbar /><SoftAuraStore /><Footer /></>}
        />

        {/* INTERNSHIP DASHBOARD */}
        <Route path="/internship-dashboard" element={<InternshipDashboard />}>
          <Route index element={<DashboardHome />} />
          <Route path="home" element={<DashboardHome />} />
          <Route path="profile" element={<Profile />} />
          <Route path="progress" element={<Progress />} />
          <Route path="tasks" element={<Tasks />} />
         <Route path="submit/:taskId" element={<SubmitTask />} />
          <Route path="resources" element={<Resources />} />
          <Route path="certificates" element={<Certificates />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<Settings />} />
          <Route path="profilecard" element={<ProfileCard />} />
          <Route path="panel" element={<AnnouncementsPanel />} />
          <Route path="attendance" element={<AttendancePanel />} />
          <Route path="taskpanel" element={<TasksPanel />} />
          <Route path="projectprogress" element={<ProjectsProgress />} />
        </Route>

        {/* COMPANY DASHBOARD */}
        <Route path="/company-dashboard" element={<CompanyDashboardLayout />}>
          <Route index element={<CompanyDashboardHome />} />
          
           <Route path="company-sidebar" element={<CompanySidebar />} />
          <Route path="company-topbar" element={<CompanyTopbar />} />
          <Route path="post-job" element={<PostJob />} />
          <Route path="applications" element={<Applications />} />
          <Route path="billing" element={<Billing />} />


          <Route path="candidate/:id" element={<CandidateProfile />} />
          <Route path="job-listings" element={<JobListings />} />


          <Route path="settings" element={<CompanySettings />} />
        </Route>

{/* 🧑‍💼 PUBLIC JOBS (Intern + Experienced) */}
<Route
  path="/jobs"
  element={
    <>
      <Navbar />
      <Jobs />
      <Footer />
    </>
  }
/>
<Route
  path="/jobs/:id"
  element={
    <>
      <Navbar />
      <JobDetail />
      <Footer />
    </>
  }
/>
        {/* ADMIN */}
        <Route path="/login-admin" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />}>
          <Route index element={<Overview />} />
          <Route path="users" element={<Users />} />
          <Route path="projects" element={<Projects />} />
          <Route path="payments" element={<Payments />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="notifications" element={<AdminNotificationSettings />} />
          <Route path="assign-task" element={<AssignTask />} />
          <Route path="resources" element={<ResourceAdmin />} />
          <Route path="certificates" element={<AdminCertificate />} />
          <Route path="review-task/:internTaskId" element={<AdminTaskReview />} />
        </Route>

        {/* COMPANY LANDING */}
        <Route
          path="/hire-talent"
          element={<><Navbar /><HireTalent /><Footer /></>}
        />

        {/* AUTH */}
        <Route path="/signup" element={<><Navbar /><SignupPage /><Footer /></>} />
        <Route path="/login" element={<><Navbar /><LoginPage /><Footer /></>} />

        {/* PAYMENT */}
        <Route path="/internship-plan" element={<InternshipPlan />} />
        <Route path="/payment" element={<PaymentPage />} />

        {/* CONTACT */}
        <Route
          path="/contact"
          element={<><Navbar /><Contact /><Footer /></>}
        />

      </Routes>

      {/* GLOBAL ONLY ONCE */}
      <FloatingContact />
      <ChatBot />
    </Router>
  );
}
