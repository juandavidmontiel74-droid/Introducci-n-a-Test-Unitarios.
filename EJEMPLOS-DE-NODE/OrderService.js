class OrderService {

    constructor(inventoryRepository, notificationService) {
        this.inventoryRepository = inventoryRepository;
        this.notificationService = notificationService;
    }

    placeOrder(userId, productId, quantity) {

        if (quantity <= 0) {
            throw new Error("Cantidad inválida");
        }

        const stock = this.inventoryRepository.getStock(productId);

        if (stock < quantity) {
            throw new Error("InsufficientStockError");
        }

        this.inventoryRepository.decreaseStock(productId, quantity);

        const orderId = Math.floor(Math.random() * 1000);

        this.notificationService.sendConfirmation(userId, orderId);

        return {
            orderId,
            userId,
            productId,
            quantity,
            status: "confirmed"
        };
    }
}

module.exports = OrderService;
