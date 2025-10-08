// main.js
import student from "./script1.js";
import { addContact, printContact } from "./script2.js";

const contactName = ["Luca", "Giulia", "Francesca"];

const studentWithContacts = addContact(student, contactName);
console.log(studentWithContacts);

const contactString = printContact(studentWithContacts);
console.log(contactString);