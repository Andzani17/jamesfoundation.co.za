function scrollToPrograms() {
    document.getElementById('programs').scrollIntoView({ behavior: 'smooth' });
}

function donateNow() {
    alert('Thank you for your interest in donating! Please contact us for more details.');
}

document.getElementById('contactForm')?.addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    this.reset();
});