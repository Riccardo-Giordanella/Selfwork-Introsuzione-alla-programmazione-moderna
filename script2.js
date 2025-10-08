export function addContact(object, contacts) {
  return { ...object, contacts };
}

export function printContact({ contacts }) {
    return `contacts: ${contacts.join(', ')}`
}
