<?php
// Representa la condición de rango de api/comments.php en la revisión cb7a0a5.
$currentLimit = 1000;
foreach (['espacios' => '   ', '2 ASCII' => 'ab', '3 ASCII' => 'abc', '250 ASCII' => str_repeat('a', 250), '251 ASCII' => str_repeat('a', 251), '250 Unicode' => str_repeat('🟢', 250), '251 Unicode' => str_repeat('🟢', 251)] as $label => $input) {
    $content = trim($input);
    $current = $content !== '' && strlen($content) <= $currentLimit;
    $length = mb_strlen($content, 'UTF-8');
    $proposed = $length >= 3 && $length <= 250;
    printf("%s | actual=%s | candidato=%s\n", $label, $current ? 'acepta' : 'rechaza', $proposed ? 'acepta' : 'rechaza');
}

