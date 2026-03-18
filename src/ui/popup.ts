export function showTextPopup(text: string) {
    let popup = document.getElementById('textPopup');
    if (!popup) {
        popup = document.createElement('div');
        popup.id = 'textPopup';
        Object.assign(popup.style, {
            position: 'absolute',
            bottom: '10%',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: 'rgba(0,0,0,0.8)',
            color: '#fff',
            padding: '15px 30px',
            borderRadius: '5px',
            fontFamily: 'serif',
            fontSize: '18px',
            textAlign: 'center',
            zIndex: '1000',
            pointerEvents: 'none',
            transition: 'opacity 0.3s'
        });
        document.body.appendChild(popup);
    }
    popup.innerText = text;
    popup.style.opacity = '1';

    // Auto-hide after 4 seconds
    setTimeout(() => {
        popup!.style.opacity = '0';
    }, 4000);
}
