let attendees = [];
const MAX_ATTENDEES = 100;

function addAttendee(name, email, ticketType) {
  if (!name || !email || !ticketType) {
    console.log("Missing required information");
    return false;
  }

  if (isFull()) {
    console.log("Event is full");
    return false;
  }

  attendees.push({ name, email, ticketType });
  return true;
}

function isFull() {
  return attendees.length >= MAX_ATTENDEES;
}

function listAttendees() {
  if (attendees.length === 0) {
    console.log("No attendees yet");
    return;
  }

  attendees.forEach(a => {
    console.log(`${a.name} - ${a.ticketType}`);
  });
}

function countByTicketType(type) {
  return attendees.filter(a => a.ticketType === type).length;
}

addAttendee("Ali", "ali@example.com", "VIP");
addAttendee("Sara", "sara@example.com", "Regular");
addAttendee("Ahmed", "ahmed@example.com", "VIP");

console.log("Is full:", isFull());

console.log("\nAttendees list:");
listAttendees();

console.log("\nVIP count:", countByTicketType("VIP"));