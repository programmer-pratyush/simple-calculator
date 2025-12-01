const displayEl = document.getElementById('display');
const keys = document.querySelectorAll('.btn');

let expr = '';

function formatForDisplay(s){
    return s.replace(/\*/g,'×').replace(/\//g,'÷');
}

function updateDisplay(){
    displayEl.textContent = expr === '' ? '0' : formatForDisplay(expr);
}

function clearAll(){ expr = ''; updateDisplay(); }

function deleteLast(){ expr = expr.slice(0,-1); updateDisplay(); }

function appendValue(v){
    // prevent two operators in a row
    if(/[+\-*/]$/.test(expr) && /[+\-*/]/.test(v)) return;
    // prevent multiple decimals in a number
    if(v === '.'){
        // get the last number portion
        const parts = expr.split(/[+\-*/]/);
        if(parts.length && parts[parts.length-1].includes('.')) return;
        if(expr === '' ) expr = '0';
    }
    expr += v;
    updateDisplay();
}

function calculate(){
    if(expr === '') return;
    try{
        // basic safety: allow only digits, operators, parentheses and dots
        if(!/^[0-9+\-*/.() ]+$/.test(expr)) throw new Error('Invalid input');
        // evaluate
        // eslint-disable-next-line no-eval
        const result = Function('return (' + expr + ')')();
        expr = String(result);
        updateDisplay();
    }catch(e){
        displayEl.textContent = 'Error';
        expr = '';
    }
}

keys.forEach(k=>{
    k.addEventListener('click', ()=>{
        const val = k.dataset.value;
        const action = k.dataset.action;
        if(action === 'clear') return clearAll();
        if(action === 'delete') return deleteLast();
        if(action === 'equals') return calculate();
        if(typeof val !== 'undefined') return appendValue(val);
    });
});

// keyboard support
window.addEventListener('keydown', (e)=>{
    const key = e.key;
    if((/^[0-9]$/.test(key)) || key === '.'){
        appendValue(key); return;
    }
    if(key === 'Enter' || key === '='){
        e.preventDefault(); calculate(); return;
    }
    if(key === 'Backspace'){
        deleteLast(); return;
    }
    if(key === 'Escape'){
        clearAll(); return;
    }
    if(['+','-','*','/','(',')'].includes(key)){
        appendValue(key); return;
    }
});

updateDisplay();
