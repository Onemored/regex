import { Validator } from '../src/index';

describe('Validator.validateUsername', () => {
    const v = new Validator();

    test.each([
        ['a', true],
        ['Sergey', true],
        ['Sergey_Utkin', true],
        ['Sergey-Utkin', true],
        ['Abc123def', true],
        ['Abc12_34def', true],
        ['A0b', true],
    ])('valid "%s"', (name, expected) => {
        expect(v.validateUsername(name)).toBe(expected);
    });

    test.each([
        ['', false],
        ['1Sergey', false],
        ['Sergey1', false],
        ['_Sergey', false],
        ['Sergey_', false],
        ['-Sergey', false],
        ['Sergey-', false],
        ['Sergey1234Utkin', false],
        ['Sergey Utkin', false],
        ['Иван', false],
        ['Se..rgey', false],
        ['Sergey😀Utkin', false],
    ])('invalid "%s"', (name, expected) => {
        expect(v.validateUsername(name)).toBe(expected);
    });
});
