<?php
setcookie('lead_submitted', 'true', time() + 60*60*24*30, '/');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $rawBody = file_get_contents('php:
    $payload = json_decode($rawBody, true);

    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['success' => true]);
    exit;
}
?>
<!doctype html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Спасибо!</title>
  <link rel="stylesheet" href="./styles.css" />
</head>
<body>
  <main class="min-screen center">
    <section class="step step-lead">
      <div class="container narrow">
        <div class="card accent">
          <div class="card-body space-y-16 text-center">
            <h1 class="h1">Спасибо!</h1>
            <p class="lead">Мы получили вашу заявку. Наш специалист свяжется с вами в ближайшее время.</p>
            <a href="./index.html" class="btn btn-primary">Вернуться на главную</a>
          </div>
        </div>
      </div>
    </section>
  </main>
</body>
</html>
