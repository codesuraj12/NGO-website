 // Form submission handler
        document.getElementById('volunteerForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                firstName: document.getElementById('firstName').value,
                lastName: document.getElementById('lastName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                interests: document.getElementById('interests').value,
                availability: document.getElementById('availability').value,
                experience: document.getElementById('experience').value,
                motivation: document.getElementById('motivation').value,
                newsletter: document.getElementById('newsletter').checked
            };
             // Simple validation
            if (!formData.firstName || !formData.lastName || !formData.email || !formData.interests) {
                // alert('Please fill in all required fields.');
                  if (!formData.firstName) {
                  showFieldError('firstName', 'First name is required');
                }
                  if (!formData.lastName) {
                  showFieldError('lastName', 'Last name is required');
                }
                  if (!formData.email) {
                  showFieldError('email', 'Email is required');
                }
                  if (!formData.interests) {
                  showFieldError('interests', 'Select one option');
                }
                return;
            }
              // Simulate form submission
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Submitting...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Thank you for your interest in volunteering! We will contact you soon.');
                this.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });

         // Helper functions for form validation
        function showFieldError(fieldId, message) {
            const field = document.getElementById(fieldId);
            const errorElement = document.getElementById(fieldId + 'Error');
            
            field.classList.add('error');
            if (errorElement) {
                errorElement.textContent = message;
                errorElement.classList.add('show');
            }
        }

        function clearFormErrors() {
            const errorFields = document.querySelectorAll('.form-control.error');
            const errorMessages = document.querySelectorAll('.error-message.show');
            
            errorFields.forEach(field => {
                field.classList.remove('error');
            });
            
            errorMessages.forEach(message => {
                message.classList.remove('show');
            });
        }

        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        // Clear error styling when user starts typing
        document.querySelectorAll('.form-control').forEach(field => {
            field.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    this.classList.remove('error');
                    const errorElement = document.getElementById(this.id + 'Error');
                    if (errorElement) {
                        errorElement.classList.remove('show');
                    }
                }
            });
        });