<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Rapport des Ventes Filtrées</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #fff;
            color: #333;
        }

        .invoice {
            max-width: 900px;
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
            max-width: 250px;
        }

        h1 {
            text-align: center;
            font-size: 24px;
            margin-bottom: 30px;
            color: #2c3e50;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }

        th, td {
            padding: 12px 10px;
            border: 1px solid #ddd;
            text-align: left;
            font-size: 14px;
        }

        th {
            background-color: #f2f2f2;
            color: #2c3e50;
        }

        .total {
            margin-top: 25px;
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
        <img src="{{ public_path('images/logo.png') }}" alt="Logo de l'agence">
    </div>

    <h1>Rapport des Ventes Filtrées</h1>

    <table>
        <thead>
        <tr>
            <th>ID</th>
            <th>Marque</th>
            <th>Prix (MAD)</th>
            <th>Nom du client</th>
            <th>Téléphone</th>
            <th>Date de vente</th>
        </tr>
        </thead>
        <tbody>
        @foreach ($sells as $sell)
            <tr>
                <td>{{ $sell->id }}</td>
                <td>{{ $sell->car->brand ?? '' }}</td>
                <td>{{ $sell->price }} MAD</td>
                <td>{{ $sell->user->firstname ?? '' }}</td>
                <td>{{ $sell->user->telephone ?? '' }}</td>
                <td>{{ $sell->purchase_date }}</td>
            </tr>
        @endforeach
        </tbody>
    </table>

    <div class="total">
        Revenu Total : {{ $totalRevenue }} MAD
    </div>
</div>

</body>
</html>
