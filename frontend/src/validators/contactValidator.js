
export const validateContactForm = (formData) => {

    const errors = {}

    // Name Validation
    if (!formData.name.trim()) {
        errors.name = 'Name is required'
    } else if (
        formData.name.trim().length < 2 ||
        formData.name.trim().length > 100
    ) {
        errors.name = 'Name must be between 2 and 100 characters'
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(formData.email.trim())) {
        errors.email = 'Please enter a valid email address'
    } else if (formData.email.trim().length > 255) {
        errors.email = 'Email must not exceed 255 characters'
    }

    // Phone Validation
    const phoneRegex = /^\+?[0-9\s\-()]{10,20}$/

    if (!phoneRegex.test(formData.phone.trim())) {
        errors.phone = 'Please enter a valid phone number'
    }

    // Subject Validation
    if (!formData.subject.trim()) {
        errors.subject = 'Subject is required'
    } else if (
        formData.subject.trim().length < 3 ||
        formData.subject.trim().length > 150
    ) {
        errors.subject = 'Subject must be between 3 and 150 characters'
    }

    // Message Validation
    if (!formData.message.trim()) {
        errors.message = 'Message is required'
    } else if (
        formData.message.trim().length < 10 ||
        formData.message.trim().length > 2000
    ) {
        errors.message = 'Message must be between 10 and 2000 characters'
    }

    return errors
}
