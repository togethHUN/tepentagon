
/* 
File: index.html
Author: Tóth Gergely
Copyright: 2026, Tóth Gergely
Group: Szoft/I/N
Date: 2026-02-17
Github: https://github.com/togethHUN/tepentagon
Licenc: GNU GPL
*/



const assert = require('chai').assert;
const { calcArea } = require('../src/app'); 

describe('Pentagon területszámítás tesztelése', () => {
    describe('Normál tesztesetek', () => {
        it('in: 5, out: 43.01193501472417', () => {
            const expected = 43.01193501472417;
            const actual = calcArea(5);
            assert.equal(actual, expected);
        });
        it('in: 10, out: 172.0477400588967', () => {
            const expected = 172.0477400588967;
            const actual = calcArea(10);
            assert.equal(actual, expected);
        });
    });


    describe('Határérték tesztesetek', () => {
        it('in: 0, out: 0', () => {
            const expected = 0;
            const actual = calcArea(0);
            assert.equal(actual, expected);
        });

        it('in: 10000000, out: 172047740058896.7', () => {
            const expected = 172047740058896.7;
            const actual = calcArea(10000000);
            assert.equal(actual, expected);
        });


        describe('Hibás tesztesetek', function() {
        it('in: szoveg, out: 0', function() {
            const expected = 0;
            const actual = calcArea("szoveg");
            assert.equal(actual, expected);
        });
        it('in: -5, out: 0', function() {
            const expected = 0;
            const actual = calcArea(-5);
            assert.equal(actual, expected);
        });
    });



    });


});
