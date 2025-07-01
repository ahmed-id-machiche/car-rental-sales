<?php

namespace App\Http\Controllers;

use App\Models\Sell;
use Illuminate\Http\Request;
use PDF;

class SellController extends Controller
{
    public function index()
    {
        $sales = Sell::with(['car', 'user'])->get();

        $results = $sales->map(function ($sale) {
            return [
                'id' => $sale->id,
                'car_id' => $sale->car->id,
                'brand' => $sale->car->brand,
                'model' => $sale->car->model,
                'price' => $sale->price,
                'img' => $sale->car->img,
                'fuel_type' => $sale->car->fuel_type,
                'user_id' => $sale->user->id,
                'firstname' => $sale->user->firstname,
                'lastname' => $sale->user->lastname,
                'telephone' => $sale->user->telephone,
                'purchase_date' => $sale->purchase_date,
                'paid' => $sale->paid,
            ];
        });

        return response()->json($results, 200);
    }


    public function store(Request $request)
    {
        $request->validate([
            'purchase_date' => 'required|date',
            'price' => 'required|numeric|min:0',
            'user_id' => 'required|exists:users,id',
            'car_id' => 'required|exists:cars,id',
        ]);

        $sale = Sell::create([
            'purchase_date' => $request->purchase_date,
            'price' => $request->price,
            'user_id' => $request->user_id,
            'car_id' => $request->car_id,
            'paid' => 1,
        ]);

        // Set car as unavailable after sale
        $car = $sale->car;
        $car->available = false;
        $car->save();

        return response()->json($sale, 201);
    }

    public function show($id)
    {
        $sale = Sell::with(['car', 'user'])->find($id);

        if (!$sale) {
            return response()->json(['message' => 'Sale not found'], 404);
        }

        return response()->json($sale);
    }

    public function update(Request $request, $id)
    {
        $sale = Sell::find($id);
        if (!$sale) {
            return response()->json(['message' => 'Sale not found'], 404);
        }

        $request->validate([
            'purchase_date' => 'required|date',
            'price' => 'required|numeric',
            'user_id' => 'required|exists:users,id',
            'car_id' => 'required|exists:cars,id',
        ]);

        $sale->update([
            'purchase_date' => $request->purchase_date,
            'price' => $request->price,
            'user_id' => $request->user_id,
            'car_id' => $request->car_id,
        ]);

        return response()->json($sale);
    }

    public function destroy($id)
    {
        $sale = Sell::find($id);

        if (!$sale) {
            return response()->json(['message' => 'Sale not found'], 404);
        }

        $sale->delete();
        return response()->json(['message' => 'Sale deleted successfully']);
    }

    public function mySells($userId)
    {
        $sales = Sell::with('car')->where('user_id', $userId)->orderBy('id', 'desc')->get();

        $results = $sales->map(function ($sale) {
            return [
                'id' => $sale->id,
                'car_id' => $sale->car->id,
                'Name' => $sale->car->carName ?? '',
                'brand' => $sale->car->brand,
                'model' => $sale->car->model,
                'img' => $sale->car->img,
                'fuel_type' => $sale->car->fuel_type,
                'price' => $sale->price,
                'purchase_date' => $sale->purchase_date,
                'paid' => $sale->paid,
            ];
        });

        return response()->json($results);
    }

    public function editSell($id)
    {
        $sale = Sell::with('car')->find($id);

        if (!$sale) {
            return response()->json(['message' => 'Sale not found'], 404);
        }

        return response()->json([
            'id' => $sale->id,
            'brand' => $sale->car->brand,
            'purchase_date' => $sale->purchase_date,
        ]);
    }

    public function downloadSell($id)
    {
        $sale = Sell::with(['car', 'user'])->findOrFail($id);

        $obj = [
            'id' => $sale->id,
            'car_id' => $sale->car->id,
            'brand' => $sale->car->brand,
            'model' => $sale->car->model,
            'price' => $sale->price,
            'img' => $sale->car->img,
            'fuel_type' => $sale->car->fuel_type,
            'user_id' => $sale->user->id,
            'firstname' => $sale->user->firstname,
            'lastname' => $sale->user->lastname,
            'telephone' => $sale->user->telephone,
            'total' => $sale->price,
            'purchase_date' => $sale->purchase_date,
        ];

        $pdf = PDF::loadView('pdfs.sell_pdf', compact('obj'))->setPaper('A4', 'portrait');

        return response($pdf->output(), 200)
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'inline; filename="' . $sale->user->firstname . '_sell_invoice.pdf"');
    }

    public function paySell($id)
    {
        try {
            $sale = Sell::findOrFail($id);

            $sale->paid = true;
            $sale->payment_date = now();
            $sale->save();

            return response()->json([
                'message' => 'Payment successful',
                'sell' => $sale,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function downloadSellPayment($id)
    {
        $sale = Sell::with(['car', 'user'])->findOrFail($id);

        if (!$sale->car || !$sale->user) {
            return response()->json(['error' => 'Missing car or user information for this sale.'], 500);
        }

        $obj = [
            'id' => $sale->id,
            'brand' => $sale->car->brand,
            'price' => $sale->price,
            'user' => [
                'firstname' => $sale->user->firstname,
                'lastname' => $sale->user->lastname,
                'telephone' => $sale->user->telephone,
            ],
            'paid' => $sale->paid,
            'purchase_date' => $sale->purchase_date,
            'payment_date' => $sale->payment_date ?? now()->toDateString(),
        ];

        $pdf = PDF::loadView('pdfs.sell_payment_receipt', compact('obj'))->setPaper('A4', 'portrait');

        return response($pdf->output(), 200)
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'inline; filename="' . $sale->user->firstname . '_sell_payment_receipt.pdf"');
    }

    // PDF Export with filters including paid filter and user filter
    public function exportPDF(Request $request)
    {
        $query = Sell::with(['user']);


        // Filter by month YYYY-MM on purchase_date
        if ($request->month) {
            $year = substr($request->month, 0, 4);
            $month = substr($request->month, 5, 2);
            $query->whereYear('purchase_date', $year)
                ->whereMonth('purchase_date', $month);
        }

        // Filter by user firstname (optional)
        if ($request->user) {
            $userName = strtolower(trim($request->user));
            $query->whereHas('user', function ($q) use ($userName) {
                $q->whereRaw('LOWER(firstname) = ?', [$userName]);
            });
        }

        // Filter by payment status
        if ($request->has('paid')) {
            $paid = filter_var($request->paid, FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE);
            if (!is_null($paid)) {
                $query->where('paid', $paid);
            }
        }

        $sells = $query->get();

        $totalRevenue = $sells->sum('price');

        $pdf = PDF::loadView('pdfs.sells', compact('sells', 'totalRevenue'))->setPaper('A4', 'portrait');

        return response($pdf->output(), 200)
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'inline; filename="sells.pdf"');
    }

}
