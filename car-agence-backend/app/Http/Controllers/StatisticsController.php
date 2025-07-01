<?php

namespace App\Http\Controllers;

use Carbon\Carbon;
use App\Models\Rent;
use App\Models\Sell;
use Illuminate\Http\Request;
use PDF;

class StatisticsController extends Controller
{
    /**
     * Get statistics data, optionally filtered by week, month, or year.
     */
    public function statistics(Request $request)
    {
        $filterType = $request->query('filter_type'); // 'week', 'month', 'year' or null
        $year = $request->query('year');
        $month = $request->query('month');
        $week = $request->query('week');

        // Initialize dates
        $startDate = null;
        $endDate = null;

        if ($filterType === 'week' && $year && $week) {
            $startDate = Carbon::now()->setISODate($year, $week)->startOfWeek();
            $endDate = Carbon::now()->setISODate($year, $week)->endOfWeek();
        } elseif ($filterType === 'month' && $year && $month) {
            $startDate = Carbon::createFromDate($year, $month, 1)->startOfMonth();
            $endDate = Carbon::createFromDate($year, $month, 1)->endOfMonth();
        } elseif ($filterType === 'year' && $year) {
            $startDate = Carbon::createFromDate($year, 1, 1)->startOfYear();
            $endDate = Carbon::createFromDate($year, 12, 31)->endOfYear();
        }

        $now = Carbon::now()->toDateString();

        // Base queries
        $activeRentalsQuery = Rent::where('return_date', '>=', $now);
        $completedRentalsQuery = Rent::where('return_date', '<', $now);
        $rentalRevenueQuery = Rent::where('paid', 1);
        $salesRevenueQuery = Sell::where('paid', 1);

        if ($startDate && $endDate) {
            // Apply date filters consistently on rental_date or purchase_date
            $activeRentalsQuery->whereBetween('rental_date', [$startDate, $endDate]);
            $completedRentalsQuery->whereBetween('rental_date', [$startDate, $endDate]);
            $rentalRevenueQuery->whereBetween('rental_date', [$startDate, $endDate]);
            $salesRevenueQuery->whereBetween('purchase_date', [$startDate, $endDate]);
        }

        $activeRentals = $activeRentalsQuery->count();
        $completedRentals = $completedRentalsQuery->count();

        $totalRentals = $activeRentals + $completedRentals;
        $totalRentalRevenue = $rentalRevenueQuery->sum('price');
        $totalSalesRevenue = $salesRevenueQuery->sum('price');

        return response()->json([
            'active_rentals' => $activeRentals,
            'completed_rentals' => $completedRentals,
            'total_rentals' => $totalRentals,
            'total_rental_revenue' => $totalRentalRevenue,
            'total_sales_revenue' => $totalSalesRevenue,
            'start_date' => $startDate ? $startDate->toDateString() : null,   // for debug
            'end_date' => $endDate ? $endDate->toDateString() : null,         // for debug
        ]);
    }

    /**
     * Generate and download statistics PDF for given filters.
     */
    public function statisticsPDF(Request $request)
    {
        $filterType = $request->query('filter_type');
        $year = $request->query('year');
        $month = $request->query('month');
        $week = $request->query('week');

        if ($filterType === 'week' && $year && $week) {
            $startDate = Carbon::now()->setISODate($year, $week)->startOfWeek();
            $endDate = Carbon::now()->setISODate($year, $week)->endOfWeek();
        } elseif ($filterType === 'month' && $year && $month) {
            $startDate = Carbon::createFromDate($year, $month, 1)->startOfMonth();
            $endDate = Carbon::createFromDate($year, $month, 1)->endOfMonth();
        } elseif ($filterType === 'year' && $year) {
            $startDate = Carbon::createFromDate($year, 1, 1)->startOfYear();
            $endDate = Carbon::createFromDate($year, 12, 31)->endOfYear();
        } else {
            $year = $year ?? now()->year;
            $month = $month ?? now()->month;
            $filterType = 'month';
            $startDate = Carbon::createFromDate($year, $month, 1)->startOfMonth();
            $endDate = Carbon::createFromDate($year, $month, 1)->endOfMonth();
        }

        $now = Carbon::now()->toDateString();

        $activeRentals = Rent::where('return_date', '>=', $now)
            ->when($startDate && $endDate, fn($query) => $query->whereBetween('rental_date', [$startDate, $endDate]))
            ->count();

        $completedRentals = Rent::where('return_date', '<', $now)
            ->when($startDate && $endDate, fn($query) => $query->whereBetween('rental_date', [$startDate, $endDate]))
            ->count();

        $totalRentals = $activeRentals + $completedRentals;

        $totalRentalRevenue = Rent::where('paid', 1)
            ->when($startDate && $endDate, fn($query) => $query->whereBetween('rental_date', [$startDate, $endDate]))
            ->sum('price');

        $totalSalesRevenue = Sell::where('paid', 1)
            ->when($startDate && $endDate, fn($query) => $query->whereBetween('purchase_date', [$startDate, $endDate]))
            ->sum('price');

        $data = [
            'filter_type' => $filterType,
            'year' => $year,
            'month' => $month,
            'week' => $week,
            'active_rentals' => $activeRentals,
            'completed_rentals' => $completedRentals,
            'total_rentals' => $totalRentals,
            'total_rental_revenue' => $totalRentalRevenue,
            'total_sales_revenue' => $totalSalesRevenue,
            'start_date' => $startDate->toDateString(),
            'end_date' => $endDate->toDateString(),
        ];

        $pdf = PDF::loadView('pdfs.statistics', $data)->setPaper('A4', 'portrait');

        return response($pdf->output(), 200)
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'inline; filename="statistics_'.$year.'_'.$filterType.($month ?? '').($week ?? '').'.pdf"');

    }

    /**
     * Get active rentals with optional filters.
     */
    public function activeRentals(Request $request)
    {
        $filterType = $request->query('filter_type'); // 'week', 'month', 'year' or null
        $year = $request->query('year');
        $month = $request->query('month');
        $week = $request->query('week');
        $now = Carbon::now()->toDateString();

        $query = Rent::with(['cars', 'user'])->where('return_date', '>=', $now);

        if ($filterType === 'week' && $year && $week) {
            $startDate = Carbon::now()->setISODate($year, $week)->startOfWeek();
            $endDate = Carbon::now()->setISODate($year, $week)->endOfWeek();
            $query->whereBetween('rental_date', [$startDate, $endDate]);
        } elseif ($filterType === 'month' && $year && $month) {
            $startDate = Carbon::createFromDate($year, $month, 1)->startOfMonth();
            $endDate = Carbon::createFromDate($year, $month, 1)->endOfMonth();
            $query->whereBetween('rental_date', [$startDate, $endDate]);
        } elseif ($filterType === 'year' && $year) {
            $startDate = Carbon::createFromDate($year, 1, 1)->startOfYear();
            $endDate = Carbon::createFromDate($year, 12, 31)->endOfYear();
            $query->whereBetween('rental_date', [$startDate, $endDate]);
        }

        $activeRentalCars = $query->get()->map(function ($rent) {
            return [
                'id' => $rent->id,
                'car_id' => $rent->cars->id,
                'price' => $rent->cars->price,
                'img' => $rent->cars->img,
                'firstname' => $rent->user->firstname,
                'lastname' => $rent->user->lastname,
                'telephone' => $rent->user->telephone,
                'total' => $rent->price,
                'rental_date' => $rent->rental_date,
                'rental_id' => $rent->id,
                'car_name' => $rent->cars->carName ?? 'N/A',
                'brand' => $rent->cars->brand ?? 'N/A',
                'model' => $rent->cars->model ?? 'N/A',
                'return_date' => $rent->return_date,
            ];
        });

        return response()->json($activeRentalCars);
    }
    public function popularCars(Request $request)
    {
        $filterType = $request->query('filter_type'); // 'week', 'month', 'year' or null
        $year = $request->query('year');
        $month = $request->query('month');
        $week = $request->query('week');

        // Initialize date range
        $startDate = null;
        $endDate = null;

        if ($filterType === 'week' && $year && $week) {
            $startDate = Carbon::now()->setISODate($year, $week)->startOfWeek();
            $endDate = Carbon::now()->setISODate($year, $week)->endOfWeek();
        } elseif ($filterType === 'month' && $year && $month) {
            $startDate = Carbon::createFromDate($year, $month, 1)->startOfMonth();
            $endDate = Carbon::createFromDate($year, $month, 1)->endOfMonth();
        } elseif ($filterType === 'year' && $year) {
            $startDate = Carbon::createFromDate($year, 1, 1)->startOfYear();
            $endDate = Carbon::createFromDate($year, 12, 31)->endOfYear();
        }

        $query = \DB::table('rentals')  // <--- change here
        ->join('cars', 'rentals.car_id', '=', 'cars.id')
            ->select(
                'cars.id',
                'cars.carName as car_name',
                'cars.brand',
                'cars.model',
                'cars.img',
                \DB::raw('COUNT(rentals.id) as rental_count'),
                \DB::raw('SUM(rentals.price) as revenue')
            )
            ->groupBy('cars.id', 'cars.carName', 'cars.brand', 'cars.model', 'cars.img')
            ->orderByDesc('rental_count');

        if ($startDate && $endDate) {
            $query->whereBetween('rentals.rental_date', [$startDate, $endDate]);
        }

        $popularCars = $query->limit(10)->get();

        return response()->json($popularCars);
    }
    public function endedRentals(Request $request)
    {
        $filterType = $request->query('filter_type'); // 'week', 'month', 'year' or null
        $year = $request->query('year');
        $month = $request->query('month');
        $week = $request->query('week');
        $now = Carbon::now()->toDateString();

        $query = Rent::with(['cars', 'user'])->where('return_date', '<', $now);

        if ($filterType === 'week' && $year && $week) {
            $startDate = Carbon::now()->setISODate($year, $week)->startOfWeek();
            $endDate = Carbon::now()->setISODate($year, $week)->endOfWeek();
            $query->whereBetween('rental_date', [$startDate, $endDate]);
        } elseif ($filterType === 'month' && $year && $month) {
            $startDate = Carbon::createFromDate($year, $month, 1)->startOfMonth();
            $endDate = Carbon::createFromDate($year, $month, 1)->endOfMonth();
            $query->whereBetween('rental_date', [$startDate, $endDate]);
        } elseif ($filterType === 'year' && $year) {
            $startDate = Carbon::createFromDate($year, 1, 1)->startOfYear();
            $endDate = Carbon::createFromDate($year, 12, 31)->endOfYear();
            $query->whereBetween('rental_date', [$startDate, $endDate]);
        }

        $endedRentalCars = $query->get()->map(function ($rent) {
            return [
                'id' => $rent->id,
                'car_id' => $rent->cars->id ?? null,
                'price' => $rent->cars->price ?? 0,
                'img' => $rent->cars->img ?? null,
                'firstname' => $rent->user->firstname ?? 'N/A',
                'lastname' => $rent->user->lastname ?? 'N/A',
                'telephone' => $rent->user->telephone ?? 'N/A',
                'total' => $rent->price,
                'rental_date' => $rent->rental_date,
                'rental_id' => $rent->id,
                'car_name' => $rent->cars->carName ?? 'N/A',
                'brand' => $rent->cars->brand ?? 'N/A',
                'model' => $rent->cars->model ?? 'N/A',
                'return_date' => $rent->return_date,
            ];
        });

        return response()->json($endedRentalCars);
    }
}
