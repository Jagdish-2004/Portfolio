import { compareDesc, parseISO } from "date-fns";

export const cx = (...classNames: (string | undefined | null | false)[]): string =>
  classNames.filter(Boolean).join(" ");

export interface Blog {
  publishedAt: string;
  // add other blog properties if needed
}

export const sortBlogs = (blogs: Blog[]): Blog[] => {
  return blogs
    .slice()
    .sort((a, b) =>
      compareDesc(parseISO(a.publishedAt), parseISO(b.publishedAt))
    );
};
