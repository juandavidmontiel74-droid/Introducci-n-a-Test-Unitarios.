<?php

class OrderService {

    private $inventoryRepository;
    private $notificationService;

    public function __construct($inventoryRepository, $notificationService) {

        $this->inventoryRepository = $inventoryRepository;
        $this->notificationService = $notificationService;
    }

    public function placeOrder($userId, $productId, $quantity) {

        if ($quantity <= 0) {
            throw new Exception("Cantidad inválida");
        }

        $stock = $this->inventoryRepository->getStock($productId);

        if ($stock < $quantity) {
            throw new Exception("InsufficientStockError");
        }

        $this->inventoryRepository->decreaseStock($productId, $quantity);

        $orderId = rand(1, 1000);

        $this->notificationService->sendConfirmation($userId, $orderId);

        return [
            "orderId" => $orderId,
            "userId" => $userId,
            "productId" => $productId,
            "quantity" => $quantity,
            "status" => "confirmed"
        ];
    }
}
?>
