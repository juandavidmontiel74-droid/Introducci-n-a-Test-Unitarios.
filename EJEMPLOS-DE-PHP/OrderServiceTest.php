<?php

require_once "OrderService.php";

class InventoryRepository {

    public function getStock($productId) {
        return 10;
    }

    public function decreaseStock($productId, $quantity) {
        echo "Stock reducido\n";
    }
}

class NotificationService {

    public function sendConfirmation($userId, $orderId) {
        echo "Notificación enviada\n";
    }
}

$inventory = new InventoryRepository();
$notification = new NotificationService();

$orderService = new OrderService($inventory, $notification);

echo "TEST ORDER SERVICE\n";

$result = $orderService->placeOrder(1, 101, 2);

print_r($result);

?>
