document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevents page reload

    // Step 1: Replace with Ramya's real phone number (Include Country Code, e.g., 91 for India)
    const phoneNumber = "910000000000"; 

    // Step 2: Grab values from the form inputs
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;

    // Step 3: Format the real-time text message text
    const message = `Hello VR Makeovers! %0A%0AI would like to book an appointment.%0A%0A` +
                    `*Name:* ${name}%0A` +
                    `*Email:* ${email}%0A` +
                    `*Phone:* ${phone}%0A` +
                    `*Service:* ${service}%0A` +
                    `*Preferred Date:* ${date}`;

    // Step 4: Open WhatsApp Web/App dynamically with data
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
});

// Update the bottom-right floating button phone number as well
document.getElementById('whatsappFloatingBtn').addEventListener('click', function(e) {
    const phoneNumber = "910000000000"; // Replace with same phone number
    this.href = `https://wa.me/${phoneNumber}?text=Hi Ramya! I want to inquire about VR Makeovers services.`;
});