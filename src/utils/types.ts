export interface NavItemT {
    title: string,
    route: string
}

export interface CommentT {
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
    century?: number;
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

export type NewPostT = Omit<PostT, "id" | "comments" | "dateCreated">;

export interface QueryT {
    title?: string;
    dateFrom?: string;
    dateTo?: string;
    category?: string;
    creator?: string;
    provenance?: string
    materials?: string[];
}


export interface UserProfile {
    login: string,
    firstName: string,
    lastName: string,
    roles: string[]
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
