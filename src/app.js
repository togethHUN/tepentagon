/* 
File: index.html
Author: Tóth Gergely
Copyright: 2026, Tóth Gergely
Group: Szoft/I/N
Date: 2026-02-17
Github: https://github.com/togethHUN/tepentagon
Licenc: GNU GPL
*/


import * as bootstrap from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'

const doc = {
    pentaForm: document.getElementById('pentaForm'),
    sideLength: document.getElementById('sideLength'),
    pentagonArea: document.getElementById('pentagonArea')
}


try {
    doc.pentaForm.addEventListener('submit', (e) => {
        e.preventDefault()
        render()
    })
} catch (error) {
    
}



function render() {
    const sideLength = doc.sideLength.value
    const pentagonArea = calcArea(sideLength)
    doc.pentagonArea.value = pentagonArea
}


function calcArea(sideLength) {
    return Math.sqrt(25+10*Math.sqrt(5)) / 4 * Math.pow(sideLength, 2)
}


export {calcArea}

