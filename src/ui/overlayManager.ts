let overlayContainer: HTMLDivElement | null = null;

function ensureContainer() {
    if (!overlayContainer) {
        overlayContainer = document.createElement('div');
        overlayContainer.id = 'overlayContainer';
        Object.assign(overlayContainer.style, {
            position: 'absolute',
            top: '0', left: '0', width: '100%', height: '100%',
            backgroundColor: 'rgba(0,0,0,0.7)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: '2000',
            opacity: '0',
            transition: 'opacity 0.2s ease-in-out',
            pointerEvents: 'none'
        });
        document.body.appendChild(overlayContainer);

        // ESC to close
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeOverlay();
        });
    }
}

export function closeOverlay() {
    if (overlayContainer) {
        overlayContainer.style.opacity = '0';
        overlayContainer.style.pointerEvents = 'none';
        setTimeout(() => {
            if (overlayContainer) overlayContainer.innerHTML = '';
        }, 200); // clear after fade out
    }
}

export function showTextCard(title: string, body: string, _options?: any) {
    ensureContainer();
    const c = overlayContainer!;
    c.innerHTML = '';
    
    const card = document.createElement('div');
    Object.assign(card.style, {
        backgroundColor: '#0f0c08',
        border: '2px solid #d4af37',
        borderRadius: '8px',
        padding: '30px',
        maxWidth: '600px',
        width: '80%',
        boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
        position: 'relative',
        color: '#f4ecd8', // parchment color
        fontFamily: 'Georgia, serif'
    });

    const closeBtn = document.createElement('button');
    closeBtn.innerText = 'X';
    Object.assign(closeBtn.style, {
        position: 'absolute', top: '10px', right: '10px',
        background: 'none', border: 'none', color: '#d4af37',
        fontSize: '20px', cursor: 'pointer'
    });
    closeBtn.onclick = closeOverlay;
    card.appendChild(closeBtn);

    const titleEl = document.createElement('h2');
    titleEl.innerText = title;
    Object.assign(titleEl.style, { color: '#d4af37', borderBottom: '1px solid #d4af37', paddingBottom: '10px', marginTop: '0' });
    card.appendChild(titleEl);

    const bodyEl = document.createElement('div');
    bodyEl.innerHTML = body.replace(/\n/g, '<br/>');
    Object.assign(bodyEl.style, { fontSize: '18px', lineHeight: '1.6' });
    card.appendChild(bodyEl);

    c.appendChild(card);
    c.style.pointerEvents = 'auto';
    
    // trigger reflow
    c.offsetHeight;
    c.style.opacity = '1';
}

export function showKeypad(title: string, length: number, onCorrect: () => void, onWrong: () => void) {
    ensureContainer();
    const c = overlayContainer!;
    c.innerHTML = '';
    
    const card = document.createElement('div');
    Object.assign(card.style, {
        backgroundColor: '#0f0c08',
        border: '2px solid #d4af37',
        borderRadius: '8px',
        padding: '30px',
        textAlign: 'center',
        color: '#f4ecd8',
        fontFamily: 'Georgia, serif'
    });

    const titleEl = document.createElement('h3');
    titleEl.innerText = title;
    titleEl.style.color = '#d4af37';
    card.appendChild(titleEl);

    const displayContainer = document.createElement('div');
    Object.assign(displayContainer.style, { display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '20px' });
    
    const boxes: HTMLDivElement[] = [];
    for (let i = 0; i < length; i++) {
        const box = document.createElement('div');
        Object.assign(box.style, {
            width: '40px', height: '50px', border: '2px solid #444',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '24px', fontWeight: 'bold', textTransform: 'uppercase',
            backgroundColor: '#1a1a1a', color: '#d4af37'
        });
        boxes.push(box);
        displayContainer.appendChild(box);
    }
    card.appendChild(displayContainer);

    let currentInput = "";
    
    const shakeAndClear = () => {
        card.style.transition = 'transform 0.05s';
        let shakes = 0;
        const interval = setInterval(() => {
            card.style.transform = `translateX(${shakes % 2 === 0 ? '-10px' : '10px'})`;
            boxes.forEach(b => b.style.borderColor = 'red');
            shakes++;
            if (shakes > 5) {
                clearInterval(interval);
                card.style.transform = 'translateX(0)';
                boxes.forEach(b => { b.style.borderColor = '#444'; b.innerText = ''; });
                currentInput = "";
                onWrong();
            }
        }, 50);
    };

    const handleInput = (char: string) => {
        if (currentInput.length < length) {
            boxes[currentInput.length].innerText = char.toUpperCase();
            currentInput += char.toUpperCase();
            if (currentInput.length === length) {
                // Done reading
                if (currentInput === "TRUTH") { // Hardcoded per requirements currently, but better passed
                    onCorrect();
                    closeOverlay();
                } else {
                    shakeAndClear();
                }
            }
        }
    };

    // On-screen keyboard
    const kb = document.createElement('div');
    Object.assign(kb.style, { display: 'flex', flexWrap: 'wrap', gap: '5px', justifyContent: 'center', maxWidth: '350px', margin: '0 auto' });
    "QWERTYUIOPASDFGHJKLZXCVBNM".split('').forEach(char => {
        const btn = document.createElement('button');
        btn.innerText = char;
        Object.assign(btn.style, {
            width: '30px', height: '30px', background: '#333', color: '#fff', border: '1px solid #666', cursor: 'pointer'
        });
        btn.onclick = () => handleInput(char);
        kb.appendChild(btn);
    });
    card.appendChild(kb);
    
    // Close button
    const closeBtn = document.createElement('button');
    closeBtn.innerText = 'Cancel';
    Object.assign(closeBtn.style, { marginTop: '20px', padding: '5px 15px', cursor: 'pointer', background: '#333', color: '#fff' });
    closeBtn.onclick = closeOverlay;
    card.appendChild(closeBtn);

    // Physical key listener
    const keydownHandler = (e: KeyboardEvent) => {
        if (c.style.opacity === '1' && e.key.length === 1 && /[a-zA-Z]/.test(e.key)) {
            handleInput(e.key);
        }
    };
    window.addEventListener('keydown', keydownHandler);
    // Note: Cleanup for physically scoped key down isn't strictly necessary for a quick prototype, 
    // but ideally we removeEventListener on close. For now, checking opacity is enough.

    c.appendChild(card);
    c.style.pointerEvents = 'auto';
    c.offsetHeight;
    c.style.opacity = '1';
}

export function showToast(message: string, duration: number = 3000) {
    const toast = document.createElement('div');
    Object.assign(toast.style, {
        position: 'absolute', bottom: '50px', left: '50%', transform: 'translateX(-50%)',
        backgroundColor: 'rgba(0,0,0,0.8)', color: '#fff', padding: '10px 20px',
        borderRadius: '20px', fontSize: '16px', zIndex: '3000',
        opacity: '0', transition: 'opacity 0.3s'
    });
    toast.innerText = message;
    document.body.appendChild(toast);
    
    toast.offsetHeight;
    toast.style.opacity = '1';
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

export function showHintText(text: string) {
    let hint = document.getElementById('hintText');
    if (!hint) {
        hint = document.createElement('div');
        hint.id = 'hintText';
        Object.assign(hint.style, {
            position: 'absolute', bottom: '20px', left: '20px',
            border: '2px solid #d4af37', backgroundColor: 'rgba(15,12,8,0.9)',
            color: '#f4ecd8', padding: '15px', fontStyle: 'italic',
            fontFamily: 'serif', borderRadius: '5px', zIndex: '1500',
            opacity: '0', transition: 'opacity 0.3s', maxWidth: '300px'
        });
        document.body.appendChild(hint);
    }
    hint.innerText = text;
    hint.style.opacity = '1';
    
    setTimeout(() => {
        if (hint && hint.innerText === text) hint.style.opacity = '0'; // Only fade if not overwritten
    }, 6000);
}
