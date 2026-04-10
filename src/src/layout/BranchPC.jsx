import React from "react";
// import Button from "../../utils/Button";
import { NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
  Card,
  Typography,
} from "@material-tailwind/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { CursorArrowRaysIcon } from "@heroicons/react/24/solid";

const data = [
  {
    id: 1,
    name: "Chairman's Message",
    url: "chairman_message",
  },
  {
    id: 2,
    name: "Director's Message",
    url: "director_message",
  },
  {
    id: 3,
    name: "President's Message",
    url: "president_message",
  },
  {
    id: 4,
    name: "Vice-President's Message",
    url: "vicepresident_message",
  },
];
const branches = [
  {
    id: 1,
    name: "THS Internantional (Kursi Road)",
    url: "/ths-international-kursi-road",
  },
  {
    id: 2,
    name: "THS Jankipuram",
    url: "jankipuram-branch",
  },
  {
    id: 2,
    name: "THS Jankipuram",
    url: "mahanagar-(senior)-branch",
  },
  {
    id: 3,
    name: "THS Mahanagar Senior",
    url: "mahanagar-(senior)-branch",
  },
  {
    id: 2,
    name: "THS Jankipuram",
    url: "mahanagar-junior-branch",
  },
  {
    id: 3,
    name: "THS Mahanagar Senior",
    url: "mahanagar-junior-branch",
  },
  {
    id: 4,
    name: "THS Mahanagar Junior",
    url: "mahanagar-junior-branch",
  },
];
const academic_info = [
  {
    id: 10,
    name: "Nursery Class",
    url: "nursery",
    for_branch: "/ths-international-kursi-road",
  },
  {
    id: 9,
    name: "Primary Class",
    url: "primary",
    for_branch: "/ths-international-kursi-road",
  },
  {
    id: 11,
    name: "THS-KindeGarten",
    url: "kinderGarten",
    for_branch: "/ths-international-kursi-road",
  },
  {
    id: 11,
    name: "Syllabus",
    url: "syllabus",
    for_branch: "/ths-international-kursi-road",
  },
  {
    id: 11,
    name: "Fee Stucture",
    url: "fee_structure",
    for_branch: "/ths-international-kursi-road",
  },
  {
    id: 12,
    name: "THS-Pre-Nursery",
    url: "ths_pre_nursery",
    for_branch: "/ths-international-kursi-road",
  },
  {
    id: 13,
    name: "THS – Middle School",
    url: "ths_middle_school",
    for_branch: "/ths-international-kursi-road",
  },
  {
    id: 14,
    name: "Senior School at THS",
    url: "ths_senior_school",
    for_branch: "/ths-international-kursi-road",
  },
  {
    id: 2,
    name: "Holidays",
    url: "holiday",
    for_branch: "/ths-international-kursi-road",
  },
  {
    id: 3,
    name: "Admission Procedure",
    url: "admission",
    for_branch: "/ths-international-kursi-road",
  },
  {
    id: 2,
    name: "Holidays",
    url: "holiday",
    for_branch: "/jankipuram-branch",
  },
  {
    id: 2,
    name: "Holidays",
    url: "holiday",
    for_branch: "/mahanagar-(senior)-branch",
  },
  {
    id: 2,
    name: "Holidays",
    url: "holiday",
    for_branch: "/mahanagar-junior-branch",
  },
  {
    id: 3,
    name: "Admission Procedure",
    url: "admission",
    for_branch: "/jankipuram-branch",
  },
  {
    id: 3,
    name: "Admission Procedure",
    url: "admission",
    for_branch: "/mahanagar-(senior)-branch",
  },
  {
    id: 3,
    name: "Admission Procedure",
    url: "admission",
    for_branch: "/mahanagar-junior-branch",
  },
  {
    id: 3,
    name: "FAQ",
    url: "faq",
    for_branch: "/ths-international-kursi-road",
  },
  {
    id: 4,
    name: "Special Assembly",
    url: "special_assembly",
    for_branch: "/ths-international-kursi-road",
  },
  {
    id: 5,
    name: "School Uniform",
    url: "school_uniform",
    for_branch: "/ths-international-kursi-road",
  },
  {
    id: 3,
    name: "FAQ",
    url: "faq",
    for_branch: "/jankipuram-branch",
  },
  {
    id: 4,
    name: "Special Assembly",
    url: "special_assembly",
    for_branch: "/jankipuram-branch",
  },
  {
    id: 5,
    name: "School Uniform",
    url: "school_uniform",
    for_branch: "/jankipuram-branch",
  },
  {
    id: 3,
    name: "FAQ",
    url: "faq",
    for_branch: "/mahanagar-(senior)-branch",
  },
  {
    id: 4,
    name: "Special Assembly",
    url: "special_assembly",
    for_branch: "/mahanagar-(senior)-branch",
  },
  {
    id: 5,
    name: "School Uniform",
    url: "school_uniform",
    for_branch: "/mahanagar-(senior)-branch",
  },
  {
    id: 3,
    name: "FAQ",
    url: "faq",
    for_branch: "/mahanagar-junior-branch",
  },
  {
    id: 4,
    name: "Special Assembly",
    url: "special_assembly",
    for_branch: "/mahanagar-junior-branch",
  },
  {
    id: 5,
    name: "School Uniform",
    url: "school_uniform",
    for_branch: "/mahanagar-junior-branch",
  },
  {
    id: 6,
    name: "Book List",
    url: "book_list",
    for_branch: "/ths-international-kursi-road",
  },
  {
    id: 6,
    name: "Book List",
    url: "book_list",
    for_branch: "/jankipuram-branch",
  },
  {
    id: 6,
    name: "Book List",
    url: "book_list",
    for_branch: "/mahanagar-(senior)-branch",
  },
  {
    id: 6,
    name: "Book List",
    url: "book_list",
    for_branch: "/mahanagar-junior-branch",
  },
  {
    id: 7,
    name: "Assessment Scheme",
    url: "assesment",
    for_branch: "/ths-international-kursi-road",
  },
  {
    id: 8,
    name: "Prospectus",
    url: "prospectus",
    for_branch: "/ths-international-kursi-road",
  },
  {
    id: 7,
    name: "Assessment Scheme",
    url: "assesment",
    for_branch: "/jankipuram-branch",
  },
  {
    id: 8,
    name: "Prospectus",
    url: "prospectus",
    for_branch: "/jankipuram-branch",
  },
  {
    id: 7,
    name: "Assessment Scheme",
    url: "assesment",
    for_branch: "/mahanagar-(senior)-branch",
  },
  {
    id: 8,
    name: "Prospectus",
    url: "prospectus",
    for_branch: "/mahanagar-(senior)-branch",
  },
  {
    id: 7,
    name: "Assessment Scheme",
    url: "assesment",
    for_branch: "/mahanagar-junior-branch",
  },
  {
    id: 8,
    name: "Prospectus",
    url: "prospectus",
    for_branch: "/mahanagar-junior-branch",
  },
];

function BranchPC({ dataP }) {
  console.log(dataP);
  const [openMenu, setOpenMenu] = React.useState(false);
  const [openMenu2, setOpenMenu2] = React.useState(false);
  const [openMenu3, setOpenMenu3] = React.useState(false);

  const { pathname } = useLocation();
  console.log(pathname);
  const home = dataP?.branch.replaceAll("_", " ").replace("/", "");
  console.log(home);
  const academicData = academic_info.filter(
    (item) => item?.for_branch === pathname
  );
  console.log(academicData);

  return (
    <>
      <div className=" flex justify-center py-1  h-max max-w-full bg-[#213153] text-white  border-t-[1px] border-gray-400">
        <div className="">
          <div className="flex justify-center py-2">
            <div className="flex justify-start items-center gap-6 ">
              {/* <div className="navBtn">
                <NavLink to="/" className=" text-md  font-semibold capitalize ">
                  THS Lucknow
                </NavLink>
              </div> */}
              <div className="navBtn">
                <NavLink
                  to={dataP?.branch}
                  className=" text-md  font-semibold capitalize "
                >
                  {home}
                </NavLink>
              </div>

              {dataP?.navbar?.map((item, index) => {
                return (
                  <div key={index} className="navBtn">
                    <NavLink
                      to={item?.url}
                      className=" text-md normal-case font-semibold "
                    >
                      {item?.name}
                    </NavLink>
                  </div>
                );
              })}
              {/* <div className="navBtn">
              <NavLink
                to="/about"
                className=" text-md normal-case font-semibold "
              >
                About Us
              </NavLink>
            </div> */}
              {/* <div className="navBtn">
                <div className=" text-md normal-case font-semibold ">
                  <Menu open={openMenu} handler={setOpenMenu} allowHover>
                    <MenuHandler>
                      <button
                        variant="text"
                        className="flex items-center gap-1 text-base font-semibold capitalize tracking-normal"
                      >
                        Messages{" "}
                        <ChevronDownIcon
                          strokeWidth={2.5}
                          className={`h-3.5 w-3.5 transition-transform ${
                            openMenu ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </MenuHandler>
                    <MenuList className="   overflow-visible ">
                      {data.map((item) => (
                        <NavLink
                          key={item?.id}
                          to={`/${item.url}`}
                          target="_blank"
                          className="w-fit text-md normal-case font-semibold "
                        >
                          <MenuItem>{item.name}</MenuItem>
                        </NavLink>
                      ))}
                 
                    </MenuList>
                  </Menu>
                </div>
              </div> */}
              {/* <div className="navBtn">
              <div className=" text-md normal-case font-semibold ">
                <Menu open={openMenu2} handler={setOpenMenu2} allowHover>
                  <MenuHandler>
                    <button
                      variant="text"
                      className="flex items-center gap-1 text-base font-semibold capitalize tracking-normal"
                    >
                      THS Branches{" "}
                      <ChevronDownIcon
                        strokeWidth={2.5}
                        className={`h-3.5 w-3.5 transition-transform ${
                          openMenu2 ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </MenuHandler>
                  <MenuList className="   overflow-visible ">
                    {branches.map((item) => (
                      <NavLink
                        key={item?.id}
                        to={`/${item.url}`}
                        className="w-fit text-md normal-case font-semibold "
                      >
                        <MenuItem>{item.name}</MenuItem>
                      </NavLink>
                    ))}
                    <NavLink to="/gallery"></NavLink>
                  </MenuList>
                </Menu>
              </div>
            </div> */}
              <div className="navBtn">
                <div className=" text-md normal-case font-semibold ">
                  <Menu open={openMenu3} handler={setOpenMenu3} allowHover>
                    <MenuHandler>
                      <button
                        variant="text"
                        className="flex items-center gap-1 font-semibold text-base  capitalize tracking-normal"
                      >
                        Academics{" "}
                        <ChevronDownIcon
                          strokeWidth={2.5}
                          className={`h-3.5 w-3.5 transition-transform ${
                            openMenu3 ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </MenuHandler>
                    <MenuList className="   overflow-visible ">
                      {dataP?.academic_info?.map((item) => (
                        <NavLink
                          key={item?.id}
                          to={item?.url}
                          className="w-fit text-md normal-case font-semibold "
                        >
                          <MenuItem>{item.name}</MenuItem>
                        </NavLink>
                      ))}
                      {/* <NavLink to="/gallery"></NavLink> */}
                    </MenuList>
                  </Menu>
                </div>
              </div>
              
              {/* <div className="navBtn">
                <NavLink
                  to={`/branch_gallery${dataP?.branch}`}
                  className=" text-md normal-case font-semibold "
                >
                  Gallery
                </NavLink>
              </div> */}
              {/* <div className="navBtn">
              <NavLink
                to="/notices"
                className=" text-md normal-case font-semibold "
              >
                Notices
              </NavLink>
            </div> */}
              {/* <div className="navBtn">
              <NavLink
                to="/career"
                className=" text-md normal-case font-semibold "
              >
                Career
              </NavLink>
            </div> */}
              <div className="navBtn">
                <NavLink
                  to="/contact"
                  className=" text-md normal-case font-semibold "
                >
                  Contact
                </NavLink>
              </div>
            </div>
            {/* <div className="flex ">
            <NavLink to="/admission">
              <button
                className="font-sans flex  text-md justify-center gap-2 items-center mx-auto shadow-xl  text-gray-50 bg-[#213153] backdrop-blur-md lg:font-semibold isolation-auto before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-[#a51c30] hover:text-gray-50 before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative z-10 px-5 py-2 overflow-hidden border-2  group"
                type="submit"
              >
                <div className="flex items-center justify-center ">
                  <div className="relative">
                    
                    <div className="absolute inset-0 bg-white rounded-full opacity-75 animate-pulse-circle"></div>
                    
                    <div className="relative w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
                Apply Now
              </button>
            </NavLink>
          </div> */}
          </div>
        </div>
      </div>
    </>
  );
}

export default BranchPC;
