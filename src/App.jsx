
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./components/Pages/Home";
import Services from "./components/Pages/Services";
import Technology from "./components/Pages/Technology";
import Pledge from "./components/Pages/Pledge";
import Career from "./components/Pages/Career";
import About from "./components/Pages/About.jsx";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar/Navbar";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Blog from "./components/Pages/Blog.jsx";
import CareerApplication from "./components/Career/CareerApplication.jsx";
import ExploreMining from "./components/Home/ExploreMining.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx"
import AdminLogin from "./pages/AdminLogin.jsx";
import ChangePassword from "./pages/ChangePassword.jsx";
import AdminBlog from "./pages/AdminBlog.jsx";
import AdminBanners from "./pages/AdminBanners.jsx";
import AdminFooter from "./pages/AdminFooter.jsx";
import AdminCategories from "./pages/AdminCategories.jsx";
import AdminAuthors from "./pages/AdminAuthors.jsx";
import AdminPolicies from "./pages/AdminPolicies.jsx";
import PolicyPage from "./pages/PolicyPage.jsx";
import AdminUpdates from "./pages/AdminUpdates.jsx";
import Impact from "./pages/company/Impact.jsx";
import InvestorRelations from "./pages/company/InvestorRelations.jsx";
import NewsPress from "./pages/company/NewsPress.jsx";
import Events from "./pages/company/Events.jsx";
import Partnerships from "./pages/company/Partnerships.jsx";
import ContactPage from "./components/Navbar/ContactPage.jsx";
import PageNotFound from "./components/PageNotFound.jsx";
import OpenPositions from "./components/Career/OpenPositions.jsx";
import PartnersSection from "./components/Home/PartnerSection.jsx";
import PledgeForm from "./components/Pledge/PLedgeForm.jsx";

function App() {
  return (
    <>
      <Navbar />
      <ScrollToTop />

      <Routes>
        {/* Public website routes */}
        <Route path="/" element={<Home />} />
        {/* <Route path="/services" element={<Services />} /> */}
        <Route path="/technology" element={<Technology />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/pledge" element={<Pledge />} />
        <Route path="/career" element={<Career />} />
        <Route path="/career1" element={<CareerApplication />} />
        <Route path="/about" element={<About />} />
        <Route path="/exploremining" element={<ExploreMining />} />
        <Route path="/contactus" element={<ContactPage />} />
        <Route path="/policies/:slug" element={<PolicyPage />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/investor-relations" element={<InvestorRelations />} />
        <Route path="/news-press" element={<NewsPress />} />
        <Route path="/events" element={<Events />} />
        <Route path="/partnerships" element={<Partnerships />} />
        <Route path="/opportunities" element={<OpenPositions />}/>
        <Route path="/partnersection" element={<PartnersSection />}/>
        <Route path="/pledgeform" element={<PledgeForm />} />


        {/* Public admin login */}
        <Route path="/admin" element={<AdminLogin />} />

        {/* Protected admin routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminBlog />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/categories"
          element={
            <ProtectedRoute>
              <AdminCategories />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/authors"
          element={
            <ProtectedRoute>
              <AdminAuthors />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/updates"
          element={
            <ProtectedRoute>
              <AdminUpdates />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/policies"
          element={
            <ProtectedRoute>
              <AdminPolicies />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/banners"
          element={
            <ProtectedRoute>
              <AdminBanners />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/footer"
          element={
            <ProtectedRoute>
              <AdminFooter />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/changepassword"
          element={
            <ProtectedRoute>
              <ChangePassword />
            </ProtectedRoute>
          }
        />

        {/* Optional login URL alias */}
        <Route
          path="/admin/login"
          element={<Navigate to="/admin" replace />}
        />

      <Route path="*" element={<PageNotFound />} />


      </Routes>

      <Footer />
    </>
  );
}

export default App;
