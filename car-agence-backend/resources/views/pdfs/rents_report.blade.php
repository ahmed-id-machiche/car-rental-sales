<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Rapport des Locations</title>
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
            margin-bottom: 20px;
            color: #2c3e50;
        }

        p {
            text-align: center;
            font-size: 16px;
            color: #555;
            margin-bottom: 20px;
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

    <h1>Rapport des Locations</h1>

    @if($month)
        <p>Période concernée : {{ $month }}</p>
    @endif

    @if ($rents->isEmpty())
        <p style="text-align:center; font-style:italic; color:#999;">Aucune location trouvée pour les filtres appliqués.</p>
    @else
        <table>
            <thead>
            <tr>
                <th>ID</th>
                <th>Voiture</th>
                <th>Client</th>
                <th>Date de location</th>
                <th>Date de retour</th>
                <th>Total (MAD)</th>
            </tr>
            </thead>
            <tbody>
            @foreach ($rents as $rent)
                <tr>
                    <td>{{ $rent->id }}</td>
                    <td>{{ $rent->cars->brand ?? '' }}</td>
                    <td>{{ $rent->user->firstname ?? '' }}</td>
                    <td>{{ $rent->rental_date }}</td>
                    <td>{{ $rent->return_date ?? 'En cours' }}</td>
                    <td>{{ $rent->price }} MAD</td>
                </tr>
            @endforeach
            </tbody>
        </table>
    @endif
</div>

</body>
</html>
