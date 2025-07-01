@php
    use Carbon\Carbon;
    $formattedDate = Carbon::createFromDate($year, $month, 7)->locale('fr')->isoFormat('DD MMMM YYYY');
@endphp
    <!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Rapport Statistiques - {{ $formattedDate }}</title>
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
            margin-bottom: 10px;
            color: #2c3e50;
        }

        .date {
            text-align: center;
            font-size: 16px;
            color: #555;
            font-style: italic;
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

        tbody tr:nth-child(odd) {
            background-color: #f9f9f9;
        }

        .footer {
            text-align: center;
            margin-top: 30px;
            font-size: 12px;
            color: #7f8c8d;
            border-top: 1px solid #ddd;
            padding-top: 8px;
        }
    </style>
</head>
<body>

<div class="invoice">
    <div class="logo">
        <img src="{{ public_path('images/logo.png') }}" alt="Logo de l'agence">
    </div>

    <h1>Rapport Statistiques</h1>
    <div class="date">Date du rapport : {{ $formattedDate }}</div>

    <table>
        <thead>
        <tr>
            <th>Type</th>
            <th>Valeur</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td>Locations Actives</td>
            <td>{{ $active_rentals }}</td>
        </tr>
        <tr>
            <td>Locations Terminées</td>
            <td>{{ $completed_rentals }}</td>
        </tr>
        <tr>
            <td>Total des Locations</td>
            <td>{{ $total_rentals }}</td>
        </tr>
        <tr>
            <td>Revenu Total des Locations</td>
            <td>{{ number_format($total_rental_revenue, 2, ',', ' ') }} MAD</td>
        </tr>
        <tr>
            <td>Revenu Total des Ventes</td>
            <td>{{ number_format($total_sales_revenue, 2, ',', ' ') }} MAD</td>
        </tr>
        </tbody>
    </table>
</div>

</body>
</html>
