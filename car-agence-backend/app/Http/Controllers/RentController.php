<?php

namespace App\Http\Controllers;

use App\Models\Rent;
use Carbon\Carbon;
use Illuminate\Http\Request;
use PDF;
class RentController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        $month = $request->query('month');
        $year = $request->query('year');
        $activeOnly = $request->query('active') == '1';

        $query = Rent::with(['cars', 'user']);

        if ($activeOnly) {
            // For active rentals: return_date is null OR return_date in the future
            $now = Carbon::now()->toDateString();
            $query->where(function ($q) use ($now) {
                $q->whereNull('return_date')
                    ->orWhere('return_date', '>=', $now);
            });
        }

        if ($month && $year) {
            $startDate = Carbon::createFromDate($year, $month, 1)->startOfMonth();
            $endDate = Carbon::createFromDate($year, $month, 1)->endOfMonth();

            // Filter rents whose rental_date falls within the month
            $query->whereBetween('rental_date', [$startDate, $endDate]);
        }

        $allRents = $query->get();

        $results = $allRents->map(function ($rent) {
            return [
                'id' => $rent->id,
                'car_id' => $rent->cars->id,
                'brand' => $rent->cars->brand,
                'price' => $rent->cars->price,
                'img' => $rent->cars->img,
                'fuel_type' => $rent->cars->fuel_type,
                'user_id' => $rent->user->id,
                'firstname' => $rent->user->firstname,
                'lastname' => $rent->user->lastname,
                'telephone' => $rent->user->telephone,
                'total' => $rent->price,
                'rental_date' => $rent->rental_date,
                'return_date' => $rent->return_date,
                'paid' => $rent->paid,
            ];
        });

        return response()->json($results);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param \Illuminate\Http\Request $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $request->validate([
            'rental_date' => 'required|date',
            'return_date' => 'required|date',
            'user_id' => 'required|exists:users,id',
            'car_id' => 'required|exists:cars,id',
        ]);

        // Create the rent record
        $rental = new Rent();
        $rental->rental_date = $request->rental_date;
        $rental->return_date = $request->return_date;
        $rental->price = $request->price;
        $rental->user_id = $request->user_id;
        $rental->car_id = $request->car_id;
        $rental->save();

        // Update the car availability
        $car = \App\Models\Car::find($request->car_id);
        if ($car) {
            $car->available = false;  // mark car as not available
            $car->save();
        }

        return response($rental);
    }



    /**
     * Display the specified resource.
     *
     * @param int $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        //
        return Rent::find($id);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        $fields = $request->validate([
            'rental_date' => 'required|date',
            'return_date' => 'required|date',
        ]);

        // Load rent with 'cars' relationship (plural)
        $rent = Rent::with('cars')->find($id);

        if (!$rent) {
            return response()->json(['message' => 'Rent not found'], 404);
        }

        $rent->rental_date = $fields['rental_date'];
        $rent->return_date = $fields['return_date'];

        // Calculate days difference, at least 1 day
        $start = Carbon::parse($fields['rental_date']);
        $end = Carbon::parse($fields['return_date']);
        $days = $start->diffInDays($end);
        if ($days === 0) $days = 1;

        if ($rent->cars) {
            $rent->price = $days * $rent->cars->price;
        }

        $rent->save();

        // Return rent with cars relation included for frontend usage
        return response()->json($rent->load('cars'));
    }




    /**
     * Remove the specified resource from storage.
     *
     * @param int $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        //
        $rent = Rent::find($id);
        if (!$rent) {
            return ['message' => 'rent dont exist'];
        }
        return $rent->delete();
    }

    /**
     * Show list of rents for a user
     *
     * @param int $id
     * @return \Illuminate\Http\Response
     */
    public function myRents($id)
    {
        // Assuming the $id parameter is the user ID
        $rents = Rent::where('user_id', $id)->orderBy('id', 'desc')->get();
        $results = [];
        foreach ($rents as $rent) {
            $obj = [
                'id' => $rent->id,
                'car_id' => $rent->cars->id,
                'Name' => $rent->cars->carName,
                'brand' => $rent->cars->brand,
                'model' => $rent->cars->model,
                'img' => $rent->cars->img,
                'fuel_type' => $rent->cars->fuel_type,
                'price' => $rent->price,
                'rental_date' => $rent->rental_date,
                'return_date' => $rent->return_date,
            ];

            $results[] = $obj;
        }

        return $results;
    }


    /**
     * Show form to edit a rent
     *
     * @param int $id
     *
     */
    public function editRent($id)
    {
        $rent = Rent::with('cars')->find($id);

        if (!$rent) {
            return response()->json(['message' => 'Rent not found'], 404);
        }

        return [
            'id' => $rent->id,
            'rental_date' => $rent->rental_date,
            'return_date' => $rent->return_date,
            'brand' => $rent->cars->brand,
            'model' => $rent->cars->model,
            'price' => $rent->price,


        ];
    }




    // ...


    public function downloadRent($id)
    {
        $rent = Rent::findOrFail($id);

        $obj = [
            'id' => $rent->id,
            'car_id' => $rent->cars->id,
            'brand' => $rent->cars->brand,
            'price' => $rent->cars->price,
            'img' => $rent->cars->img,
            'fuel_type' => $rent->cars->fuel_type,
            'user_id' => $rent->user->id,
            'firstname' => $rent->user->firstname,
            'lastname' => $rent->user->lastname,
            'telephone' => $rent->user->telephone,
            'total' => $rent->price,
            'rental_date' => $rent->rental_date,
            'return_date' => $rent->return_date,
        ];

        $pdf = PDF::loadView('pdfs.rent_pdf', compact('obj'))->setPaper('A4', 'portrait');

        return response($pdf->output(), 200)
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'inline; filename="' . $rent->user->firstname . '_rent_facture.pdf"');
    }
    public function pay($id)
    {
        $rent = Rent::find($id);

        if (!$rent) {
            return response()->json(['message' => 'Rent not found'], 404);
        }

        $rent->paid = true; // make sure you have a `paid` column in the `rents` table (boolean)
        $rent->save();

        return response()->json(['message' => 'Payment marked as paid successfully']);
    }


    public function downloadRentPayment($id)
    {
        $rent = Rent::with(['user', 'cars'])->findOrFail($id);

        $obj = [
            'id' => $rent->id,
            'brand' => $rent->cars->brand,
            'price' => $rent->price,
            'user' => [
                'firstname' => $rent->user->firstname,
                'lastname' => $rent->user->lastname,
                'telephone' => $rent->user->telephone,
            ],
            'paid' => $rent->paid,
            'rental_date' => $rent->rental_date,
            'return_date' => $rent->return_date,
            'payment_date' => now()->toDateString(),
        ];

        $pdf = PDF::loadView('pdfs.rent_payment_receipt', compact('obj'))->setPaper('A4', 'portrait');

        return response($pdf->output(), 200)
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'inline; filename="' . $rent->user->firstname . '_rent_payment_receipt.pdf"');
    }
    public function exportRentsPDF(Request $request)
    {
        $monthParam = $request->query('month');
        $activeOnly = $request->query('active') == '1';

        $query = Rent::with(['cars', 'user']);

        if ($monthParam) {
            $year = substr($monthParam, 0, 4);
            $monthNum = substr($monthParam, 5, 2);
            $query->whereYear('rental_date', $year)
                ->whereMonth('rental_date', $monthNum);
        }
        if ($request->query('user')) {
            $userId = $request->query('user');
            $query->where('user_id', $userId);
        }
        if ($request->has('paid')) {
            $paid = filter_var($request->query('paid'), FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE);
            if (!is_null($paid)) {
                $query->where('paid', $paid);
            }
        }


        if ($request->query('user')) {
            $userId = $request->query('user');
            $query->where('user_id', $userId);
        }


        if ($request->has('active')) {
            $isActive = filter_var($request->active, FILTER_VALIDATE_BOOLEAN);

            $query->where(function ($q) use ($isActive) {
                if ($isActive) {
                    // Active = not returned yet or return date is in the future
                    $q->whereNull('return_date')->orWhere('return_date', '>', now());
                } else {
                    // Inactive = already returned
                    $q->whereNotNull('return_date')->where('return_date', '<=', now());
                }
            });
        }
        $rents = $query->get();

        $totalRevenue = $rents->sum('price');

        $pdf = PDF::loadView('pdfs.rents_report', [
            'rents' => $rents,
            'totalRevenue' => $totalRevenue,
            'month' => $monthParam
        ])->setPaper('A4', 'portrait');

        return response($pdf->output(), 200)
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'inline; filename="rents_report.pdf"');
    }

}
