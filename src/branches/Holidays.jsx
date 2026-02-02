import React from "react";
import Layout from "../layout/Layout";
import Banner from "../utils/Banner";
import { Link, useLocation } from "react-router-dom";
const Holidays = () => {
  return (
    <>
      <Layout>
        {/* <Banner title={"Holidays"}></Banner> */}
        <section className="holiday-section">
          <div className="container mx-auto p-5 lg:p-16">
            <h4
              data-aos="fade-down"
              className="text-4xl font-['lora'] font-semibold text-gray-900 underline underline-offset-8"
            >
              Holidays
            </h4>
            <div className=" pt-10">
              {/* holiday name and date */}
              <table
                data-aos="fade-down"
                className="table-fixed border border-separate border-spacing-2 w-full mx-auto text-left bg-[#EEEEEE] rounded-md"
              >
                <thead className="">
                  <tr className="text-2xl ">
                    <th className="font-['lora'] font-semibold border-b-4 border-b-[#D32F2F] py-2">
                      Holiday Name
                    </th>
                    <th className="font-['lora'] font-semibold border-b-4 border-b-[#D32F2F]">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="text-md lg:text-lg">
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      MAHA SHIVRATRI
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      26 Feb 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      HOLI
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      14 April 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Id-ul-Fitr
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      31 March 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Ambedkar Jayanti
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      14 April 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Ram Navmi
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      6 April 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Mahavir Jayanti
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      10 April 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Muharram
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      27 July 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Rakshabandhan
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      9 August 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Janmashtami
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      16 August 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Eid-e-Milad/ Barawafat
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      5 September 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Gandhi Jayanti
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      02 October 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Dussehra
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      02 October 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Diwali
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      20 October to 23 October 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Guru Nanak Jayanti
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      5 November 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Guru Teg Bahadur Shaheed Diwas
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      24 November 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Christmas
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      25 December 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Hazrat Ali Birthday
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      14 January 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Maha Shivratri
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      26 February 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Holi
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      14 - 15 March 2025
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC] font-bold">
                      Id-ul-Fitr
                    </td>
                    <td className="py-1 border-b-2 border-b-[#E6C9CC]">
                      31 March 2025
                    </td>
                  </tr>
                </tbody>
              </table>
              <section className="flex gap-6 w-full my-6">
                {/* summer vacation */}
                <table
                  data-aos="fade-down"
                  className="table-fixed border border-separate border-spacing-2 mx-auto text-left bg-[#EEEEEE] rounded-md w-1/2"
                >
                  <thead>
                    <tr className="text-xl">
                      <th className="font-['lora'] font-semibold border-b-4 border-b-[#D32F2F] py-2">
                        SUMMER VACATION
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-lg">
                    <tr>
                      <td>
                        20 May to 30 June <br />
                        School will reopen on 1 July
                      </td>
                    </tr>
                  </tbody>
                </table>

                {/* winter vacation */}
                <table
                  data-aos="fade-down"
                  className="table-fixed border border-separate border-spacing-2 mx-auto text-left bg-[#EEEEEE] rounded-md w-1/2"
                >
                  <thead>
                    <tr className="text-xl">
                      <th className="font-['lora'] font-semibold border-b-4 border-b-[#D32F2F] py-2">
                        WINTER VACATION
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-lg">
                    <tr>
                      <td>
                        31 December to 9 Jan <br />
                        School will reopen on 10 Jan{" "}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </section>

              <div data-aos="fade-down" className="bg-[#EEEEEE] rounded-md p-3">
                <p>
                  <strong className="text-2xl font-semibold font-['lora']">
                    Note:-
                  </strong>
                </p>
                <ol className="text-lg border-t-4 border-t-[#D32F2F] mt-1 pt-3">
                  <li>
                    <span className="text-[#b71c1c] font-bold">1. </span>The
                    above list of holidays is liable to change. Any change in
                    holidays/vacations will be communicated in advance.
                  </li>
                  <li>
                    <span className="text-[#b71c1c] font-bold">2. </span>For the
                    students of class IX-XII regular classes will be conducted
                    till 30 <sup>th</sup> May 2023 and during Winter.
                  </li>
                  <li>
                    <span className="text-[#b71c1c] font-bold">3. </span>(*)
                    Actual dates may vary based on planetary positions.
                  </li>
                  <b>
                    <li>
                      <span className="text-[#b71c1c] font-bold">4. </span>
                      Summer Camp- 20 <sup>th</sup> May to 30 <sup>th</sup> May
                      2025
                    </li>
                  </b>
                </ol>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Holidays;
