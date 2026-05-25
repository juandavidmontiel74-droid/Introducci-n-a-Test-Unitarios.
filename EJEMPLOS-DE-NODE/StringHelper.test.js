const StringHelper = require("./StringHelper");

describe("Pruebas StringHelper", () => {

    test("truncate debe retornar el mismo texto", () => {
        expect(StringHelper.truncate("Hola", 10)).toBe("Hola");
    });

    test("truncate debe cortar el texto", () => {
        expect(StringHelper.truncate("Hola Mundo", 4)).toBe("Hola...");
    });

    test("toSlug debe convertir texto", () => {
        expect(StringHelper.toSlug("Hola Mundo 2024"))
            .toBe("hola-mundo-2024");
    });

    test("toSlug debe eliminar caracteres especiales", () => {
        expect(StringHelper.toSlug("Hola!!! Mundo"))
            .toBe("hola-mundo");
    });

    test("countWords debe contar palabras", () => {
        expect(StringHelper.countWords("Hola mundo desde node"))
            .toBe(4);
    });

    test("countWords debe retornar 0 si está vacío", () => {
        expect(StringHelper.countWords("     "))
            .toBe(0);
    });
});
