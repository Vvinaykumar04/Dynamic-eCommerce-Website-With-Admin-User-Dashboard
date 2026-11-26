
const validateContact = (req, res, next) => {

    const { name, email, phone, subject, message } = req.body || {}

    const errors = {}

    // Name Validation
    if (typeof name !== 'string' || !name.trim()) {
        errors.name = 'Name is required'
    } else if (name.trim().length < 2 || name.trim().length > 100) {
        errors.name = 'Name must be between 2 and 100 characters'
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (typeof email !== 'string' || !emailRegex.test(email.trim())) {
        errors.email = 'Please enter a valid email address'
    } else if (email.trim().length > 255) {
        errors.email = 'Email must not exceed 255 characters'
    }

    // Phone Validation
    const phoneRegex = /^\+?[0-9\s\-()]{10,20}$/

    if (typeof phone !== 'string' || !phoneRegex.test(phone.trim())) {
        errors.phone = 'Please enter a valid phone number'
    }

    // Subject Validation
    if (typeof subject !== 'string' || !subject.trim()) {
        errors.subject = 'Subject is required'
    } else if (subject.trim().length < 3 || subject.trim().length > 150) {
        errors.subject = 'Subject must be between 3 and 150 characters'
    }

    // Message Validation
    if (typeof message !== 'string' || !message.trim()) {
        errors.message = 'Message is required'
    } else if (message.trim().length < 10 || message.trim().length > 2000) {
        errors.message = 'Message must be between 10 and 2000 characters'
    }

    // Return validation errors
    if (Object.keys(errors).length > 0) {
        return res.status(422).json({
            success: false,
            errors
        })
    }

    // Pass validated data to next middleware/route
    req.validatedContact = {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        subject: subject.trim(),
        message: message.trim()
    }

    next()
}

module.exports = validateContact
