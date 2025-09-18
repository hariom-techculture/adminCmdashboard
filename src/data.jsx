import GridViewTwoToneIcon from "@mui/icons-material/GridViewTwoTone";
import CategoryTwoToneIcon from "@mui/icons-material/CategoryTwoTone";
import { RiProductHuntLine } from "react-icons/ri";
import ShoppingCartTwoToneIcon from "@mui/icons-material/ShoppingCartTwoTone";
import MarkEmailUnreadTwoToneIcon from "@mui/icons-material/MarkEmailUnreadTwoTone";
import MarkChatUnreadTwoToneIcon from "@mui/icons-material/MarkChatUnreadTwoTone";
import PeopleAltTwoToneIcon from "@mui/icons-material/PeopleAltTwoTone";
import LogoutTwoToneIcon from "@mui/icons-material/LogoutTwoTone";
import InfoTwoToneIcon from "@mui/icons-material/InfoTwoTone";
import WorkOutlineTwoToneIcon from "@mui/icons-material/WorkOutlineTwoTone";
import ContactPageTwoToneIcon from "@mui/icons-material/ContactPageTwoTone";
import NewspaperTwoToneIcon from "@mui/icons-material/NewspaperTwoTone";
import SchoolTwoToneIcon from "@mui/icons-material/SchoolTwoTone";
import LinkTwoToneIcon from "@mui/icons-material/LinkTwoTone";
import ShareTwoToneIcon from "@mui/icons-material/ShareTwoTone";
import FeedbackTwoToneIcon from "@mui/icons-material/FeedbackTwoTone";
import ChatTwoToneIcon from "@mui/icons-material/ChatTwoTone";
import CampaignTwoToneIcon from "@mui/icons-material/CampaignTwoTone";

export const sidebarMenu = [
  {
    title: "Dash Board",
    href: "/dashboard",
    icon: <GridViewTwoToneIcon size={16} />,
  },

  {
    title: "Departments",
    href: "/departments",
    icon: <CategoryTwoToneIcon size={16} />,
    items: [
      { title: "ALL Departments", href: "/departments/alldept" },

      { title: "Department User ", href: "/departments/users" },
    ],
  },

  {
    title: "Announcements",
    href: "/announcement",
    icon: <CampaignTwoToneIcon size={16} />,

    items: [
      { title: "PM Announcement", href: "/announcement/pmAnnouncement" },
      { title: "CM Announcement", href: "/announcement/cmAnnouncement" },
      { title: "Central Scheme", href: "/announcement/schemeCentralGovt" },
      { title: "State Scheme ", href: "/announcement/schemeStateGovt" },
      {
        title: "Innovative Proposal",
        href: "/announcement/innovativeProposals",
      },
      { title: "Review Meetings", href: "/announcement/reviewMeeting" },
      { title: "New Initiatives", href: "/announcement/newInitiatives" },
      { title: "HCM Instructions", href: "/announcement/hcmInstruction" },
      { title: "MP/MLA Statements", href: "/announcement/statement" },
      { title: "CM Helpline Status", href: "/announcement/cmHelpline" },

      // { title: "Review Meetings", href: "/departments/users" },
    ],
  },

  {
    title: "Site Setting",
    href: "/site-setting",
    icon: <RiProductHuntLine size={16} />,
  },

  {
    title: "Logout",
    href: "/login",
    icon: <LogoutTwoToneIcon size={16} />,
  },
];
