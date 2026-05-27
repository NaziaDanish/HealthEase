
const bookingForm = document.getElementById('bookingForm');
const successMessage = document.getElementById('successMessage');
const displayName = document.getElementById('displayName');
const displayService = document.getElementById('displayService');

if(bookingForm) {
    bookingForm.addEventListener('submit', function(event) {
        event.preventDefault(); 
      
        const name = document.getElementById('patientName').value;
        const service = document.getElementById('medicalService').value;
   
        displayName.textContent = name;
        displayService.textContent = service;
        
        bookingForm.style.display = 'none';
        successMessage.style.display = 'block';

    });
}
