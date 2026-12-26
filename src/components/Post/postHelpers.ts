import {PostT} from "../../utils/types";

export function canManagePosts(roles?: string[]) {
    return Boolean(roles?.some(role => role === "MODERATOR" || role === "ADMINISTRATOR"));
}

export function validImageUrl(source: string) {
    try {
        const url = new URL(source);
        return source.length <= 2048 && /^https:\/\/[^/\s@]+(?:\/[^\s]*)?$/.test(source) && !url.username && !url.password;
    } catch {
        return false;
    }
}

const dateFormat = new Intl.DateTimeFormat("en", {
    year: "numeric", month: "short", day: "numeric", timeZone: "UTC",
});

export function formatDate(date?: string) {
    if (!date) return "";
    const value = new Date(date);
    return Number.isNaN(value.getTime()) ? "" : dateFormat.format(value);
}

export function itemDates({dateFrom, dateTo}: PostT) {
    const from = formatDate(dateFrom);
    const to = formatDate(dateTo);
    if (!from && to) return `Until ${to}`;
    return to && to !== from ? `${from} – ${to}` : from;
}
