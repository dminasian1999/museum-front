import {NavItemT} from "./types";
import enterancPic from "../images/enterance.jpg";
import aboutMuseum from "../images/logo2.jpg";
import secAboutUsPic from "../images/img3.jpg";
import gen from '../images/gen.jpg';
import loc from "../icons/location2.png";
import phone from "../icons/phone.png";
import mail from "../icons/mail.png";
import calendar from "../icons/calendar.png";
import eventExhibition from "../images/categ/eventExhibition.webp";
import architectureDecoration from "../images/categ/ArchitectureDecoration.webp";
import ArtsoftheBook from "../images/categ/ArtsoftheBook1.webp";
import JewelleryFinery from "../images/categ/JewelleryFinery1.webp";
import DrawingsAndPaintings from "../images/categ/DrawingsAndPaintings1.webp";
import CoinsMedals from "../images/categ/CoinsMedals.webp";
import MonumentsObjectsWorship from "../images/categ/MonumentsObjectsWorship3.webp";
import ToolsInstruments from "../images/categ/ToolsInstruments.webp";
import Sculptures from "../images/categ/Sculptures.webp";
import TextilesClothing from "../images/categ/TextilesClothing.webp";
import VesselsDishes from "../images/categ/VesselsDishes2.webp";
import location from "../icons/location.png";
import degrees360 from "../icons/360-degrees.png";
import houres from "../assets/icons/houres.png";
import auth1 from "../assets/img/authority/01.png";
import auth2 from "../assets/img/authority/02.png";
import logo from "../assets/icons/logo.png";


export const logoBrand = logo;
export const authorities = [
    {name: "Fr Arshak", role: "Director", pic: auth1},
    {name: "Tzoghig Karakashian", role: "Manager", pic: auth2},
]

export const categories = [
    {cat: "Events And Exhibitions", pic: eventExhibition},
    {cat: "Architecture And Decoration", pic: architectureDecoration},
    {cat: "Books And Writings", pic: ArtsoftheBook},
    {cat: "Jewellery And Finery", pic: JewelleryFinery},
    {cat: "Drawings And Paintings", pic: DrawingsAndPaintings},
    {cat: "Coins And Medals", pic: CoinsMedals},
    {cat: "Monuments And Objects of Worship", pic: MonumentsObjectsWorship},
    {cat: "Tools And Instruments", pic: ToolsInstruments},
    {cat: "Sculptures", pic: Sculptures},
    {cat: "Textiles And Cloths", pic: TextilesClothing},
    {cat: "Vessels And Dishes", pic: VesselsDishes},
    // { cat: "Other", pic: null }
];


export const POST_FIELDS = [
    {fieldName: 'Title'},
    {fieldName: 'Description'},
    {fieldName: 'Dates'},
    {fieldName: 'Category'},
    {fieldName: 'Creator'},
    {fieldName: 'Shape'},
    {fieldName: 'Provenance'},
    {fieldName: 'Dimensions'},
    {fieldName: 'Materials'},

];


export const navItems: NavItemT[] = [
    {title: 'Home', route: 'home'},
    {title: 'Blog', route: 'blog'},
    {title: 'Collections', route: 'collections'},
    {title: 'Events', route: 'events'},
    {title: 'About', route: 'about'},
    {title: 'Contact', route: 'contact'},
];

export let calendarIcon = calendar;
// Contact info for the footer
export const contactInfo = [
    {
        icon: loc,
        text: "Armenian Patriarchate st. 68, Jlm, Israel",
    },
    {
        icon: phone,
        text: "(+972) 585 - 011 - 021",
    },
    {
        icon: mail,
        text: "dev.davidmin@gmail.com",
    },
];

// Footer links for "Information" section
export const infoLinks = [
    {title: "About Us", route: "about"},
    {title: "Contact", route: "contact"},
    {title: "Collections", route: "collections"},
    {title: "Visitor rules", route: "#"},
];

// Footer links for "Support" section
export const supportLinks = [
    {title: "Help Center", route: "#"},
    {title: "Account Settings", route: "#"},
    {title: "My Profile", route: "#"},
    {title: "Terms of Service", route: "#"},
    {title: "FAQ", route: "#"},
];

// export const baseUrl = "http://localhost:8080/museum";
export const baseUrl = "https://museum-back-gnxf.onrender.com/museum";
// export const baseUrl = "https://localhost:216.24.60.0/24/museum";
// export const baseUrlBlog = "http://localhost:8080/museum/blog";
export const baseUrlBlog = "https://museum-back-gnxf.onrender.com/museum/blog";
// export const baseUrlBlog = "https://localhost:216.24.60.0/24/museum/blog";
export const createToken = (login: string, password: string) => `Basic ${window.btoa(login + ':' + password)}`


export const infoCards = [
    {
        logo: location,
        title: 'Location',
        subtitle: 'Armenian patriarchate st., Jerusalem Old-City, Israel',
        btn: {title: 'Our Venue', route: `contact`}
    },
    {
        logo: houres,
        title: 'Opening  Hours',
        subtitle: 'Daily: 9.30 AM–6.00 PM Sunday And Holidays: Closed',
        btn: {title: 'Our Events', route: `events`}
    },
    {
        logo: degrees360,
        title: 'View',
        subtitle: 'Museum view 360 degree',
        btn: {title: 'Our Blog', route: `gallery`}
    },
];

export const secHistory = {
    pic: enterancPic,
    title: 'Welcome To Art And History Museum****',
    text: 'l Loremloreml'
}

export const secAboutMuseum = {
    pic: aboutMuseum,
    title: 'Welcome Museum Categories***',
    text: 'The modern Art Museum is pleased to present a special weekend spotlight on the work of Calvert richard Jones featuring his iconic sculpture duomo calvert richard Jones is a renowned artist who has been at the forefront of the contemporary art scene for decades.\n',
    categories: [
        "Paintings",
        "Sculptures",
        "Photographs",
        "Installations",
        "Drawings",
        "Conceptual art",
        "Collages",
        "Prints",
        "Multimedia works"
    ]
}

export const secAboutUs = {
    pic: secAboutUsPic,
    title: 'Worlds Leading Museum of Culture****',
    text: `Star Wars is an American epic space-opera[1] multimedia franchise create
    d by George Lucas, which began with the eponymous 1977 film[b] and quickly became 
    a worldwide pop-culture phenomenon. The franchise has been expanded into various 
    untitled movie from Taika Waititie.`
}
export const periodMinute = 10000 * 60;
export const defaultPic = gen;

export const sortingFields = [
    {name: 'title', fieldN: "title"},
    {name: 'recent', fieldN: "dateCreated"},
    {name: 'date', fieldN: "dateFrom"},
];

export const allMaterials = [
    "Wood",
    "Metal",
    "Plastic",
    "Glass",
    "Stone",
    "Ceramic",
    "Textile",
    "Leather",
    "Paper",
    "Gold",
    "Silver",
    "Bronze",
    "Copper",
    "Iron",
    "Steel",
    "Marble",
    "Concrete",
    "Clay",
    "Wool",
    "Cotton",
    "Silk",
    "Bamboo",
    "Porcelain",
];


