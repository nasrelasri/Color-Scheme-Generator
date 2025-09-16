const colorInput = document.getElementById('colorInput');
const schemeMode = document.getElementById('schemeMode');
const generateBtn = document.getElementById('generateBtn');
const colorContainer = document.getElementById('colorContainer');

// Function to copy text to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Create and show a temporary notification
        showCopyNotification(text);
    }).catch(err => {
        console.error('Failed to copy: ', err);
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showCopyNotification(text);
    });
}

// Function to show copy notification
function showCopyNotification(text) {
    const notification = document.createElement('div');
    notification.textContent = `Copied ${text}!`;
    notification.className = 'fixed top-4 right-4 bg-gray-800 text-white px-4 py-2 rounded-lg shadow-lg z-50 transition-all duration-300';
    document.body.appendChild(notification);
    
    // Remove notification after 2 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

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
                colorDiv.className = 'flex-1 cursor-pointer';
                colorDiv.style.backgroundColor = color.hex.value;
                colorDiv.title = `Click to copy ${color.hex.value}`;
                
                const hexLabel = document.createElement('div');
                hexLabel.className = 'p-2 text-center text-sm font-mono bg-white text-gray-800 border-t cursor-pointer';
                hexLabel.textContent = color.hex.value;
                hexLabel.title = `Click to copy ${color.hex.value}`;
                
                // Add click handlers for both color and hex label
                const copyHandler = () => copyToClipboard(color.hex.value);
                colorDiv.addEventListener('click', copyHandler);
                hexLabel.addEventListener('click', copyHandler);
                
                colorColumn.appendChild(colorDiv);
                colorColumn.appendChild(hexLabel);
                colorContainer.appendChild(colorColumn);
            });
        })
        .catch(err => console.error(err));
}

// only run when user clicks
generateBtn.addEventListener('click', fetchColors);