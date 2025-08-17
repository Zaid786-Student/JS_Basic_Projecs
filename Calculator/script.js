 const display = document.querySelector('.display');
  const buttons = document.querySelectorAll('.buttons button');
  const clearButton = document.getElementById('clear');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
        if (button.textContent === '=') {
            try {
                display.value = eval(display.value)
            } catch {
                display.value = 'Error'
            }
        } else {
        display.value += button.textContent;
        }
    });
  });

  clearButton.addEventListener('click', () => {
    display.value = '';
  });
//   buttons.forEach(button => {
//     button.addEventListener('click', () => {
//       if (button.textContent === '=') {
//         try {
          
//         } catch {
//           display.value = 'Error';
//         }
//       } else {
//         display.value += button.textContent;
//       }
//     });
//   });

//   clearButton.addEventListener('click', () => {
//     display.value = '';
//   });