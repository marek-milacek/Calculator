const display = document.getElementById('display');

function smaz() {
    display.value = '0'
}

function pis(a) {
    if (display.value === '0') {
        display.value = a;
    } else {
        display.value += a;
    }    
}


function rovnase() {
    let text = display.value;

    if (text.includes('+')) {
        let casti = text.split('+');
        display.value = Number(casti[0]) + Number(casti[1]);
    } 
    else if (text.includes('-')) {
        let casti = text.split('-');
        display.value = Number(casti[0]) - Number(casti[1]);
    } 
    else if (text.includes('*')) {
        let casti = text.split('*');
        display.value = Number(casti[0]) * Number(casti[1]);
    } 
    else if (text.includes('/')) {
        let casti = text.split('/');
        if (casti[1] === '0') {
            display.value = 'Error';
        } else {
            display.value = Number(casti[0]) / Number(casti[1]);
        }
    }
}