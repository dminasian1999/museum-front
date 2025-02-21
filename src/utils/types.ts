export interface NavItemT {
    title: string,
    route: string
}

export interface CommentT {
    postId: string
    author: string;
    message: string;
    dateCreated: string; // Use string for ISO date format
    likes?: number;
}

export interface ArtT {
    title: string;
    content: string;
}

export interface PostT {
    id: string;
    title: string;
    description: string;
    dateFrom?: string;  // Dates in ISO format "yyyy-MM-dd"
    dateTo?: string;  // Dates in ISO format "yyyy-MM-dd"
    century: number;

    category: string;
    gallery: string[];
    creator?: string;
    shape: string;
    provenance: string
    dimensions: string;
    materials: string[];
    comments?: CommentT[];
    dateCreated?: string;
    // period?: string;
}

export interface NewPostT {
    title?: string;
    description?: string;
    dateFrom?: string;  // Dates in ISO format "yyyy-MM-dd"
    dateTo?: string;
    century: number;

    category: string;
    gallery?: string[];
    creator?: string;
    shape: string;
    provenance: string
    dimensions?: string;
    materials: string[];
    comments?: CommentT[];
    // period?: string;

}

export interface QueryT {
    title?: string;
    dateFrom?: string;  // Dates in ISO format "yyyy-MM-dd"
    dateTo?: string;
    category?: string;
    creator?: string;
    provenance?: string
    materials?: string[];
}


// Define the interface for the info box
export interface InfoCardT {
    logo: string; // Assuming logo is a string representing the path to the image
    title: string;
    subtitle: string;
    btn: {
        title: string,
        route: string;
    };
}

// =============
export enum UpdateMode {
    default = "",
    editUser = "editUser",
    // editAddress="editAddress",
    changePassword = "changePassword"
}

export interface UserProfile {
    login: string,
    firstName: string,
    lastName: string,
    avatar?: string,
    roles: string[]
}

export interface Address {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
}

export interface UserRegister {
    login: string,
    firstName: string,
    lastName: string,
    password: string
}

export interface UserEditData {
    firstName: string,
    lastName: string,
}

export interface UserUpdatePassword {
    newPassword: string,
    oldPassword: string
}
