import React from "react";
import {
  IconButton,
  Typography,
  List,
  ListItem,
  ListItemPrefix,
  ListItemSuffix,
  Chip,
  Accordion,
  AccordionHeader,
  AccordionBody,
  Alert,
  Input,
  Drawer,
  Card,
} from "@material-tailwind/react";
import { RiWhatsappFill } from "react-icons/ri";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { BiSolidPhoneCall } from "react-icons/bi";

import {
  PresentationChartBarIcon,
  ShoppingBagIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  InboxIcon,
  PowerIcon,
} from "@heroicons/react/24/solid";
import {
  ChevronRightIcon,
  ChevronDownIcon,
  CubeTransparentIcon,
  MagnifyingGlassIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { NavLink, useLocation } from "react-router-dom";
import { FaCodeBranch, FaHome } from "react-icons/fa";
import { RiFilePaper2Fill, RiMessage2Fill } from "react-icons/ri";
import {
  MdPermContactCalendar,
  MdSubdirectoryArrowRight,
} from "react-icons/md";
import { SiMicrosoftacademic } from "react-icons/si";
import { GrGallery } from "react-icons/gr";
import { FaBuildingUser } from "react-icons/fa6";
import { AiOutlineMail } from "react-icons/ai";

function BranchMob({ dataM }) {
  console.log(dataM);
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
      url: "ths-international-kursi-road",
    },
    {
      id: 2,
      name: "THS Jankipuram",
      url: "jankipuram-branch",
    },
    {
      id: 3,
      name: "THS Mahanagar Senior",
      url: "mahanagar-(senior)-branch",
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

  const [open, setOpen] = React.useState(0);
  const [openAlert, setOpenAlert] = React.useState(true);
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);

  const handleOpen = (value) => {
    setOpen(open === value ? 0 : value);
  };

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  const { pathname } = useLocation();
  console.log(pathname);
  const home = dataM?.branch?.replaceAll("_", " ").replace("/", "");
  console.log(home);
  const academicData = academic_info.filter(
    (item) => item?.for_branch === pathname
  );
  console.log(academicData);

  return (
    <div>
      <IconButton variant="text" size="lg" onClick={openDrawer}>
        {isDrawerOpen ? (
          <XMarkIcon className="h-8 w-8 stroke-2" />
        ) : (
          <Bars3Icon className="h-8 w-8 stroke-2" />
        )}
      </IconButton>
      <Drawer
        className="h-screen overflow-y-scroll"
        open={isDrawerOpen}
        onClose={closeDrawer}
      >
        <Card
          color="transparent"
          shadow={false}
          className="h-[calc(100vh-2rem)] w-full p-4"
        >
          {/* <div className="mb-2 flex justify-center items-center gap-4 p-4">
            <img loading="lazy" src="logo/logo.webp" alt="brand" className="w-1/2" />
          </div> */}
          <div className="p-2 boder-b-2 border-gray-700">
            <NavLink
              onClick={closeDrawer}
              to="/"
              className="flex items-center gap-3"
            >
              <img loading="lazy" src="/logo/logo.webp" width={60} alt="" />
              <div className="flex flex-col items-center">
                <h2 className="text-2xl font-bold">
                  <span className="text-[#a51c30] font-['lora']">THS</span>{" "}
                  Lucknow
                </h2>
                <h3 className="text-[13px]">TENDER HEARTS SCHOOL</h3>
              </div>
            </NavLink>
          </div>
          <div className="flex flex-col items-start  bg-[#a51c30] text-white px-2 rounded-xl">
            <h2 className="uppercase text-xs font-semibold">
              ranked{" "}
              <span className="text-sm normal-case text-yellow-200 font-extrabold">
                {" "}
                6th TOP
              </span>{" "}
              school of lucknow
            </h2>
            <h4 className="text-xs truncate capitalize font-semibold">
              ( times of india )
            </h4>
          </div>
          <List>
            <NavLink onClick={closeDrawer} to="/">
              <ListItem className="text-blue-gray-900 font-[500] capitalize">
                <ListItemPrefix>
                  <FaHome className="h-5 w-5" />
                </ListItemPrefix>
                THS Lucknow
              </ListItem>
            </NavLink>
            <NavLink onClick={closeDrawer} to={dataM?.branch}>
              <ListItem className="text-blue-gray-900 font-[500] capitalize">
                <ListItemPrefix>
                  <FaHome className="h-5 w-5" />
                </ListItemPrefix>
                {home}
              </ListItem>
            </NavLink>

            {dataM?.navbar?.map((item, index) => {
              return (
                <NavLink onClick={closeDrawer} to={item?.url}>
                  <ListItem className="text-blue-gray-900 font-[500]">
                    <ListItemPrefix>
                      <InboxIcon className="text-black-900 h-5 w-5" />
                    </ListItemPrefix>
                    {item?.name}
                  </ListItem>
                </NavLink>
              );
            })}

            <Accordion
              open={open === 3}
              icon={
                <ChevronDownIcon
                  strokeWidth={2.5}
                  className={`mx-auto h-4 w-4 transition-transform ${open === 3 ? "rotate-180" : ""}`}
                />
              }
            >
              <ListItem className="p-0" selected={open === 3}>
                <AccordionHeader
                  onClick={() => handleOpen(3)}
                  className="border-b-0 p-3"
                >
                  <ListItemPrefix>
                    <RiMessage2Fill className="h-5 w-5" />
                  </ListItemPrefix>
                  <Typography color="blue-gray" className="mr-auto font-normal">
                    Messages
                  </Typography>
                </AccordionHeader>
              </ListItem>
              <AccordionBody className="py-1">
                <List className="p-0">
                  {data.map((item) => (
                    <NavLink
                      onClick={closeDrawer}
                      key={item?.id}
                      to={`/${item.url}`}
                      className="w-fit text-md normal-case "
                    >
                      <ListItem className="text-blue-gray-900 font-[500]">
                        <ListItemPrefix>
                          <MdSubdirectoryArrowRight className="h-5 w-5" />
                        </ListItemPrefix>
                        {item.name}
                      </ListItem>
                    </NavLink>
                  ))}
                </List>
              </AccordionBody>
            </Accordion>
            {/* <Accordion
              open={open === 1}
              icon={
                <ChevronDownIcon
                  strokeWidth={2.5}
                  className={`mx-auto h-4 w-4 transition-transform ${open === 1 ? "rotate-180" : ""}`}
                />
              }
            >
              <ListItem className="p-0" selected={open === 1}>
                <AccordionHeader
                  onClick={() => handleOpen(1)}
                  className="border-b-0 p-3"
                >
                  <ListItemPrefix>
                    <FaCodeBranch className="h-5 w-5" />
                  </ListItemPrefix>
                  <Typography color="blue-gray" className="mr-auto font-normal">
                    THS Branches
                  </Typography>
                </AccordionHeader>
              </ListItem>
              <AccordionBody className="py-1">
                <List className="p-0">
                  {branches.map((item) => (
                    <NavLink
                      onClick={closeDrawer}
                      key={item?.id}
                      to={`/${item.url}`}
                      className="w-fit text-md normal-case "
                    >
                      <ListItem className="text-blue-gray-900 font-[500]">
                        <ListItemPrefix>
                          <MdSubdirectoryArrowRight className="h-5 w-5" />
                        </ListItemPrefix>
                        {item.name}
                      </ListItem>
                    </NavLink>
                  ))}
                </List>
              </AccordionBody>
            </Accordion> */}
            <Accordion
              open={open === 2}
              icon={
                <ChevronDownIcon
                  strokeWidth={2.5}
                  className={`mx-auto h-4 w-4 transition-transform ${open === 2 ? "rotate-180" : ""}`}
                />
              }
            >
              <ListItem className="p-0" selected={open === 2}>
                <AccordionHeader
                  onClick={() => handleOpen(2)}
                  className="border-b-0 p-3"
                >
                  <ListItemPrefix>
                    <SiMicrosoftacademic className="h-5 w-5" />
                  </ListItemPrefix>
                  <Typography color="blue-gray" className="mr-auto font-normal">
                    Academics
                  </Typography>
                </AccordionHeader>
              </ListItem>
              <AccordionBody className="py-1">
                <List className="p-0">
                  {dataM?.academic_info?.map((item) => (
                    <NavLink
                      onClick={closeDrawer}
                      key={item?.id}
                      to={`/${item?.url}`}
                      className="w-fit text-md normal-case "
                    >
                      <ListItem className="text-blue-gray-900 font-[500]">
                        <ListItemPrefix>
                          <MdSubdirectoryArrowRight className="h-5 w-5" />
                        </ListItemPrefix>
                        {item.name}
                      </ListItem>
                    </NavLink>
                  ))}
                </List>
              </AccordionBody>
            </Accordion>
            {/* {pathname == "/ths-international-kursi-road" && (
              <div className="navBtn">
                <NavLink onClick={closeDrawer} to={`/disclouser`}>
                  <ListItem className="text-blue-gray-900 font-[500]">
                    <ListItemPrefix>
                      <GrGallery className="h-5 w-5" />
                    </ListItemPrefix>
                    Disclouser
                  </ListItem>
                </NavLink>
              </div>
            )} */}
            {/* <NavLink onClick={closeDrawer} to={`/branch_gallery${pathname}`}>
              <ListItem className="text-blue-gray-900 font-[500]">
                <ListItemPrefix>
                  <GrGallery className="h-5 w-5" />
                </ListItemPrefix>
                Gallery
              </ListItem>
            </NavLink> */}
            {/* <NavLink onClick={closeDrawer} to="/notices">
              <ListItem className="text-blue-gray-900 font-[500]">
                <ListItemPrefix>
                  <RiFilePaper2Fill className="h-5 w-5" />
                </ListItemPrefix>
                Notices
              </ListItem>
            </NavLink> */}
            <NavLink onClick={closeDrawer} to="/career">
              <ListItem className="text-blue-gray-900 font-[500]">
                <ListItemPrefix>
                  <FaBuildingUser className="h-5 w-5" />
                </ListItemPrefix>
                Career
              </ListItem>
            </NavLink>
            <NavLink onClick={closeDrawer} to="/contact">
              <ListItem className="text-blue-gray-900 font-[500]">
                <ListItemPrefix>
                  <MdPermContactCalendar className="h-5 w-5" />
                </ListItemPrefix>
                Contact Us
              </ListItem>
            </NavLink>
          </List>
          <ul className=" flex justify-center lg:hidden w-full gap-3">
            <li className="bg-[#213153] p-2 mt-2 flex justify-center items-center">
              <a href="tel:+918176063900 " className=" text-2xl text-white ">
                <BiSolidPhoneCall className="" />
              </a>
            </li>
            <li className="bg-green-900 p-2 mt-2 flex justify-center items-center">
              <a
                href="https://wa.me/+917054070999 "
                className=" text-2xl text-white "
              >
                <RiWhatsappFill className="" />
              </a>
            </li>
            <li className="bg-[#213153] p-2 mt-2 flex justify-center items-center">
              <a
                href="https://www.facebook.com/THSLucknow "
                className=" text-2xl text-white "
              >
                <FaFacebook className="" />
              </a>
            </li>
            <li className="bg-pink-900 p-2 mt-2 flex justify-center items-center">
              <a
                href="https://www.instagram.com/thslucknow/ "
                className=" text-2xl text-white "
              >
                <FaInstagram className="" />
              </a>
            </li>
            <li className="bg-[#a51c30] p-2 mt-2 flex justify-center items-center">
              <a
                href="mailto:presidenthslko@gmail.com"
                className=" text-2xl text-white "
              >
                <div className="flex items-center gap-3">
                  <div className="bg-[#a51c30] p-1 text-2xl text-white font-bold rounded">
                    <AiOutlineMail />
                  </div>
                </div>
              </a>
            </li>
          </ul>
        </Card>
      </Drawer>
    </div>
  );
}

export default BranchMob;
