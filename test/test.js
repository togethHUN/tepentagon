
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
});
