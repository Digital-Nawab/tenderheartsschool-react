import React from "react";
// import KursiLayout from "../../layout/KursiLayout";
import Banner from "../../utils/Banner";
import KursiLayout from "../../pages/Kursi/KursiLayout";

function Disclouser() {
  return (
    <KursiLayout>
      <Banner />
      <div className="container mx-auto py-4">
        <h5 className="text-[#a51c30] pb-5 font-semibold text-lg sm:text-xl ms-3">
          A : GENERAL INFORMATION :
        </h5>
        <div className="overflow-x-auto bg-gray-50 p-4 rounded-lg shadow-md">
          <table className="table-auto w-full border-collapse border-spacing-0 text-sm sm:text-base">
            <thead>
              <tr className="text-left bg-[#213153] text-white">
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  INFORMATION
                </th>
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  DETAILS
                </th>
              </tr>
            </thead>
            <tbody className="text-sm sm:text-base lg:text-lg">
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  NAME OF THE SCHOOL
                </td>
                <td className="px-2 lg:px-4 py-3">TENDER HEARTS SCHOOL</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  AFFILIATION NO.(IF APPLICABLE)
                </td>
                <td className="px-2 lg:px-4 py-3">2131881</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  SCHOOL CODE (IF APPLICABLE)
                </td>
                <td className="px-2 lg:px-4 py-3">70986</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  COMPLETE ADDRESS WITH PIN CODE
                </td>
                <td className="px-2 lg:px-4 py-3">
                  GS-160, ADHAR KHERA, KURSI ROAD, LUCKNOW-226026
                </td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  PRINCIPAL NAME
                </td>
                <td className="px-2 lg:px-4 py-3">Mrs. Priya Nanda</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  PRINCIPAL QUALIFICATION
                </td>
                <td className="px-2 lg:px-4 py-3">MA, M.Ed.</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  SCHOOL EMAIL ID
                </td>
                <td className="px-2 lg:px-4 py-3">tenderheartskrd@gmail.com</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  CONTACT DETAILS (LANDLINE/MOBILE)
                </td>
                <td className="px-2 lg:px-4 py-3">+91 7054070999</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="container mx-auto py-4">
        <h5 className="text-[#a51c30] pb-5 font-semibold text-lg sm:text-xl ms-3">
          B : DOCUMENTS AND INFORMATION:
        </h5>
        <div className="overflow-x-auto bg-gray-50 p-4 rounded-lg shadow-md">
          <table className="table-auto w-full border-collapse border-spacing-0 text-sm sm:text-base">
            <thead>
              <tr className="text-left bg-[#213153] text-white">
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  DOCUMENTS/INFORMATION
                </th>
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  LINKS
                </th>
              </tr>
            </thead>
            <tbody className="text-sm sm:text-base lg:text-lg">
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  COPIES OF AFFILIATION/UPGRADATION LETTER AND RECENT EXTENSION
                  OF AFFILIATION, IF ANY
                </td>
                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="/assets/pdf/B1.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    View
                  </a>
                </td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  CERTIFICATE OF REGISTRATION from 1st to 5th
                </td>
                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="/assets/pdf/CertificateofTENDER_HEARTS_SCHOOL7_22_2024_10_49_37_AM1_5.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    View
                  </a>
                </td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  CERTIFICATE OF REGISTRATION from 6th to 8th
                </td>
                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="/assets/pdf/CertificateofTENDER_HEARTS_SCHOOL7_22_2024_10_49_37_AM6_8.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    View
                  </a>
                </td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  COPY OF NO OBJECTION CERTIFICATE (NOC) ISSUED, IF APPLICABLE,
                  BY THE STATE GOVT./UT
                </td>

                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="/assets/pdf/B2.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    View
                  </a>
                </td>
              </tr>
              {/* <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  COPIES OF RECOGNITION CERTIFICATE UNDER RTE ACT, 2009, AND ITS
                  RENEWAL IF APPLICABLE
                </td>
                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="/assets/pdf/B3.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    View
                  </a>
                </td>
              </tr> */}
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  COPIES OF SOCIETIES/TRUST/COMPANY REGISTRATION/RENEWAL
                  CERTIFICATE
                </td>
                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="/assets/pdf/B4.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    View
                  </a>
                </td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  COPY OF VALID FIRE SAFETY CERTIFICATE ISSUED BY THE COMPETENT
                  AUTHORITY
                </td>
                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="/assets/pdf/B5.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    View
                  </a>
                </td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  COPY OF THE DEO CERTIFICATE SUBMITTED BY THE SCHOOL FOR
                  AFFILIATION/UPGRADATION/EXTENSION OF AFFILIATION OR SELF
                  CERTIFICATION BY SCHOOL
                </td>
                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="/assets/pdf/B6.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    View
                  </a>
                </td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  COPIES OF VALID WATER, HEALTH, AND SANITATION CERTIFICATES
                </td>
                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="/assets/pdf/B7.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    View
                  </a>
                </td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  COPY OF VALID BUILDING SAFETY CERTIFICATE AS PER THE NATIONAL
                  BUILDING CODE
                </td>
                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="/assets/pdf/B8.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    View
                  </a>
                </td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  CERTIFICATE OF LAND
                </td>
                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="/assets/pdf/B9.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    View
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <h5 className="pt-5 text-sm md:text-md lg:text-lg mx-4">
          <span className="font-bold">NOTE:</span> THE SCHOOL NEEDS TO UPLOAD
          SELF-ATTESTED COPIES OF THE ABOVE-LISTED DOCUMENTS DULY SIGNED BY THE
          CHAIRMAN/MANAGER/SECRETARY AND THE PRINCIPAL. IN CASE IT IS NOTICED AT
          A LATER STAGE THAT THE UPLOADED DOCUMENTS ARE NOT GENUINE, THE SCHOOL
          SHALL BE LIABLE FOR ACTION AS PER NORMS.
        </h5>
      </div>
      <div className="container mx-auto py-4">
        <h5 className="text-[#a51c30] pb-5 font-semibold text-lg sm:text-xl ms-3">
          C : RESULT AND ACADEMICS :
        </h5>
        <div className="overflow-x-auto bg-gray-50 p-4 rounded-lg shadow-md">
          <table className="table-auto w-full border-collapse border-spacing-0 text-sm sm:text-base">
            <thead>
              <tr className="text-left bg-[#213153] text-white">
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  DOCUMENTS/INFORMATION
                </th>
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  LINKS
                </th>
              </tr>
            </thead>
            <tbody className="text-sm sm:text-base lg:text-lg">
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  LAST THREE-YEAR RESULT OF THE BOARD EXAMINATION AS PER
                  APPLICABILITY
                </td>
                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="/assets/pdf/C1.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    View
                  </a>
                </td>
              </tr>
              {/* <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  FEE STRUCTURE OF THE SCHOOL
                </td>
                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="/assets/pdf/C2.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    View
                  </a>
                </td>
              </tr> */}
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  ANNUAL ACADEMIC CALENDER
                </td>
                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="/assets/pdf/C3.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    View
                  </a>
                </td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  LIST OF SCHOOL MANAGEMENT COMMITTEE (SMC)
                </td>
                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="/assets/pdf/C4.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    View
                  </a>
                </td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  List of Parent Teachers Association (PTA) Members
                </td>
                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="/assets/pdf/C5.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    View
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="container mx-auto py-4">
        <h5 className="text-[#a51c30] pb-5 font-semibold text-lg sm:text-xl ms-3">
          D : STAFF (TEACHING) :
        </h5>
        <div className="overflow-x-auto bg-gray-50 p-4 rounded-lg shadow-md">
          <table className="table-auto w-full border-collapse border-spacing-0 text-sm sm:text-base">
            <thead>
              <tr className="text-left bg-[#213153] text-white">
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  INFORMATION
                </th>
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  DETAILS
                </th>
              </tr>
            </thead>
            <tbody className="text-sm sm:text-base lg:text-lg">
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">PRINCIPAL</td>
                <td className="px-2 lg:px-4 py-3">Yes</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  TOTAL NO. OF TEACHERS
                </td>
                <td className="px-2 lg:px-4 py-3">48</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">PGT</td>
                <td className="px-2 lg:px-4 py-3">12</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  TGT (9th to 10th )
                </td>
                <td className="px-2 lg:px-4 py-3">7</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  TGT (6th to 8th )
                </td>
                <td className="px-2 lg:px-4 py-3">7</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">PRT</td>
                <td className="px-2 lg:px-4 py-3">10</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">NTT</td>
                <td className="px-2 lg:px-4 py-3">8</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  TEACHERS SECTION RATIO
                </td>
                <td className="px-2 lg:px-4 py-3">1.5:1</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  DETAILS OF SPECIAL EDUCATOR
                </td>
                <td className="px-2 lg:px-4 py-3">00</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  DETAILS OF COUNSELLOR AND WELLNESS TEACHER
                </td>
                <td className="px-2 lg:px-4 py-3">01</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="container mx-auto py-4">
        <h5 className="text-[#a51c30] pb-5 font-semibold text-lg sm:text-xl ms-3">
          RESULT CLASS: X
        </h5>
        <div className="overflow-x-auto bg-gray-50 p-4 rounded-lg shadow-md">
          <table className="table-auto w-full border-collapse border-spacing-0 text-sm sm:text-base">
            <thead>
              <tr className="text-left bg-[#213153] text-white">
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  YEAR
                </th>
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  NO. OF REGISTERED STUDENTS
                </th>
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  NO. OF STUDENTS PASSED
                </th>
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  PASS PERCENTAGE
                </th>
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  REMARKS
                </th>
              </tr>
            </thead>
            <tbody className="text-sm sm:text-base lg:text-lg">
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">2023</td>
                <td className="px-2 lg:px-4 py-3">83</td>
                <td className="px-2 lg:px-4 py-3">83</td>
                <td className="px-2 lg:px-4 py-3">100%</td>
                <td className="px-2 lg:px-4 py-3"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="container mx-auto py-4">
        <h5 className="text-[#a51c30] pb-5 font-semibold text-lg sm:text-xl ms-3">
          RESULT CLASS: XII
        </h5>
        <div className="overflow-x-auto bg-gray-50 p-4 rounded-lg shadow-md">
          <table className="table-auto w-full border-collapse border-spacing-0 text-sm sm:text-base">
            <thead>
              <tr className="text-left bg-[#213153] text-white">
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  YEAR
                </th>
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  NO. OF REGISTERED STUDENTS
                </th>
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  NO. OF STUDENTS PASSED
                </th>
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  PASS PERCENTAGE
                </th>
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  REMARKS
                </th>
              </tr>
            </thead>
            <tbody className="text-sm sm:text-base lg:text-lg">
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">2023</td>
                <td className="px-2 lg:px-4 py-3">57</td>
                <td className="px-2 lg:px-4 py-3">57</td>
                <td className="px-2 lg:px-4 py-3">100%</td>
                <td className="px-2 lg:px-4 py-3"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="container mx-auto py-4">
        <h5 className="text-[#a51c30] pb-5 font-semibold text-lg sm:text-xl ms-3">
          E : SCHOOL INFRASTRUCTURE
        </h5>
        <div className="overflow-x-auto bg-gray-50 p-4 rounded-lg shadow-md">
          <table className="table-auto w-full border-collapse border-spacing-0 text-sm sm:text-base">
            <thead>
              <tr className="text-left bg-[#213153] text-white">
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  INFORMATION
                </th>
                <th
                  scope="col"
                  className="px-2 lg:px-4 py-2 text-base sm:text-lg font-bold border-b-4 border-[#a51c30] "
                >
                  DETAILS
                </th>
              </tr>
            </thead>
            <tbody className="text-sm sm:text-base lg:text-lg">
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  TOTAL CAMPUS AREA OF THE SCHOOL (IN SQ MTR)
                </td>
                <td className="px-2 lg:px-4 py-3">12820</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  NO. AND SIZE OF THE CLASS ROOMS (IN SQ MTR)
                </td>
                <td className="px-2 lg:px-4 py-3">29& 46.45</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  NO. AND SIZE OF LABORATORIES INCLUDING COMPUTER LABS (IN SQ
                  MTR)
                </td>
                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="/assets/pdf/E1.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    View
                  </a>
                </td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  INTERNET FACILITY
                </td>
                <td className="px-2 lg:px-4 py-3">YES</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  NO. OF GIRLS TOILETS
                </td>
                <td className="px-2 lg:px-4 py-3">12</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  NO. OF BOYS TOILETS
                </td>
                <td className="px-2 lg:px-4 py-3">12</td>
              </tr>
              <tr className="border-b-2 border-[#E6C9CC]">
                <td className="px-2 lg:px-4 py-3 font-semibold">
                  LINK OF YOUTUBE VIDEO OF THE INSPECTION OF SCHOOL COVERING THE
                  INFRASTRUCTURE OF THE SCHOOL
                </td>
                <td className="px-2 lg:px-4 py-3">
                  <a
                    href="https://youtu.be/JnDunNe-DjI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    https://youtu.be/JnDunNe-DjI
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </KursiLayout>
  );
}

export default Disclouser;
