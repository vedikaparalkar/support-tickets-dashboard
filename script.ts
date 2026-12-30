// 1. Define possible ticket statuses
type TicketStatus = "Open" | "In Progress" | "Resolved";

// 2. Define the structure of a support ticket
interface SupportTicket {
    id: number;
    customer: string;
    subject: string;
    status: TicketStatus;
    priority: "Low" | "Medium" | "High";
}

// 3. Create 10 made-up support tickets
const tickets: SupportTicket[] = [
    { id: 1, customer: "Rahul Sharma", subject: "Unable to login", status: "Open", priority: "High" },
    { id: 2, customer: "Priya Patel", subject: "Payment failed", status: "Resolved", priority: "High" },
    { id: 3, customer: "Aman Verma", subject: "Account locked", status: "In Progress", priority: "Medium" },
    { id: 4, customer: "Sneha Joshi", subject: "Refund request", status: "Open", priority: "Medium" },
    { id: 5, customer: "Rohan Mehta", subject: "Application not loading", status: "Resolved", priority: "High" },
    { id: 6, customer: "Neha Patil", subject: "Password reset", status: "Open", priority: "Low" },
    { id: 7, customer: "Arjun Singh", subject: "Order delivery delayed", status: "In Progress", priority: "High" },
    { id: 8, customer: "Isha Desai", subject: "Verification email not received", status: "Open", priority: "Medium" },
    { id: 9, customer: "Karan Shah", subject: "Unable to update profile", status: "Resolved", priority: "Low" },
    { id: 10, customer: "Meera Kulkarni", subject: "Subscription issue", status: "In Progress", priority: "Medium" }
];

// 4. Function to fetch ticket data
async function fetchTickets(): Promise<SupportTicket[]> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(tickets);
        }, 500);
    });
}

// 5. Function to display tickets on the webpage
function displayTickets(ticketList: SupportTicket[]): void {
    const container = document.getElementById("ticket-list");

    if (!container) {
        console.error("Ticket container not found!");
        return;
    }

    container.innerHTML = ticketList.map((ticket) => `
        <div class="ticket-card">
            <h3>Ticket #${ticket.id}</h3>
            <p><strong>Customer:</strong> ${ticket.customer}</p>
            <p><strong>Issue:</strong> ${ticket.subject}</p>
            <p><strong>Status:</strong> ${ticket.status}</p>
            <p><strong>Priority:</strong> ${ticket.priority}</p>
        </div>
    `).join("");
}

// 6. Load tickets
async function loadTickets(): Promise<void> {
    const container = document.getElementById("ticket-list");

    if (container) {
        container.textContent = "Loading tickets...";
    }

    const ticketData = await fetchTickets();
    displayTickets(ticketData);
}

loadTickets();