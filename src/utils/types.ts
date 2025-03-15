// --------------
// --------------
export interface NavItemT {
    title: string,
    route: string
}

export interface CommentT {
    postId: string
    author: string;
    message: string;
    dateCreated: string;
}

export interface PostT {
    id: string;
    title: string;
    description: string;
    dateFrom?: string;
    dateTo?: string;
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
}

export interface NewPostT {
    title?: string;
    description?: string;
    dateFrom?: string;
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
}

export interface QueryT {
    title?: string;
    dateFrom?: string;
    dateTo?: string;
    category?: string;
    creator?: string;
    provenance?: string
    materials?: string[];
}


export interface InfoCardT {
    logo: string;
    title: string;
    subtitle: string;
    btn: {
        title: string,
        route: string;
    };
}

export enum UpdateMode {
    default = "",
    editUser = "editUser",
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
