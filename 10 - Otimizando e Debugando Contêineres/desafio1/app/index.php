<?php

echo "<h1>Desafio 1 — PHP + Nginx + MySQL</h1>";

$host = "mysql";
$db   = "loja";
$user = "appuser";
$pass = "apppass";

try {
    $conn = new PDO("mysql:host=$host;dbname=$db", $user, $pass);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "<p style='color: green;'>Conexao com o MySQL estabelecida com sucesso!</p>";
} catch (PDOException $e) {
    echo "<p style='color: red;'>Falha ao conectar no banco: " . $e->getMessage() . "</p>";
}
