import {NavItemT} from "./types";
import gen from "../assets/web/atrium.webp";
export {default as bookArt} from "../assets/web/bookArt.webp";
import eventExhibition from "../assets/web/eventExhibition.webp";
import architectureDecoration from "../assets/web/ArchitectureDecoration.webp";
import ArtsoftheBook from "../assets/web/ArtsoftheBook1.webp";
import JewelleryFinery from "../assets/web/JewelleryFinery1.webp";
import DrawingsAndPaintings from "../assets/web/DrawingsAndPaintings1.webp";
import CoinsMedals from "../assets/web/CoinsMedals.webp";
import MonumentsObjectsWorship from "../assets/web/MonumentsObjectsWorship3.webp";
import ToolsInstruments from "../assets/web/ToolsInstruments.webp";
import Sculptures from "../assets/web/Sculptures.webp";
import TextilesClothing from "../assets/web/TextilesClothing.webp";
import VesselsDishes from "../assets/web/VesselsDishes2.webp";
import auth1 from "../assets/web/director.webp";
import auth2 from "../assets/web/manager.webp";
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
];

export const navItems: NavItemT[] = [
    {title: 'Home', route: ''},
    {title: 'Collections', route: 'collections'},
    {title: 'Events', route: 'events'},
    {title: 'Blog', route: 'blog'},
    {title: 'About', route: 'about'},
    {title: 'Contact', route: 'contact'},
];

const defaultApi = import.meta.env.DEV ? "/museum" : "https://museum-back-gnxf.onrender.com/museum";
export const baseUrl = (import.meta.env.VITE_API_URL || defaultApi).replace(/\/+$/, "");
export const baseUrlBlog = baseUrl + "/blog";

export const createToken = (login: string, password: string) => {
    const bytes = new TextEncoder().encode(login + ":" + password);
    return "Basic " + btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(""));
};

export const visit = {
    address: "68 Armenian Patriarchate St, Old City, Jerusalem",
    hours: "Mon–Sat, 9:00 am – 5:00 pm",
    phone: "+972 52-500-5936",
    email: "mamjerusalem@gmail.com",
    directions: "https://www.google.com/maps/dir/?api=1&destination=31.773479,35.229051",
    tour: "https://my.matterport.com/show/?m=AcbGucPMBXK",
    film: "https://cmcterrasanta-eu.s3.amazonaws.com/2022/9cc0d781-6eef-458b-bb2e-3c96d027da06.mp4"
};

export const defaultPic = gen;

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
