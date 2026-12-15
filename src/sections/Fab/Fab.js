import { bookHref } from "@/site";
import "./Fab.css";

export default function Fab() {
  return <a className="fab" href={bookHref}>Book a call <span aria-hidden="true">↗</span></a>;
}
