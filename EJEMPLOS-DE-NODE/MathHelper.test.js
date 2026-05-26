const MathHelper = require("./MathHelper");

describe("Pruebas MathHelper", () => {

    // --- Suma ---
    test("add debe sumar dos números positivos", () => {
        expect(MathHelper.add(3, 4)).toBe(7);
    });

    test("add debe sumar un número positivo y uno negativo", () => {
        expect(MathHelper.add(10, -3)).toBe(7);
    });

    test("add debe retornar 0 al sumar cero con cero", () => {
        expect(MathHelper.add(0, 0)).toBe(0);
    });

    // --- Resta ---
    test("subtract debe restar dos números positivos", () => {
        expect(MathHelper.subtract(10, 4)).toBe(6);
    });

    test("subtract debe retornar un número negativo si el sustraendo es mayor", () => {
        expect(MathHelper.subtract(3, 8)).toBe(-5);
    });

    test("subtract debe retornar 0 al restar el mismo número", () => {
        expect(MathHelper.subtract(5, 5)).toBe(0);
    });

    // --- Multiplicación ---
    test("multiply debe multiplicar dos números positivos", () => {
        expect(MathHelper.multiply(3, 4)).toBe(12);
    });

    test("multiply debe retornar 0 al multiplicar por cero", () => {
        expect(MathHelper.multiply(7, 0)).toBe(0);
    });

    test("multiply debe retornar un número negativo al multiplicar positivo por negativo", () => {
        expect(MathHelper.multiply(5, -2)).toBe(-10);
    });

    test("multiply debe retornar un número positivo al multiplicar dos negativos", () => {
        expect(MathHelper.multiply(-3, -4)).toBe(12);
    });
});
