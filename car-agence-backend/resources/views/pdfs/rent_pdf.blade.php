<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title> Devi de Location de Voiture</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            margin: 0;
            padding: 20px;
            color: #333;
            background-color: #fff; /* REMOVE this if you want pure compact PDF */
        }
        .invoice {
            max-width: 700px;
            margin: 0 auto;
            padding: 20px;
            border: 1px solid #ddd;
            border-radius: 8px;
            background-color: #fff; /* background only here */
            box-shadow: 0 0 10px rgba(0,0,0,0.05);
        }
        .logo {
            text-align: center;
            margin-bottom: 20px;
        }
        .logo img {
            max-width: 150px;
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

    <h1>Devi de Location de Voiture</h1>

    <div class="item"><span>Date de location :</span><span>{{ $obj['rental_date'] }}</span></div>
    <div class="item"><span>Date de retour :</span><span>{{ $obj['return_date'] }}</span></div>

    <div class="item"><span>Nom complet :</span><span>{{ $obj['firstname'] }} {{ $obj['lastname'] }}</span></div>
    <div class="item"><span>Téléphone :</span><span>{{ $obj['telephone'] }}</span></div>

    <div class="item"><span>Marque du véhicule :</span><span>{{ $obj['brand'] }}</span></div>

    <div class="total">Total : {{ $obj['total'] }} MAD</div>

    <div class="footer">
        Pour toute question, veuillez contacter notre service client<br>
        © 2025 Votre agence de location de voitures. Tous droits réservés.
    </div>
</div>

</body>
</html>
