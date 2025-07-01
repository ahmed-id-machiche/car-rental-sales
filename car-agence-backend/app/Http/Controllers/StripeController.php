<?php

/** @noinspection ALL */

namespace App\Http\Controllers;

use App\Models\Invoice;
use App\Models\Rent;
use App\Models\Sell;
use Stripe\Stripe;
use Stripe\PaymentIntent;
use Stripe\Checkout\Session;
use Illuminate\Http\Request;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class StripeController extends Controller
{
    public function createPaymentIntent(Request $request)
    {
        $request->validate([
            'amount' => 'required|numeric',
            'type' => 'required|in:rent,sell',
            'id' => 'required|integer',
        ]);

        Stripe::setApiKey(config('services.stripe.secret'));

        try {
            $paymentIntent = PaymentIntent::create([
                'amount' => $request->amount * 100, // Stripe needs amount in cents
                'currency' => 'mad',
                'metadata' => [
                    'user_id' => auth()->id() ?? 'guest',
                ],
            ]);

            return response()->json([
                'clientSecret' => $paymentIntent->client_secret,
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
    public function RentPayment($id)
    {
        $rents = Rent::where('user_id', $id)->orderBy('id', 'desc')->get();
        \Stripe\Stripe::setApiKey(env('STRIPE_SECRET_KEY'));
        $lineItems = [];
        foreach ($rents as $item) {
            $lineItems[] = [
                'price_data' => [
                    'currency' => 'mad',
                    'product_data' => [
                        'name' => $item->cars->brand,
                    ],
                    'unit_amount' => $item-> price * 100,
                ],
                'quantity' => 1,
            ];
        }

        $checkout_session = \Stripe\Checkout\Session::create([
            'line_items' => $lineItems,
            'mode' => 'payment',
            'success_url' => route('success') . "?session_id={CHECKOUT_SESSION_ID}",
            'cancel_url' => route('cancel'),
        ]);

        return $checkout_session->url;
    }
    public function SellPayment($id)
    {
        $sell = Sell::findOrFail($id);

        Stripe::setApiKey(config('services.stripe.secret'));

        $paymentIntent = PaymentIntent::create([
            'amount' => $sell->price * 100,
            'currency' => 'mad',
            'metadata' => [
                'sell_id' => $id,
                'user_id' => auth()->id(),
            ],
        ]);


        return response()->json([
            'client_secret' => $paymentIntent->client_secret,
        ]);
    }

    public function success(Request $request)
    {
         \Stripe\Stripe::setApiKey(env('STRIPE_SECRET_KEY'));
        $sessionId = $request->get('session_id');

         try {
            $session = \Stripe\Checkout\Session::retrieve($sessionId);
           if (!$session) {
                 throw new NotFoundHttpException;
            }
            $customer = \Stripe\Customer::retrieve($session->customer);

            return view('checkout.success', compact('customer'));
        } catch (\Exception $e) {
           throw new NotFoundHttpException();
         }


        return view('checkout.success');


    }
    public function markAsPaid(Request $request, $type, $id)
    {
        if ($type === 'rent') {
            $item = Rent::findOrFail($id);
        } elseif ($type === 'sell') {
            $item = Sell::findOrFail($id);
        } else {
            return response()->json(['error' => 'Invalid type'], 400);
        }

        $item->paid = 1;
        $item->save();

        return response()->json(['success' => true]);
    }

    public function handleWebhook(Request $request)
    {
        $payload = $request->getContent();
        $sigHeader = $request->header('Stripe-Signature');
        $endpointSecret = env('STRIPE_WEBHOOK_SECRET');

        try {
            $event = \Stripe\Webhook::constructEvent(
                $payload, $sigHeader, $endpointSecret
            );
        } catch (\UnexpectedValueException $e) {
            // Invalid payload
            return response()->json(['error' => 'Invalid payload'], 400);
        } catch (\Stripe\Exception\SignatureVerificationException $e) {
            // Invalid signature
            return response()->json(['error' => 'Invalid signature'], 400);
        }

        if ($event->type === 'payment_intent.succeeded') {
            $paymentIntent = $event->data->object;

            $sellId = $paymentIntent->metadata->sell_id ?? null;
            if ($sellId) {
                $sell = Sell::find($sellId);
                if ($sell) {
                    $sell->paid = 1;
                    $sell->payment_date = now();
                    $sell->save();
                }
            }

            $rentId = $paymentIntent->metadata->rent_id ?? null;
            if ($rentId) {
                $rent = Rent::find($rentId);
                if ($rent) {
                    $rent->paid = 1;
                    $rent->payment_date = now();
                    $rent->save();
                }
            }
        }

        return response()->json(['status' => 'success']);
    }


    public function cancel()
    {
        return view('checkout.cancel');
    }
}
