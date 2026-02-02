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
import { NavLink } from "react-router-dom";
import { FaCodeBranch, FaFacebook, FaHome, FaInstagram } from "react-icons/fa";
import {
  RiFilePaper2Fill,
  RiMessage2Fill,
  RiWhatsappFill,
} from "react-icons/ri";
import {
  MdPermContactCalendar,
  MdSubdirectoryArrowRight,
  MdAssessment,
} from "react-icons/md";
import { SiMicrosoftacademic } from "react-icons/si";
import { GrGallery } from "react-icons/gr";
import { FaBuildingUser } from "react-icons/fa6";
import { AiOutlineMail } from "react-icons/ai";
import { BiSolidPhoneCall } from "react-icons/bi";

function MobNav() {
  const data = [
    {
      id: 1,
      name: "About Us",
      url: "about",
    },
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
    },
    {
      id: 9,
      name: "Primary Class",
      url: "primary",
    },
    {
      id: 11,
      name: "THS-KindeGarten",
      url: "kinderGarten",
    },
    {
      id: 12,
      name: "THS-Pre-Nursery",
      url: "ths_pre_nursery",
    },
    {
      id: 13,
      name: "THS – Middle School",
      url: "ths_middle_school",
    },
    {
      id: 14,
      name: "Senior School at THS",
      url: "ths_senior_school",
    },
    {
      id: 1,
      name: "Facilities",
      url: "facility",
    },
    {
      id: 2,
      name: "Holidays",
      url: "holiday",
    },
    {
      id: 3,
      name: "Admission Procedure",
      url: "admission",
    },
    {
      id: 3,
      name: "FAQ",
      url: "faq",
    },
    {
      id: 4,
      name: "Special Assembly",
      url: "special_assembly",
    },
    {
      id: 5,
      name: "School Uniform",
      url: "school_uniform",
    },
    {
      id: 6,
      name: "Book List",
      url: "book_list",
    },
    {
      id: 7,
      name: "Assessment Scheme",
      url: "assesment",
    },
    {
      id: 8,
      name: "Prospectus",
      url: "prospectus",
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
        className="h-screen w-full overflow-y-scroll"
        open={isDrawerOpen}
        onClose={closeDrawer}
        size={350}
      >
        <Card
          color="transparent"
          shadow={false}
          className="h-[calc(100vh-2rem)] w-full "
        >
          {/* <div className="mb-2 flex justify-center items-center gap-4 p-4">
            <img loading="lazy" src="logo/logo.webp" alt="brand" className="w-1/2" />
          </div> */}
          <div className="p-4  flex justify-between items-center boder-b-2  border-gray-700">
            <NavLink
              onClick={closeDrawer}
              to="/"
              className="flex items-center gap-3  "
            >
              <img loading="lazy" src="/logo/logo.webp" width={60} alt="" />
              <div className="flex flex-col items-center">
                <h2 className="text-2xl text-[#022a81] font-bold">
                  <span className="text-[#a51c30] font-['lora']">THS</span>{" "}
                  Lucknow
                </h2>
                <h3 className="text-[13px] text-[#022a81]">
                  TENDER HEARTS SCHOOL
                </h3>
              </div>
            </NavLink>
            <IconButton variant="text" color="blue-gray" onClick={closeDrawer}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="gray"
                className="h-7 w-7 "
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </IconButton>
          </div>
          <div className="flex  items-center justify-between  bg-[#a51c30] text-white px-4 py-1 ">
            <h2 className="uppercase text-xs font-semibold">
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
          <List className="p-4">
            <NavLink
              className="border-b border-black/30"
              onClick={closeDrawer}
              to="/"
            >
              <ListItem className="text-blue-gray-900 font-[500]">
                <ListItemPrefix>
                  <FaHome className="h-5 w-5" />
                </ListItemPrefix>
                Home
              </ListItem>
            </NavLink>
            {/* <NavLink
              className="border-b border-black/30"
              onClick={closeDrawer}
              to="/about"
            >
              <ListItem className="text-blue-gray-900 font-[500]">
                <ListItemPrefix>
                  <InboxIcon className="text-black-900 h-5 w-5" />
                </ListItemPrefix>
                About Us
              </ListItem>
            </NavLink> */}
            <Accordion
              className="border-b border-black/30"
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
                    Why Choose Us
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
            <Accordion
              className="border-b border-black/30"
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
            </Accordion>
            {/* <Accordion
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
                  {academic_info.map((item) => (
                    <NavLink className='border-b border-black/30'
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

            <NavLink
              className="border-b border-black/30"
              onClick={closeDrawer}
              to="/gallery"
            >
              <ListItem className="text-blue-gray-900 font-[500]">
                <ListItemPrefix>
                  <GrGallery className="h-5 w-5" />
                </ListItemPrefix>
                Gallery
              </ListItem>
            </NavLink>
            <NavLink
              className="border-b border-black/30"
              onClick={closeDrawer}
              to="/notices"
            >
              <ListItem className="text-blue-gray-900 font-[500]">
                <ListItemPrefix>
                  <RiFilePaper2Fill className="h-5 w-5" />
                </ListItemPrefix>
                Notices
              </ListItem>
            </NavLink>
            <NavLink
              className="border-b border-black/30"
              onClick={closeDrawer}
              to="/career"
            >
              <ListItem className="text-blue-gray-900 font-[500]">
                <ListItemPrefix>
                  <FaBuildingUser className="h-5 w-5" />
                </ListItemPrefix>
                Career
              </ListItem>
            </NavLink>
            <NavLink
              className="border-b border-black/30"
              onClick={closeDrawer}
              to="/contact"
            >
              <ListItem className="text-blue-gray-900 font-[500]">
                <ListItemPrefix>
                  <MdPermContactCalendar className="h-5 w-5" />
                </ListItemPrefix>
                Contact Us
              </ListItem>
            </NavLink>

            <NavLink
              className="border-b border-black/30"
              onClick={closeDrawer}
              to="/result"
            >
              <ListItem className="text-blue-gray-900 font-[500]">
                <ListItemPrefix>
                  <MdAssessment className="h-5 w-5" />
                </ListItemPrefix>
                Result 2025
              </ListItem>
            </NavLink>
            <NavLink
              className="border-b border-black/30"
              onClick={closeDrawer}
              to="/news"
            >
              <ListItem className="text-blue-gray-900 font-[500]">
                <ListItemPrefix>
                  <MdAssessment className="h-5 w-5" />
                </ListItemPrefix>
                News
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

export default MobNav;
