// Declare submitButton outside the function so it can be used for the onclick assignment
const submitButton = document.getElementById('submitBtn');

function submitFeedback() {
    // Step 2: Retrieve values from the HTML input elements
    const username = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const email = document.getElementById('email').value;
    const job = document.getElementById('job').value;
    const designation = document.getElementById('designation').value;
    const productType = document.getElementById('productType').value;
    const feedback = document.getElementById('feedbackText').value;

    // Display the thank you message
    alert('Thank you for your valuable feedback');

    // Step 3: Display the user's feedback on the webpage
    document.getElementById('userName').innerHTML = username;
    document.getElementById('userAge').innerHTML = age;
    document.getElementById('userEmail').innerHTML = email;
    document.getElementById('userJob').innerHTML = job;
    document.getElementById('userDesignation').innerHTML = designation;
    document.getElementById('userProductChoice').innerHTML = productType;
    document.getElementById('userFeedback').innerHTML = feedback;

    // Make the userInfo div visible after submission
    document.getElementById('userInfo').style.display = 'block';
}

// Assign the submitFeedback function to the submit button's onclick event
submitButton.onclick = submitFeedback;

// Step 4: Submit the form when the user presses the 'Enter' key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        submitFeedback();
    }
});