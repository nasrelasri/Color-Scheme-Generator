const colorInput = document.getElementById('colorInput');
const schemeMode = document.getElementById('schemeMode');
const generateBtn = document.getElementById('generateBtn');
const colorContainer = document.getElementById('colorContainer');

function fetchColors() {
    let hex = colorInput.value.replace('#', ''); // remove # if present
    if (!hex) hex = '000000'; // fallback default

    fetch(`https://www.thecolorapi.com/scheme?hex=${hex}&format=json&mode=${schemeMode.value}&count=5`)
        .then(res => res.json())
        .then(data => {
            const colors = data.colors;
            colorContainer.innerHTML = '';
            colors.forEach(color => {
                const colorColumn = document.createElement('div');
                colorColumn.className = 'flex flex-col';
                
                const colorDiv = document.createElement('div');
                colorDiv.className = 'flex-1';
                colorDiv.style.backgroundColor = color.hex.value;
                
                const hexLabel = document.createElement('div');
                hexLabel.className = 'p-2 text-center text-sm font-mono bg-white text-gray-800 border-t';
                hexLabel.textContent = color.hex.value;
                
                colorColumn.appendChild(colorDiv);
                colorColumn.appendChild(hexLabel);
                colorContainer.appendChild(colorColumn);
            });
        })
        .catch(err => console.error(err));
}

// only run when user clicks
generateBtn.addEventListener('click', fetchColors);