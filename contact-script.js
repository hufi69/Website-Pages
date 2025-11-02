
const contactForm = document.getElementById('contactForm');


function isValidEmail(email) {

  
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}


function validateForm(event) {
  
    event.preventDefault();
    
  
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const inquiryType = document.getElementById('inquiryType').value;
    const message = document.getElementById('message').value;
    
  
    const nameTrimmed = name.trim();
    const emailTrimmed = email.trim();
    const messageTrimmed = message.trim();
    
  
    // Check if name is empty
    if (nameTrimmed === '') {
        alert('Error: Please enter your name!');
        return false;
    }
    
   
    if (emailTrimmed === '') {
        alert('Error: Please enter your email address!');
        return false;
    }
    
   
    if (!isValidEmail(emailTrimmed)) {
        alert('Error: Please enter a valid email address!\nExample: yourname@example.com');
        return false;
    }
    
   
    if (inquiryType === '') {
        alert('Error: Please select an inquiry type!');
        return false;
    }
    
   
    if (messageTrimmed === '') {
        alert('Error: Please enter your message!');
        return false;
    }
    
   
    
    
    showThankYouMessage();
    
   
    console.log('Form submitted successfully!');
    console.log('Name:', nameTrimmed);
    console.log('Email:', emailTrimmed);
    console.log('Inquiry Type:', inquiryType);
    console.log('Message:', messageTrimmed);
    
    return true;
}


function showThankYouMessage() {
   
    document.getElementById('contactForm').style.display = 'none';
    
   
    document.getElementById('thankYouMessage').style.display = 'block';
}


function resetForm() {
   
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('inquiryType').value = '';
    document.getElementById('message').value = '';
    
   
    document.getElementById('thankYouMessage').style.display = 'none';
    
   
    document.getElementById('contactForm').style.display = 'block';
}



contactForm.addEventListener('submit', validateForm);


console.log('Contact form ready!');

