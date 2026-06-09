import { personal } from "@/data/content";
import ContactClient from "./ContactClient";

export const metadata = { title: `Contact — ${personal.firstName} ${personal.lastName}` };

export default function Contact() {
  return <ContactClient />;
}