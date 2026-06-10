const btn = document.querySelector('.changeColorbtn');
const colorGrid = document.querySelector('.ColorGrid');
const colorValue = document.querySelector('.ColorValue');

// Main click event listener
btn.addEventListener('click', async () => {
  // Check agar browser EyeDropper support karta hai
  if (!window.EyeDropper) {
    alert('Your browser does not support the EyeDropper API');
    return;
  }

  try {
    const eyeDropper = new EyeDropper();
    // Popup ke click event ke andar directly open hoga (User Gesture valid rahega)
    const result = await eyeDropper.open(); 
    
    if (result.sRGBHex) {
      changeColor(result.sRGBHex);
      
      // Optional: Agar aap chahte hain ki color value clipboard par copy ho jaye
      navigator.clipboard.writeText(result.sRGBHex).catch(err => {
        console.error('Could not copy text: ', err);
      });
    }
  } catch (err) {
    // Agar user escape dabakar cancel kar de to error handle hoga
    console.error('Error or Cancelled:', err);
  }
});

// UI update karne ka function
function changeColor(color) {
  if (colorGrid && colorValue) {
    colorGrid.style.backgroundColor = color;
    colorValue.textContent = color;
  }
}