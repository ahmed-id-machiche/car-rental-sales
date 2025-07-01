<?php

use App\Http\Controllers\AdminController;

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\CarController;
use App\Http\Controllers\RentController;
use App\Http\Controllers\SellController;
use App\Http\Controllers\StripeController;
use App\Http\Controllers\StatisticsController;
use App\Http\Controllers\PendingPaymentController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/


//! Public Routes


// Example Laravel route in routes/api.php
Route::get('/admin/ended-rentals', [StatisticsController::class, 'endedRentals']);

Route::get('/download-pdf/{type}/{id}', [PendingPaymentController::class, 'downloadPdf']);

Route::get('/pending-payments/user/{userId}', [PendingPaymentController::class, 'getByUser']);

Route::get('pending-payments', [PendingPaymentController::class, 'index']);
Route::put('validate-payment/{id}', [PendingPaymentController::class, 'validatePayment']);
Route::post('reject-payments/{id}', [PendingPaymentController::class, 'reject']);
Route::post('/pending-payment-rent', [PendingPaymentController::class, 'store']);
Route::post('/pending-payment-sell', [PendingPaymentController::class, 'store']);
Route::get('/admin/popular-cars', [StatisticsController::class, 'popularCars']);
Route::get('/rents/pdf', [RentController::class, 'exportRentsPDF']);
Route::get('/sells/pdf', [SellController::class, 'exportPDF']);
// login
Route::post('/login', [UserController::class, 'login']);
Route::post('/forgot-password', [UserController::class, 'forgotPassword']);
Route::get('/reset-password/{token}', [UserController::class, 'showResetForm'])->name('password.reset');
Route::post('/reset-password', [UserController::class, 'resetPassword'])->name('password.update');

// signup
Route::post('/signup', [UserController::class, 'signup']);
// list of cars
Route::get('/cars', [CarController::class, 'index']);
// show a car
Route::get('/cars/{id}', [CarController::class, 'show']);

//! Admin auth
Route::post('/admin/signup', [AdminController::class, 'signup']);
Route::post('/admin/login', [AdminController::class, 'login']);

//! DashBoard =====================================================
// list of users
Route::get('/users', [UserController::class, 'index']);
Route::put('/users/{id}', [UserController::class, 'update']);
// delete a user
Route::delete(
    '/users/{id}',
    [UserController::class, 'destroy']);

    //? cars
    // add a car
Route::post('/cars', [CarController::class, 'store']);

    // update a car
Route::put('/cars/{id}', [CarController::class, 'update']);
Route::get('/cars-by-name/{name}', [CarController::class, 'getByName']);
Route::delete('/cars/{id}', [CarController::class, 'destroy']);
 //Rent Rout
Route::resource('/rents', RentController::class);
//download facture
Route::get('/rents/{id}/download-rent', [RentController::class, 'downloadRent']);
Route::get('/my-rents/{id}', [RentController::class, 'myRents']);
Route::get('/my-rents/edit/{id}', [RentController::class, 'editRent']);
Route::group(['middleware' => ['auth:sanctum']], function () {


    // edit a rent

    Route::put('/rents/{id}', [RentController::class, 'update']);

    // update the user profile

    // logout
    Route::post('/logout', [UserController::class, 'logout']);

    //! admin auth
    Route::post('/admin/logout', [AdminController::class, 'logout']);

    // Resource routes for sells (index, store, show, update, destroy)

    // my buyed

    Route::get('/my-sells/edit/{id}', [SellController::class, 'editSell']);



});

Route::delete('/cars/{id}', [CarController::class, 'destroy']);
Route::post('/payment-confirmation/{type}/{id}', [StripeController::class, 'markAsPaid']);

Route::resource('/sells', SellController::class);
Route::get('/my-sells/{id}', [SellController::class, 'mySells']);
// Download invoice (PDF) for a sale


Route::post('/create-payment-intent', [StripeController::class, 'createPaymentIntent']);
Route::get('/api/rents/{id}/download-rent', [RentController::class, 'downloadRent']);
Route::get('/api/sells/{id}/download-sell', [SellController::class, 'downloadSell']);


Route::get('/rents/{id}/download-payment', [RentController::class, 'downloadRentPayment']);
Route::get('/sells/{id}/download-payment', [SellController::class, 'downloadSellPayment']);



Route::get('/admin/statistics', [StatisticsController::class, 'statistics']);
Route::get('/admin/active-rentals', [StatisticsController::class, 'activeRentals']);
Route::get('/admin/statistics-pdf', [StatisticsController::class, 'statisticsPDF']);

Route::get('/admin/statistics/monthly', [StatisticsController::class, 'monthlyStatistics']);

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
