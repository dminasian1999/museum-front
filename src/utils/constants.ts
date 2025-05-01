import {NavItemT} from "./types";
import aboutMuseum from "../assets/images/logo2.jpg";
import gen from '../assets/images/gen.jpg';
import eventExhibition from "../assets/images/categ/eventExhibition.webp";
import architectureDecoration from "../assets/images/categ/ArchitectureDecoration.webp";
import ArtsoftheBook from "../assets/images/categ/ArtsoftheBook1.webp";
import JewelleryFinery from "../assets/images/categ/JewelleryFinery1.webp";
import DrawingsAndPaintings from "../assets/images/categ/DrawingsAndPaintings1.webp";
import CoinsMedals from "../assets/images/categ/CoinsMedals.webp";
import MonumentsObjectsWorship from "../assets/images/categ/MonumentsObjectsWorship3.webp";
import ToolsInstruments from "../assets/images/categ/ToolsInstruments.webp";
import Sculptures from "../assets/images/categ/Sculptures.webp";
import TextilesClothing from "../assets/images/categ/TextilesClothing.webp";
import VesselsDishes from "../assets/images/categ/VesselsDishes2.webp";
import location from "../assets/icons/location.png";
import degrees360 from "../assets/icons/360-degrees.png";
import houres from "../assets/icons/houres.png";
import auth1 from "../assets/images/authority/01.png";
import auth2 from "../assets/images/authority/02.png";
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

export const navItems: NavItemT[] = [
    {title: 'Home', route: 'home'},
    {title: 'Blog', route: 'blog'},
    {title: 'Collections', route: 'collections'},
    {title: 'Events', route: 'events'},
    {title: 'About', route: 'about'},
    {title: 'Contact', route: 'contact'},
];

export const baseUrl = "http://localhost:8080/museum";
// export const baseUrl = "https://museum-back-gnxf.onrender.com/museum";
export const baseUrlBlog = "http://localhost:8080/museum/blog";
// export const baseUrlBlog = "https://museum-back-gnxf.onrender.com/museum/blog";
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

export const periodMinute = 10000 * 60 * 30;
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

