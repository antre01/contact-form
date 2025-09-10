function submitForm(event) {
  event.preventDefault();

  const firstNameInput = document.querySelector('.first-name')
  const lastNameInput = document.querySelector('.last-name')
  const emailInput = document.querySelector('.email')
  const queryRadios = document.querySelectorAll('.radio')
  const messageBox = document.querySelector('.message-box')
  const checkboxInput = document.querySelector('.checkbox')

  const radioOptions = document.querySelectorAll('.radio-option')

  const errorFirstName = document.querySelector('.first-name-error')
  const errorLastName = document.querySelector('.last-name-error')
  const errorEmail = document.querySelector('.email-error')
  const errorQuery = document.querySelector('.query-error')
  const errorMessage = document.querySelector('.message-error')
  const errorCheckbox = document.querySelector('.checkbox-error')

  const successMess = document.querySelector('.success-container')

  let hasError = false;
  let errorColor = 'hsl(0, 66%, 54%)'

  if (firstNameInput.value.trim() === '') {
    errorFirstName.style.display = 'block'
    firstNameInput.style.borderColor = `${errorColor}`
    hasError = true
  } else {
    errorFirstName.style.display = 'none'
    firstNameInput.style.borderColor = 'hsl(186, 15%, 59%)'
    console.log('First Name:', firstNameInput.value)
  }

  firstNameInput.addEventListener('input', () => {
    if (firstNameInput.value.trim() !== '') {
      errorFirstName.style.display = 'none'
      firstNameInput.style.borderColor = ''
    }
  })

  if (lastNameInput.value.trim() === '') {
    errorLastName.style.display = 'block'
    lastNameInput.style.borderColor = `${errorColor}`
    hasError = true
  } else {
    errorLastName.style.display = 'none'
    lastNameInput.style.borderColor = 'hsl(186, 15%, 59%)'
    console.log('Last Name:', lastNameInput.value)
  }

  lastNameInput.addEventListener('input', () => {
    if (lastNameInput.value.trim() !== '') {
      errorLastName.style.display = 'none'
      lastNameInput.style.borderColor = ''
    }
  })

  if (emailInput.value.trim() === '') {
    errorEmail.style.display = 'block'
    emailInput.style.borderColor = `${errorColor}`
    hasError = true
  } else {
    errorEmail.style.display = 'none'
    emailInput.style.borderColor = 'hsl(186, 15%, 59%)'
    console.log('Email Address:', emailInput.value)
  }

  emailInput.addEventListener('input', () => {
    if (emailInput.value.trim() !== '') {
      errorEmail.style.display = 'none'
      emailInput.style.borderColor = ''
    }
  })

  let isQueryTypeSelected = false;
  let selectedQueryValue = ''
  queryRadios.forEach(radio => {
    if (radio.checked) {
      isQueryTypeSelected = true
      selectedQueryValue = radio.value
    }
  });

  if (!isQueryTypeSelected) {
    errorQuery.style.display = 'block'
    hasError = true
  } else {
    errorQuery.style.display = 'none'
    console.log('Selected Query Option:', selectedQueryValue)
  }

  queryRadios.forEach((radio, index) => {
    radio.addEventListener('change', function() {
      radioOptions.forEach(option => {
        option.style.backgroundColor = ''
      })

      if (this.checked) {
        radioOptions[index].style.backgroundColor = 'hsl(148, 38%, 91%)'
        errorQuery.style.display = 'none'
      }
    })
  })

  if (messageBox.value.trim() === '') {
    errorMessage.style.display = 'block'
    messageBox.style.borderColor = `${errorColor}`
    hasError = true
  } else {
    errorMessage.style.display = 'none'
    messageBox.style.borderColor = 'hsl(186, 15%, 59%)'
    console.log('Message:', messageBox.value)
  }

  messageBox.addEventListener('input', () => {
    if (messageBox.value.trim() !== '') {
      errorMessage.style.display = 'none'
      messageBox.style.borderColor = ''
    }
  })

  if (!checkboxInput.checked) {
    errorCheckbox.style.display = 'block'
    hasError = true
  } else {
    errorCheckbox.style.display = 'none'
    console.log('Consent Status:', 'checked')
  }

  checkboxInput.addEventListener('change', () => {
    if (checkboxInput.checked) {
      errorCheckbox.style.display = 'none'
    }
  })

  if (!hasError) {
    successMess.style.display = 'block'
    firstNameInput.value = ''
    lastNameInput.value = ''
    emailInput.value = ''
    messageBox.value = ''

    checkboxInput.checked = false
    queryRadios.forEach(radio => {
      radio.checked = false
    })

    radioOptions.forEach(option => {
      option.style.backgroundColor = ''
    })
  }
}

document.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    if (document.activeElement.tagName !== 'TEXTAREA') {
      event.preventDefault();
      submitForm(event)
    }
  }
})

document.addEventListener('DOMContentLoaded', function() {
  const radioInputs = document.querySelectorAll('.radio')
  const radioOptions = document.querySelectorAll('.radio-option')

  radioInputs.forEach((radio, index) => {
    radio.addEventListener('change', function() {
      radioOptions.forEach(option => {
        option.style.backgroundColor = ''
      })

      if (this.checked) {
        radioOptions[index].style.backgroundColor = 'hsl(148, 38%, 91%)'
      }
    })
  })
})