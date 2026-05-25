const OrderService = require("./OrderService");

describe("OrderService Tests", () => {

    let inventoryRepository;
    let notificationService;
    let orderService;

    beforeEach(() => {

        inventoryRepository = {
            getStock: jest.fn(),
            decreaseStock: jest.fn()
        };

        notificationService = {
            sendConfirmation: jest.fn()
        };

        orderService = new OrderService(
            inventoryRepository,
            notificationService
        );
    });

    test("placeOrder_ValidOrder_DecreasesStockAndSendsNotification", () => {

        inventoryRepository.getStock.mockReturnValue(10);

        const result = orderService.placeOrder(1, 101, 2);

        expect(result.status).toBe("confirmed");

        expect(inventoryRepository.decreaseStock)
            .toHaveBeenCalledWith(101, 2);

        expect(notificationService.sendConfirmation)
            .toHaveBeenCalled();
    });

    test("placeOrder_InsufficientStock_ThrowsException", () => {

        inventoryRepository.getStock.mockReturnValue(1);

        expect(() => {
            orderService.placeOrder(1, 101, 5);
        }).toThrow("InsufficientStockError");
    });

    test("placeOrder_InvalidQuantity_ThrowsException", () => {

        expect(() => {
            orderService.placeOrder(1, 101, 0);
        }).toThrow("Cantidad inválida");
    });

    test("placeOrder_OnSuccess_NotificationServiceCalledOnce", () => {

        inventoryRepository.getStock.mockReturnValue(10);

        orderService.placeOrder(1, 101, 2);

        expect(notificationService.sendConfirmation)
            .toHaveBeenCalledTimes(1);
    });
});
