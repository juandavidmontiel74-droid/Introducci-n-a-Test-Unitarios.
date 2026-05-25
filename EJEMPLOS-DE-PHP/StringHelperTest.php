<?php

require_once "StringHelper.php";

echo "TEST TRUNCATE\n";

echo StringHelper::truncate("Hola", 10) . "\n";

echo StringHelper::truncate("Hola Mundo", 4) . "\n";

echo "\nTEST TOSLUG\n";

echo StringHelper::toSlug("Hola Mundo 2024") . "\n";

echo StringHelper::toSlug("Hola!!! Mundo") . "\n";

echo "\nTEST COUNTWORDS\n";

echo StringHelper::countWords("Hola mundo desde php") . "\n";

echo StringHelper::countWords("      ") . "\n";

?>
