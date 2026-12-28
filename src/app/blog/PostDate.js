import { formatDate } from "../../lib/blog";

export default function PostDate({ date }) {
  return <time dateTime={date}>{formatDate(date)}</time>;
}
