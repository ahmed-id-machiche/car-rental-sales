<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Reçu de Paiement de Location</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            margin: 0;
            padding: 20px;
            color: #333;
            background-color: #fff;
        }
        .invoice {
            max-width: 700px;
            margin: 0 auto;
            padding: 20px;
            border: 1px solid #ddd;
            border-radius: 8px;
            background-color: #fff;
            box-shadow: 0 0 10px rgba(0,0,0,0.05);
        }
        .logo {
            text-align: center;
            margin-bottom: 20px;
        }
        .logo img {
            max-width: 300px;
        }
        h1 {
            text-align: center;
            font-size: 24px;
            margin-bottom: 20px;
            color: #2c3e50;
        }
        .item {
            margin-bottom: 10px;
            display: flex;
            justify-content: space-between;
            border-bottom: 1px dashed #ccc;
            padding-bottom: 5px;
        }
        .total {
            margin-top: 20px;
            padding: 15px;
            background: #27ae60;
            color: white;
            text-align: right;
            font-size: 18px;
            border-radius: 5px;
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            font-size: 12px;
            color: #7f8c8d;
        }
    </style>
</head>
<body>

<div class="invoice">
    <div class="logo">
        <img src="{{ public_path('images/logo.png') }}" alt="Logo de l'agence" style="max-width: 300px;">
    </div>

    <h1>Reçu de Paiement de Location</h1>

    <div class="item"><span>Numéro de transaction :</span><span>{{ $obj['id'] }}</span></div>

    <div class="item"><span>Nom du client :</span><span>{{ $obj['user']['firstname'] }} {{ $obj['user']['lastname'] }}</span></div>
    <div class="item"><span>Téléphone :</span><span>{{ $obj['user']['telephone'] }}</span></div>

    <div class="item"><span>Marque du véhicule :</span><span>{{ $obj['brand'] }}</span></div>
    <div class="item"><span>Date de paiement :</span><span>{{ $obj['payment_date'] }}</span></div>

    <div class="item"><span>Date de début de location :</span><span>{{ $obj['rental_date'] }}</span></div>
    <div class="item"><span>Date prévue de retour :</span><span>{{ $obj['return_date'] }}</span></div>

    <div class="total">Total : {{ $obj['price'] }} MAD</div>

    <div class="footer">
        Merci d'avoir choisi nos services de location !<br>
        Pour toute question, veuillez nous contacter à rentals@yourcompany.com<br>
        © {{ date('Y') }} Votre agence de location de voitures. Tous droits réservés.
    </div>
</div>

</body>
</html>
