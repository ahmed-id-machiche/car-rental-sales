<?php

namespace App\Http\Controllers;


use App\Models\PendingPayment;
use App\Models\Rent;
use App\Models\User;
use App\Models\Sell;
use Carbon\Carbon;
use Illuminate\Http\Request;
use App\Models\Car;

use PDF;

class PendingPaymentController extends Controller
{
    // List all pending payments for admin dashboard
    public function index()
    {
        // Load related user info if you have relationship set up
        $pendingPayments = PendingPayment::with('user')->where('status', 'pending')->get();

        return response()->json($pendingPayments);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'item_id' => 'required|integer',
            'price' => 'required|numeric|min:1',
            'status' => 'required|string|in:pending',
            'user_id' => 'required|exists:users,id',
            'type' => 'required|string|in:rent,sell',
        ]);

        $payment = PendingPayment::create($validated);

        return response()->json(['message' => 'Payment request saved', 'data' => $payment]);
    }


    // Approve payment, optionally updating price
    public function validatePayment(Request $request, $id)
    {
        $payment = PendingPayment::findOrFail($id);

        if ($request->has('price')) {
            $payment->price = $request->price;  // Update price if sent
        }

        $validated = $request->validate([
            'price' => 'required|numeric|min:0',
            'status' => 'sometimes|string|in:approved,rejected,edited',
        ]);

        $payment->price = $validated['price'];
        $payment->status = $validated['status'] ?? 'approved'; // default approved if status not sent
        $payment->save();

        return response()->json([
            'message' => 'Payment validated successfully.',
            'payment' => $payment,
        ]);
    }



    // Reject payment
    public function reject($id)
    {
        $payment = PendingPayment::findOrFail($id);
        $payment->status = 'rejected';
        $payment->save();

        return response()->json(['message' => 'Payment rejected']);
    }

    public function getByUser($userId)
    {
        return PendingPayment::where('user_id', $userId)->get();
    }

    public function downloadPdf(Request $request, $type, $id)
    {
        // Get user ID from query param (e.g. /download-pdf/rent/45?user_id=10)
        $userId = $request->query('user_id');

        if (!$userId) {
            return response()->json(['message' => 'User ID is required'], 400);
        }

        $user = User::find($userId);

        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        // Check approved payment
        $payment = PendingPayment::where('user_id', $userId)
            ->where('item_id', $id)
            ->where('type', $type)
            ->where('status', 'approved')
            ->first();

        if (!$payment) {
            return response()->json(['message' => 'Payment not approved or not found'], 403);
        }

        if ($type === 'rent') {
            $rent = Rent::with('cars')->find($id);

            if (!$rent) {
                return response()->json(['message' => 'Rent not found'], 404);
            }

            $start = Carbon::parse($rent->rental_date);
            $end = Carbon::parse($rent->return_date);
            $days = $start->diffInDays($end) + 1;

            $totalPrice = $rent->price * $days;

            $pdf = Pdf::loadView('pdfs.rent_invoice', compact('rent', 'user', 'days', 'totalPrice'));

            return $pdf->download("location_{$id}.pdf");

        } elseif ($type === 'sell') {
            $sell = Sell::with('car')->find($id);

            if (!$sell) {
                return response()->json(['message' => 'Sell not found'], 404);
            }

            $pdf = Pdf::loadView('pdfs.sell_invoice', compact('sell', 'user', ));

            return $pdf->download("achat_{$id}.pdf");

        } else {
            return response()->json(['message' => 'Invalid type'], 400);
        }
    }
}
