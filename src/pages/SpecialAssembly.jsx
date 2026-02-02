import React from "react";
import Layout from "../layout/Layout";
import Banner from "../utils/Banner";

function SpecialAssembly() {
  return (
    <>
      <Layout>
        <Banner title={"Special Assembly"} />
        <div className="container mx-auto">
          <h4 className="text-3xl font-bold text-gray-900 underline underline-offset-8 my-8 mx-14">
            Special Assemblies
          </h4>

          <table className="table w-11/12 m-auto border border-separate border-spacing-1 text-left mt-11 mb-16 px-2 bg-[#EEEEEE] rounded-lg">
            <thead>
              <tr className="text-xl font-['lora'] font-semibold">
                <th className="border border-b-[#D32F2F] py-[6px] font-['lora'] border-b-4">
                  Month
                </th>
                <th className="border border-b-[#D32F2F] py-[6px] font-['lora'] border-b-4">
                  Assembly
                </th>
                <th className="border border-b-[#D32F2F] py-[6px] font-['lora'] border-b-4">
                  Organiser
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  className="border-b-2 border-b-[#E6C9CC] py-[6px] text-lg font-['lora'] font-semibold align-top"
                  rowSpan={5}
                >
                  April
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px] ">
                  Welcome Assembly
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Class XII
                </td>
              </tr>
              <tr>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  World Health Day
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Emerald House
                </td>
              </tr>
              <tr>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Baisakhi
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Ruby House
                </td>
              </tr>
              <tr>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Ambedkar Jayanti
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Sapphire House
                </td>
              </tr>
              <tr>
                <td className="border-b-2 border-b-[#E6C9CC] py-[6px]">
                  Id-ul-Fitr
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] py-[6px]">
                  Topaz House
                </td>
              </tr>
              <tr>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]"></td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Earth Day
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Classes III, IV & V
                </td>
              </tr>
              <tr>
                <td className="border-b-2 border-b-[#E6C9CC] py-[6px] text-lg font-['lora'] font-semibold">
                  May
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Labour's Day{" "}
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Class X
                </td>
              </tr>
              <tr>
                <td
                  className="border-b-2 border-b-[#E6C9CC] py-[6px] text-lg font-['lora'] font-semibold align-top"
                  rowSpan={3}
                >
                  August{" "}
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Independence Day{" "}
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  All 4 Houses
                </td>
              </tr>
              <tr>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Rakshabandhan{" "}
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Emerald House
                </td>
              </tr>
              <tr>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Janmashtami
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Classes I & II
                </td>
              </tr>
              <tr>
                <td className="border-b-[4px] border-b-[#D32F2F]  py-[6px] text-lg font-['lora'] font-semibold">
                  September
                </td>
                <td className="border-b-[4px] border-b-[#D32F2F] font-medium py-[6px]">
                  Founder's Day
                </td>
                <td className="border-b-[4px] border-b-[#D32F2F] font-medium py-[6px]">
                  All 4 Houses
                </td>
              </tr>
              <tr>
                <td
                  className="border-b-[4px] border-b-[#D32F2F] py-[6px] text-lg font-['lora'] font-semibold align-top"
                  rowSpan={3}
                >
                  October{" "}
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Gandhi Jayanti{" "}
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Ruby House
                </td>
              </tr>
              <tr>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Dusshera
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Sapphire House
                </td>
              </tr>
              <tr>
                <td className="border-b-[4px] border-b-[#D32F2F]  font-medium py-[6px]">
                  Diwali
                </td>
                <td className="border-b-[4px] border-b-[#D32F2F]  font-medium py-[6px]">
                  Middle School Classes
                </td>
              </tr>
              <tr>
                <td
                  className="border-b-2 border-b-[#E6C9CC] py-[6px] text-lg font-['lora'] font-semibold align-top"
                  rowSpan={3}
                >
                  November{" "}
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px] ">
                  Guru Nanak Jayanti
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px] ">
                  Topaz House
                </td>
              </tr>
              <tr>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  National Education Day
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Emerald House
                </td>
              </tr>
              <tr>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Children's Day
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px]">
                  Staff
                </td>
              </tr>
              <tr>
                <td className="border-b-2 border-b-[#E6C9CC] py-[6px] text-lg font-['lora'] font-semibold">
                  December{" "}
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px] ">
                  Christmas
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px] ">
                  Ruby House
                </td>
              </tr>
              <tr>
                <td
                  className="border-b-2 border-b-[#E6C9CC] py-[6px] text-lg font-['lora'] font-semibold align-top"
                  rowSpan={2}
                >
                  January{" "}
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px] ">
                  Republic Day
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px] ">
                  All 4 Houses
                </td>
              </tr>
              <tr>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px] ">
                  Martyr's Day
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px] ">
                  Sapphire House
                </td>
              </tr>
              <tr>
                <td
                  className="border-b-2 border-b-[#E6C9CC] py-[6px] text-lg font-['lora'] font-semibold align-top"
                  rowSpan={2}
                >
                  February{" "}
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px] ">
                  Basant Panchami
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px] ">
                  Topaz House
                </td>
              </tr>
              <tr>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px] ">
                  National Science Day
                </td>
                <td className="border-b-2 border-b-[#E6C9CC] font-medium py-[6px] ">
                  Class IX
                </td>
              </tr>
              <tr>
                <td className=" py-[6px] text-lg font-['lora'] font-semibold">
                  March{" "}
                </td>
                <td className=" font-medium py-[6px] ">Holi</td>
                <td className="font-medium py-[6px] ">Middle School Classes</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Layout>
    </>
  );
}

export default SpecialAssembly;
