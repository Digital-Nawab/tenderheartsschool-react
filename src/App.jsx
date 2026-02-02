import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import AOS from "aos";
import "aos/dist/aos.css";
import Loader from "./utils/Loader";
import Primary from "./pages/Primary";
import THSNurseryProgram from "./pages/THSNurseryProgram";
import THSKindergartenProgram from "./pages/THSKindergartenProgram";
import THSPreNurseryProgram from "./pages/THSPreNurseryProgram ";
import THSMiddleSchoolProgram from "./pages/THSMiddleSchoolProgram ";
import THSSeniorSchoolProgram from "./pages/THSSeniorSchoolProgram ";
import BranchGallery from "./pages/branches/BranchGallery";
import Disclouser from "./components/kursiBranch/Disclouser";
import JuniorGallery from "./pages/Jounior/JuniorGallery";
import SeniorGallery from "./pages/senior/SeniorGallery";
import KursiGallery from "./pages/Kursi/KursiGallery";
import Tour from "./pages/Tour";
import SmoothScroll from "./utils/SmoothScroll";
import { Toaster } from "react-hot-toast";
import ThankYouPage from "./pages/ThankYou";
import News from "./pages/News";
import Tc from "./pages/TC";

// Lazy-loaded components
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Result = lazy(() => import("./pages/Result"));
const Gallery = lazy(() => import("./pages/Gallery"));
const GalleryDetail = lazy(() => import("./pages/GalleryDetail"));
const Notices = lazy(() => import("./pages/Notices"));
const Career = lazy(() => import("./pages/Career"));
const Message = lazy(() => import("./pages/Message"));
const Holidays = lazy(() => import("./branches/Holidays"));
const AdmissionPro = lazy(() => import("./pages/AdmissionPro"));
const Facility = lazy(() => import("./pages/Facility"));
const Faq = lazy(() => import("./pages/Faq"));
const SpecialAssembly = lazy(() => import("./pages/SpecialAssembly"));
const SchoolUniform = lazy(() => import("./pages/SchoolUniform"));
const BookList = lazy(() => import("./pages/BookList"));
const Prospectus = lazy(() => import("./pages/Prospectus"));
const Assessment = lazy(() => import("./pages/Assesment"));
const FeeStructure = lazy(() => import("./pages/FeeStructure"));
const Syllabus = lazy(() => import("./pages/Syllabus"));

// Branch-specific components
const Kursi = lazy(() => import("./pages/branches/Kursi"));
const Janki = lazy(() => import("./pages/branches/Janki"));
const MahaS = lazy(() => import("./pages/branches/MahaS"));
const MahaJ = lazy(() => import("./pages/branches/MahaJ"));
const KursiAbout = lazy(() => import("./pages/Kursi/KursiAbout"));
const JankiAbout = lazy(() => import("./pages/janki/JankiAbout"));
const SyllabusKursiRoard = lazy(
  () => import("./pages/Kursi/SyllabusKursiRoard")
);
const TimeTableKursiRoard = lazy(
  () => import("./pages/Kursi/TimeTableKursiRoard")
);
const CoCurricularKursiRoard = lazy(
  () => import("./pages/Kursi/CoCurricularKursiRoard")
);
const SyllabusJankiPuram = lazy(
  () => import("./pages/janki/SyllabusJankiPuram")
);
const JankiGallery = lazy(() => import("./pages/janki/JankiGallery"));
const JankiFeeStructure = lazy(() => import("./pages/janki/JankiFeeStructure"));
const TimeTableJankiPuram = lazy(
  () => import("./pages/janki/TimeTableJankiPuram")
);
const JankiBookList = lazy(() => import("./pages/janki/JankiBookList"));
const CoCurricularJankiPuram = lazy(
  () => import("./pages/janki/CoCurricularJankiPuram")
);
const KursiFeeStructure = lazy(() => import("./pages/Kursi/KursiFeeStructure"));

// Junior and Senior-specific components
const JrAboutPage = lazy(() => import("./pages/Jounior/JrAboutPage"));
const JrBookList = lazy(() => import("./pages/Jounior/JrBookList"));
const JouniorFeeStructure = lazy(
  () => import("./pages/Jounior/JouniorFeeStructure")
);
const TimeTableMahaJunior = lazy(
  () => import("./pages/Jounior/TimeTableMahaJunior")
);
const SrAbout = lazy(() => import("./pages/senior/SrAbout"));
const SyllabusMahaSenior = lazy(
  () => import("./pages/senior/SyllabusMahaSenior")
);
const TimeTableMahaSenior = lazy(
  () => import("./pages/senior/TimeTableMahaSenior")
);
const CoCurricularMahaSenior = lazy(
  () => import("./pages/senior/CoCurricularMahaSenior")
);
const SrBookList = lazy(() => import("./pages/senior/SrBookList"));
const SeniorFeeStructure = lazy(
  () => import("./pages/senior/SeniorFeeStructure")
);
const SyllabusMahaJunior = lazy(
  () => import("./pages/Jounior/SyllabusMahaJunior")
);
const CoCurricularMahaJunior = lazy(
  () => import("./pages/Jounior/CoCurricularMahaJunior")
);

function App() {
  useEffect(() => {
    AOS.init(); // Initialize AOS for animations
  }, []);

  return (
    <>
      <BrowserRouter>
        <Suspense fallback={<Loader />}>
          <Routes>
            {/* General routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/result" element={<Result />} />
            <Route path="/news" element={<News />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/gallery/:url?" element={<GalleryDetail />} />
            <Route path="/notices" element={<Notices />} />
            <Route path="/career" element={<Career />} />
            <Route path="/:url?" element={<Message />} />
            <Route path="/:url?/holiday" element={<Holidays />} />
            <Route path="/:url?/facility" element={<Facility />} />
            <Route path="/:url?/faq" element={<Faq />} />
            <Route path="/:url?/admission" element={<AdmissionPro />} />

            {/* Branch routes */}
            <Route path="/ths-international-kursi-road" element={<Kursi />} />
            <Route path="/jankipuram-branch" element={<Janki />} />
            <Route path="/mahanagar-(senior)-branch" element={<MahaS />} />
            <Route path="/mahanagar-junior-branch" element={<MahaJ />} />
            <Route path="/school_tour" element={<Tour />} />
            <Route path="/transfer_certificate" element={<Tc />} />


            {/* Program-specific routes */}
            <Route path="ths-international-kursi-road/primary" element={<Primary />} />
            <Route
              path="ths-international-kursi-road/nursery"
              element={<THSNurseryProgram />}
            />
            <Route
              path="ths-international-kursi-road/kinderGarten"
              element={<THSKindergartenProgram />}
            />
            <Route
              path="ths-international-kursi-road/ths_pre_nursery"
              element={<THSPreNurseryProgram />}
            />
            <Route
              path="ths-international-kursi-road/ths_middle_school"
              element={<THSMiddleSchoolProgram />}
            />
            <Route
              path="ths-international-kursi-road/ths_senior_school"
              element={<THSSeniorSchoolProgram />}
            />

            {/* Additional routes */}
            <Route path="/branch_gallery/:url?" element={<BranchGallery />} />
            <Route path="/disclosure" element={<Disclouser />} />
            <Route path="/thank-you" element={<ThankYouPage />} />
            <Route
              path="/:url?/special_assembly"
              element={<SpecialAssembly />}
            />
            <Route path="/:url?/school_uniform" element={<SchoolUniform />} />
            <Route path="/ths-international-kursi-road/book_list" element={<BookList />} />
            <Route path="/:url?/prospectus" element={<Prospectus />} />
            <Route path="/:url?/assesment" element={<Assessment />} />

            {/* Fee structure routes */}
            <Route path="/fee_structure" element={<FeeStructure />} />
            <Route
              path="/mahanagar-junior-branch/fee_structure"
              element={<JouniorFeeStructure />}
            />
            <Route
              path="/mahanagar-(senior)-branch/fee_structure"
              element={<SeniorFeeStructure />}
            />
            <Route
              path="/ths-international-kursi-road/fee_structure"
              element={<KursiFeeStructure />}
            />
            <Route
              path="/jankipuram-branch/fee_structure"
              element={<JankiFeeStructure />}
            />

            {/* Syllabus and curriculum routes */}
            <Route path="/syllabus" element={<Syllabus />} />
            <Route
              path="/ths-international-kursi-road/syllabus"
              element={<SyllabusKursiRoard />}
            />
            <Route
              path="/mahanagar-(senior)-branch/syllabus"
              element={<SyllabusMahaSenior />}
            />
            <Route
              path="/jankipuram-branch/syllabus"
              element={<SyllabusJankiPuram />}
            />
            <Route
              path="/mahanagar-junior-branch/syllabus"
              element={<SyllabusMahaJunior />}
            />

            {/* time - table   */}
            <Route
              path="/mahanagar-(senior)-branch/time_table"
              element={<TimeTableMahaSenior />}
            />
            <Route
              path="/mahanagar-junior-branch/time_table"
              element={<TimeTableMahaJunior />}
            />
            <Route
              path="/ths-international-kursi-road/time_table"
              element={<TimeTableKursiRoard />}
            />
            <Route
              path="/jankipuram-branch/time_table"
              element={<TimeTableJankiPuram />}
            />

            {/* Co-curricular activities  */}
            <Route
              path="/ths-international-kursi-road/co_curricular"
              element={<CoCurricularKursiRoard />}
            />
            <Route
              path="/mahanagar-(senior)-branch/co_curricular"
              element={<CoCurricularMahaSenior />}
            />
            <Route
              path="/mahanagar-junior-branch/co_curricular"
              element={<CoCurricularMahaJunior />}
            />
            <Route
              path="/jankipuram-branch/co_curricular"
              element={<CoCurricularJankiPuram />}
            />

            {/* About pages */}
            <Route
              path="/mahanagar-junior-branch/about"
              element={<JrAboutPage />}
            />
            <Route path="/mahanagar-(senior)-branch/about" element={<SrAbout />} />
            <Route path="/ths-international-kursi-road/about" element={<KursiAbout />} />
            <Route path="/jankipuram-branch/about" element={<JankiAbout />} />

            {/* Book list routes */}
            <Route
              path="/mahanagar-junior-branch/book_list"
              element={<JrBookList />}
            />
            <Route
              path="/mahanagar-(senior)-branch/book_list"
              element={<SrBookList />}
            />
            <Route
              path="/jankipuram-branch/book_list"
              element={<JankiBookList />}
            />

            {/* gallery  */}
            <Route
              path="/mahanagar-junior-branch/gallery"
              element={<JuniorGallery />}
            />
            <Route
              path="/mahanagar-(senior)-branch/gallery"
              element={<SeniorGallery />}
            />
            <Route
              path="/ths-international-kursi-road/gallery"
              element={<KursiGallery />}
            />
            <Route path="/jankipuram-branch/gallery" element={<JankiGallery />} />
          </Routes>
          <Toaster containerStyle={{ position: "fixed", zIndex: 99999 }} />
        </Suspense>
      </BrowserRouter>
    </>
  );
}

export default App;

// import React, { Suspense, lazy, useEffect } from "react";
// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import "./App.css";
// import Loader from "./utils/Loader";
// import Primary from "./pages/Primary";
// import THSNurseryProgram from "./pages/THSNurseryProgram";
// import THSKindergartenProgram from "./pages/THSKindergartenProgram";
// import THSPreNurseryProgram from "./pages/THSPreNurseryProgram ";
// import THSMiddleSchoolProgram from "./pages/THSMiddleSchoolProgram ";
// import THSSeniorSchoolProgram from "./pages/THSSeniorSchoolProgram ";

// const Home = lazy(() => import("./pages/Home"));
// const About = lazy(() => import("./pages/About"));
// const Contact = lazy(() => import("./pages/Contact"));
// const Gallery = lazy(() => import("./pages/Gallery"));
// const GalleryDetail = lazy(() => import("./pages/GalleryDetail"));
// const Notices = lazy(() => import("./pages/Notices"));
// const Career = lazy(() => import("./pages/Career"));
// const Message = lazy(() => import("./pages/Message"));
// const Holidays = lazy(() => import("./branches/Holidays"));
// const AdmissionPro = lazy(() => import("./pages/AdmissionPro"));
// const Facility = lazy(() => import("./pages/Facility"));
// const Faq = lazy(() => import("./pages/Faq"));
// const Kursi = lazy(() => import("./pages/branches/Kursi"));
// const SpecialAssembly = lazy(() => import("./pages/SpecialAssembly"));
// const SchoolUniform = lazy(() => import("./pages/SchoolUniform"));
// const BookList = lazy(() => import("./pages/BookList"));
// const Prospectus = lazy(() => import("./pages/Prospectus"));
// const Assessment = lazy(() => import("./pages/Assesment"));
// const Janki = lazy(() => import("./pages/branches/Janki"));
// const MahaS = lazy(() => import("./pages/branches/MahaS"));
// const MahaJ = lazy(() => import("./pages/branches/MahaJ"));
// import AOS from "aos";
// import "aos/dist/aos.css";
// import BranchGallery from "./pages/branches/BranchGallery";
// import Disclouser from "./components/kursiBranch/Disclouser";
// import FeeStructure from "./pages/FeeStructure";
// import Syllabus from "./pages/Syllabus";
// import JrAboutPage from "./pages/Jounior/JrAboutPage";
// import JrBookList from "./pages/Jounior/JrBookList";
// import SrAbout from "./pages/senior/SrAbout";
// import SrBookList from "./pages/senior/SrBookList";
// import KursiAbout from "./pages/Kursi/KursiAbout";
// import JankiAbout from "./pages/janki/jankiAbout";
// import SyllabusKursiRoard from "./pages/Kursi/SyllabusKursiRoard";
// import TimeTableKursiRoard from "./pages/Kursi/TimeTableKursiRoard";
// import CoCurricularKursiRoard from "./pages/Kursi/CoCurricularKursiRoard";
// import SyllabusJankiPuram from "./pages/janki/SyllabusJankiPuram";
// import JankiFeeStructure from "./pages/janki/JankiFeeStructure";
// import JouniorFeeStructure from "./pages/Jounior/JouniorFeeStructure";
// import KursiFeeStructure from "./pages/Kursi/KursiFeeStructure";
// import SeniorFeeStructure from "./pages/senior/SeniorFeeStructure";

// function App() {
//   useEffect(() => {
//     AOS.init();
//   }, []);

//   return (
//     <BrowserRouter>
//       <Suspense fallback={<Loader />}>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/gallery" element={<Gallery />} />
//           <Route path="/gallery/:url?" element={<GalleryDetail />} />
//           <Route path="/notices" element={<Notices />} />
//           <Route path="/career" element={<Career />} />
//           <Route path="/:url?" element={<Message />} />
//           <Route path="/:url?/holiday" element={<Holidays />} />
//           <Route path="/:url?/facility" element={<Facility />} />
//           <Route path="/:url?/faq" element={<Faq />} />
//           <Route path="/:url?/admission" element={<AdmissionPro />} />
//           <Route path="/ths-international-kursi-road" element={<Kursi />} />
//           <Route path="/jankipuram-branch" element={<Janki />} />
//           <Route path="/mahanagar-(senior)-branch" element={<MahaS />} />
//           <Route path="/mahanagar-junior-branch" element={<MahaJ />} />
//           <Route path="/:url?/special_assembly" element={<SpecialAssembly />} />
//           <Route path="/:url?/school_uniform" element={<SchoolUniform />} />
//           <Route path="/ths-international-kursi-road/book_list" element={<BookList />} />
//           <Route path="/:url?/prospectus" element={<Prospectus />} />
//           <Route path="/:url?/assesment" element={<Assessment />} />
//           <Route path="/primary" element={<Primary />} />
//           <Route path="/nursery" element={<THSNurseryProgram />} />
//           <Route path="/kinderGarten" element={<THSKindergartenProgram />} />
//           <Route path="/ths_pre_nursery" element={<THSPreNurseryProgram />} />
//           <Route path="/branch_gallery/:url?" element={<BranchGallery />} />
//           <Route path="/disclouser" element={<Disclouser />} />
//           <Route
//             path="/mahanagar-junior-branch/book_list"
//             element={<JrBookList />}
//           />
//           <Route
//             path="/mahanagar-(senior)-branch/book_list"
//             element={<SrBookList />}
//           />
//           <Route path="/fee_structure" element={<FeeStructure />} />
//           <Route path="/syllabus" element={<Syllabus />} />
//           <Route path="/mahanagar-junior-branch/about" element={<JrAboutPage />} />
//           <Route path="/mahanagar-(senior)-branch/about" element={<SrAbout />} />
//           <Route path="/ths-international-kursi-road/about" element={<KursiAbout />} />
//           <Route
//             path="/ths-international-kursi-road/syllabus"
//             element={<SyllabusKursiRoard />}
//           />
//           <Route
//             path="/ths-international-kursi-road/co_curricular"
//             element={<CoCurricularKursiRoard />}
//           />
//           <Route
//             path="/ths-international-kursi-road/time_table"
//             element={<TimeTableKursiRoard />}
//           />
//           <Route path="/jankipuram-branch/about" element={<JankiAbout />} />
//           <Route
//             path="/jankipuram-branch/syllabus"
//             element={<SyllabusJankiPuram />}
//           />
//           <Route
//             path="/mahanagar-junior-branch/syllabus"
//             element={<JankiAbout />}
//           />

//           {/* ================================= fee structure =================================  */}

//           <Route
//             path="/mahanagar-junior-branch/fee_structure"
//             element={<JouniorFeeStructure />}
//           />
//           <Route
//             path="/mahanagar-(senior)-branch/fee_structure"
//             element={<SeniorFeeStructure />}
//           />
//           <Route
//             path="/ths-international-kursi-road/fee_structure"
//             element={<KursiFeeStructure />}
//           />
//           <Route
//             path="/jankipuram-branch/fee_structure"
//             element={<JankiFeeStructure />}
//           />

//           <Route
//             path="/ths_middle_school"
//             element={<THSMiddleSchoolProgram />}
//           />
//           <Route
//             path="/ths_senior_school"
//             element={<THSSeniorSchoolProgram />}
//           />
//         </Routes>
//       </Suspense>
//     </BrowserRouter>
//   );
// }

// export default App;
